import Wishlist from '../models/Wishlist.js';
import Cart from '../models/Cart.js';
import { getDBStatus } from '../config/db.js';
import { mockWishlists, mockCarts } from '../utils/mockStore.js';
import { fetchEnrichedProducts } from '../utils/fakeStoreClient.js';

// @desc    Get user's wishlist
// @route   GET /api/wishlist
export const getWishlist = async (req, res, next) => {
  try {
    const userId = req.user._id.toString();

    if (getDBStatus()) {
      let wishlist = await Wishlist.findOne({ userId: req.user._id });
      if (!wishlist) {
        wishlist = await Wishlist.create({ userId: req.user._id, items: [] });
      }
      return res.json({ success: true, count: wishlist.items.length, items: wishlist.items });
    } else {
      if (!mockWishlists[userId]) {
        mockWishlists[userId] = { userId, items: [] };
      }
      const wishlist = mockWishlists[userId];
      return res.json({ success: true, count: wishlist.items.length, items: wishlist.items });
    }
  } catch (error) {
    next(error);
  }
};

// @desc    Add item to wishlist
// @route   POST /api/wishlist
export const addToWishlist = async (req, res, next) => {
  try {
    const { productId } = req.body;
    const userId = req.user._id.toString();
    const allProducts = await fetchEnrichedProducts();
    const product = allProducts.find(p => p.id === Number(productId));

    if (!product) {
      return res.status(404).json({ success: false, message: 'Product not found' });
    }

    if (getDBStatus()) {
      let wishlist = await Wishlist.findOne({ userId: req.user._id });
      if (!wishlist) {
        wishlist = new Wishlist({ userId: req.user._id, items: [] });
      }

      const exists = wishlist.items.some(i => i.productId === product.id);
      if (!exists) {
        wishlist.items.push({
          productId: product.id,
          title: product.title,
          price: product.price,
          image: product.image,
          category: product.category,
          rating: product.rating
        });
        await wishlist.save();
      }

      return res.json({ success: true, message: 'Added to wishlist', items: wishlist.items });
    } else {
      if (!mockWishlists[userId]) {
        mockWishlists[userId] = { userId, items: [] };
      }
      const wishlist = mockWishlists[userId];
      const exists = wishlist.items.some(i => i.productId === product.id);
      if (!exists) {
        wishlist.items.push({
          productId: product.id,
          title: product.title,
          price: product.price,
          image: product.image,
          category: product.category,
          rating: product.rating,
          addedAt: new Date()
        });
      }
      return res.json({ success: true, message: 'Added to wishlist', items: wishlist.items });
    }
  } catch (error) {
    next(error);
  }
};

// @desc    Remove item from wishlist
// @route   DELETE /api/wishlist/:productId
export const removeFromWishlist = async (req, res, next) => {
  try {
    const productId = Number(req.params.productId);
    const userId = req.user._id.toString();

    if (getDBStatus()) {
      const wishlist = await Wishlist.findOne({ userId: req.user._id });
      if (wishlist) {
        wishlist.items = wishlist.items.filter(i => i.productId !== productId);
        await wishlist.save();
      }
      return res.json({ success: true, message: 'Removed from wishlist', items: wishlist?.items || [] });
    } else {
      const wishlist = mockWishlists[userId];
      if (wishlist) {
        wishlist.items = wishlist.items.filter(i => i.productId !== productId);
      }
      return res.json({ success: true, message: 'Removed from wishlist', items: wishlist?.items || [] });
    }
  } catch (error) {
    next(error);
  }
};

// @desc    Move item from wishlist to cart
// @route   POST /api/wishlist/move-to-cart
export const moveToCart = async (req, res, next) => {
  try {
    const { productId } = req.body;
    const userId = req.user._id.toString();
    const allProducts = await fetchEnrichedProducts();
    const product = allProducts.find(p => p.id === Number(productId));

    if (!product) {
      return res.status(404).json({ success: false, message: 'Product not found' });
    }

    if (getDBStatus()) {
      // Remove from wishlist
      const wishlist = await Wishlist.findOne({ userId: req.user._id });
      if (wishlist) {
        wishlist.items = wishlist.items.filter(i => i.productId !== product.id);
        await wishlist.save();
      }

      // Add to cart
      let cart = await Cart.findOne({ userId: req.user._id });
      if (!cart) cart = new Cart({ userId: req.user._id, items: [] });

      const item = cart.items.find(i => i.productId === product.id);
      if (item) {
        item.quantity += 1;
      } else {
        cart.items.push({
          productId: product.id,
          title: product.title,
          price: product.price,
          mrp: product.mrp,
          image: product.image,
          category: product.category,
          quantity: 1
        });
      }
      await cart.save();

      return res.json({ success: true, message: 'Moved item to cart' });
    } else {
      // Mock store
      const wishlist = mockWishlists[userId];
      if (wishlist) {
        wishlist.items = wishlist.items.filter(i => i.productId !== product.id);
      }

      if (!mockCarts[userId]) mockCarts[userId] = { userId, items: [] };
      const cart = mockCarts[userId];
      const item = cart.items.find(i => i.productId === product.id);
      if (item) {
        item.quantity += 1;
      } else {
        cart.items.push({
          productId: product.id,
          title: product.title,
          price: product.price,
          mrp: product.mrp,
          image: product.image,
          category: product.category,
          quantity: 1
        });
      }

      return res.json({ success: true, message: 'Moved item to cart' });
    }
  } catch (error) {
    next(error);
  }
};
