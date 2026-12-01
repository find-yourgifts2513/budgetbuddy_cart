import Cart from '../models/Cart.js';
import User from '../models/User.js';
import { getDBStatus } from '../config/db.js';
import { mockCarts, mockProducts } from '../utils/mockStore.js';
import { fetchEnrichedProducts } from '../utils/fakeStoreClient.js';
import { findSmartAlternative } from '../utils/aiEngine.js';

// Calculate cart totals and attach smart savings alternatives
const calculateCartDetails = async (cart, userBudget = 15000, currentSpent = 0) => {
  const allProducts = await fetchEnrichedProducts();

  let subtotal = 0;
  let totalSavings = 0;

  const enrichedItems = cart.items.map(item => {
    const matchingProduct = allProducts.find(p => p.id === item.productId) || item;
    const itemTotal = matchingProduct.price * item.quantity;
    subtotal += itemTotal;

    const mrp = matchingProduct.mrp || Math.round(matchingProduct.price * 1.35);
    const itemSavings = (mrp - matchingProduct.price) * item.quantity;
    totalSavings += itemSavings;

    // Check for smart alternative
    const altSuggestion = findSmartAlternative(matchingProduct, allProducts);

    return {
      productId: matchingProduct.id,
      title: matchingProduct.title,
      price: matchingProduct.price,
      mrp: mrp,
      image: matchingProduct.image,
      category: matchingProduct.category,
      quantity: item.quantity,
      itemTotal,
      smartAlternative: altSuggestion
    };
  });

  const tax = Math.round(subtotal * 0.05); // 5% GST / Tax
  const totalAmount = subtotal + tax;
  const remainingBudget = Math.max(userBudget - currentSpent, 0);
  const budgetUtilization = userBudget > 0 ? Math.round(((currentSpent + totalAmount) / userBudget) * 100) : 0;

  // Alerts
  const isOverBudget = (currentSpent + totalAmount) > userBudget;
  const isNearBudgetLimit = budgetUtilization >= 70 && !isOverBudget;

  return {
    items: enrichedItems,
    subtotal,
    tax,
    totalAmount,
    totalSavings,
    budgetSummary: {
      monthlyBudget: userBudget,
      currentSpent,
      cartTotal: totalAmount,
      remainingAfterCheckout: Math.max(remainingBudget - totalAmount, 0),
      budgetUtilization,
      isOverBudget,
      isNearBudgetLimit,
      budgetDeficit: isOverBudget ? (currentSpent + totalAmount) - userBudget : 0
    }
  };
};

// @desc    Get user's shopping cart
// @route   GET /api/cart
export const getCart = async (req, res, next) => {
  try {
    const userId = req.user._id.toString();
    const monthlyBudget = req.user.monthlyBudget || 15000;

    let cart;
    if (getDBStatus()) {
      cart = await Cart.findOne({ userId: req.user._id });
      if (!cart) {
        cart = await Cart.create({ userId: req.user._id, items: [] });
      }
    } else {
      if (!mockCarts[userId]) {
        mockCarts[userId] = { userId, items: [] };
      }
      cart = mockCarts[userId];
    }

    const calculated = await calculateCartDetails(cart, monthlyBudget, 0);

    res.json({
      success: true,
      cart: calculated
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Add item to cart
// @route   POST /api/cart
export const addToCart = async (req, res, next) => {
  try {
    const { productId, quantity = 1 } = req.body;
    const userId = req.user._id.toString();
    const allProducts = await fetchEnrichedProducts();
    const product = allProducts.find(p => p.id === Number(productId));

    if (!product) {
      return res.status(404).json({ success: false, message: 'Product not found' });
    }

    if (getDBStatus()) {
      let cart = await Cart.findOne({ userId: req.user._id });
      if (!cart) {
        cart = new Cart({ userId: req.user._id, items: [] });
      }

      const existingIndex = cart.items.findIndex(item => item.productId === Number(productId));
      if (existingIndex > -1) {
        cart.items[existingIndex].quantity += Number(quantity);
      } else {
        cart.items.push({
          productId: product.id,
          title: product.title,
          price: product.price,
          mrp: product.mrp,
          image: product.image,
          category: product.category,
          quantity: Number(quantity)
        });
      }

      await cart.save();
      const calculated = await calculateCartDetails(cart, req.user.monthlyBudget);
      return res.json({ success: true, message: 'Product added to cart', cart: calculated });
    } else {
      if (!mockCarts[userId]) {
        mockCarts[userId] = { userId, items: [] };
      }
      const cart = mockCarts[userId];
      const existing = cart.items.find(item => item.productId === Number(productId));

      if (existing) {
        existing.quantity += Number(quantity);
      } else {
        cart.items.push({
          productId: product.id,
          title: product.title,
          price: product.price,
          mrp: product.mrp,
          image: product.image,
          category: product.category,
          quantity: Number(quantity)
        });
      }

      const calculated = await calculateCartDetails(cart, req.user.monthlyBudget);
      return res.json({ success: true, message: 'Product added to cart', cart: calculated });
    }
  } catch (error) {
    next(error);
  }
};

// @desc    Update quantity of item in cart
// @route   PUT /api/cart/item
export const updateCartItem = async (req, res, next) => {
  try {
    const { productId, quantity } = req.body;
    const userId = req.user._id.toString();

    if (quantity < 1) {
      return removeFromCart(req, res, next);
    }

    if (getDBStatus()) {
      const cart = await Cart.findOne({ userId: req.user._id });
      if (!cart) return res.status(404).json({ success: false, message: 'Cart not found' });

      const item = cart.items.find(i => i.productId === Number(productId));
      if (item) {
        item.quantity = Number(quantity);
        await cart.save();
      }
      const calculated = await calculateCartDetails(cart, req.user.monthlyBudget);
      return res.json({ success: true, cart: calculated });
    } else {
      const cart = mockCarts[userId];
      if (cart) {
        const item = cart.items.find(i => i.productId === Number(productId));
        if (item) item.quantity = Number(quantity);
      }
      const calculated = await calculateCartDetails(cart || { items: [] }, req.user.monthlyBudget);
      return res.json({ success: true, cart: calculated });
    }
  } catch (error) {
    next(error);
  }
};

// @desc    Remove item from cart
// @route   DELETE /api/cart/item/:productId
export const removeFromCart = async (req, res, next) => {
  try {
    const productId = Number(req.params.productId);
    const userId = req.user._id.toString();

    if (getDBStatus()) {
      const cart = await Cart.findOne({ userId: req.user._id });
      if (cart) {
        cart.items = cart.items.filter(i => i.productId !== productId);
        await cart.save();
      }
      const calculated = await calculateCartDetails(cart || { items: [] }, req.user.monthlyBudget);
      return res.json({ success: true, message: 'Item removed from cart', cart: calculated });
    } else {
      const cart = mockCarts[userId];
      if (cart) {
        cart.items = cart.items.filter(i => i.productId !== productId);
      }
      const calculated = await calculateCartDetails(cart || { items: [] }, req.user.monthlyBudget);
      return res.json({ success: true, message: 'Item removed from cart', cart: calculated });
    }
  } catch (error) {
    next(error);
  }
};

// @desc    Clear entire cart
// @route   DELETE /api/cart/clear
export const clearCart = async (req, res, next) => {
  try {
    const userId = req.user._id.toString();
    if (getDBStatus()) {
      await Cart.findOneAndUpdate({ userId: req.user._id }, { $set: { items: [] } });
    } else {
      if (mockCarts[userId]) {
        mockCarts[userId].items = [];
      }
    }
    res.json({ success: true, message: 'Cart cleared successfully' });
  } catch (error) {
    next(error);
  }
};

// @desc    One-Click Swap with Cheaper Alternative
// @route   POST /api/cart/swap-alternative
export const swapAlternative = async (req, res, next) => {
  try {
    const { originalProductId, alternativeProductId } = req.body;
    const userId = req.user._id.toString();
    const allProducts = await fetchEnrichedProducts();

    const altProduct = allProducts.find(p => p.id === Number(alternativeProductId));
    if (!altProduct) {
      return res.status(404).json({ success: false, message: 'Alternative product not found' });
    }

    if (getDBStatus()) {
      const cart = await Cart.findOne({ userId: req.user._id });
      if (!cart) return res.status(404).json({ success: false, message: 'Cart not found' });

      const itemIdx = cart.items.findIndex(i => i.productId === Number(originalProductId));
      if (itemIdx > -1) {
        const prevQty = cart.items[itemIdx].quantity;
        cart.items.splice(itemIdx, 1);
        cart.items.push({
          productId: altProduct.id,
          title: altProduct.title,
          price: altProduct.price,
          mrp: altProduct.mrp,
          image: altProduct.image,
          category: altProduct.category,
          quantity: prevQty
        });
        await cart.save();
      }

      const calculated = await calculateCartDetails(cart, req.user.monthlyBudget);
      return res.json({
        success: true,
        message: `Swapped with ${altProduct.title}! Smart savings applied.`,
        cart: calculated
      });
    } else {
      const cart = mockCarts[userId];
      if (cart) {
        const itemIdx = cart.items.findIndex(i => i.productId === Number(originalProductId));
        if (itemIdx > -1) {
          const prevQty = cart.items[itemIdx].quantity;
          cart.items.splice(itemIdx, 1);
          cart.items.push({
            productId: altProduct.id,
            title: altProduct.title,
            price: altProduct.price,
            mrp: altProduct.mrp,
            image: altProduct.image,
            category: altProduct.category,
            quantity: prevQty
          });
        }
      }

      const calculated = await calculateCartDetails(cart || { items: [] }, req.user.monthlyBudget);
      return res.json({
        success: true,
        message: `Swapped with ${altProduct.title}! Smart savings applied.`,
        cart: calculated
      });
    }
  } catch (error) {
    next(error);
  }
};
