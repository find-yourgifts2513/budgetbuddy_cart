import Order from '../models/Order.js';
import Cart from '../models/Cart.js';
import Budget from '../models/Budget.js';
import { getDBStatus } from '../config/db.js';
import { mockOrders, mockCarts, mockBudgets } from '../utils/mockStore.js';
import { fetchEnrichedProducts } from '../utils/fakeStoreClient.js';

// @desc    Place a new order
// @route   POST /api/orders
export const placeOrder = async (req, res, next) => {
  try {
    const { shippingAddress, paymentMethod = 'upi' } = req.body;
    const userId = req.user._id.toString();
    const currentMonth = new Date().toISOString().slice(0, 7);

    if (!shippingAddress || !shippingAddress.fullName || !shippingAddress.street || !shippingAddress.city) {
      return res.status(400).json({
        success: false,
        message: 'Please provide full shipping details'
      });
    }

    // Retrieve cart items
    let cartItems = [];
    if (getDBStatus()) {
      const cart = await Cart.findOne({ userId: req.user._id });
      if (!cart || cart.items.length === 0) {
        return res.status(400).json({ success: false, message: 'Your cart is empty' });
      }
      cartItems = cart.items;
    } else {
      const cart = mockCarts[userId];
      if (!cart || cart.items.length === 0) {
        return res.status(400).json({ success: false, message: 'Your cart is empty' });
      }
      cartItems = cart.items;
    }

    // Calculate totals
    const allProducts = await fetchEnrichedProducts();
    let subtotal = 0;
    let savingsAmount = 0;
    const orderItems = [];

    cartItems.forEach(item => {
      const p = allProducts.find(prod => prod.id === item.productId) || item;
      const itemSubtotal = p.price * item.quantity;
      subtotal += itemSubtotal;
      const mrp = p.mrp || Math.round(p.price * 1.35);
      savingsAmount += (mrp - p.price) * item.quantity;

      orderItems.push({
        productId: p.id,
        title: p.title,
        price: p.price,
        quantity: item.quantity,
        image: p.image,
        category: p.category
      });
    });

    const tax = Math.round(subtotal * 0.05);
    const totalAmount = subtotal + tax;
    const orderId = `BB-2026-${Math.floor(1000 + Math.random() * 9000)}`;

    const trackingSteps = [
      { status: 'Placed', description: 'Order confirmed and verified', timestamp: new Date(), completed: true },
      { status: 'Processing', description: 'Dispatched to fulfillment center', timestamp: new Date(Date.now() + 3600000), completed: true },
      { status: 'Shipped', description: 'Handed over to courier partner', timestamp: null, completed: false },
      { status: 'Delivered', description: 'Delivered to your address', timestamp: null, completed: false }
    ];

    const estimatedDelivery = new Date(Date.now() + 3 * 24 * 60 * 60 * 1000);

    const paymentDetails = {
      method: paymentMethod,
      transactionId: `TXN-${paymentMethod.toUpperCase()}-${Math.floor(100000 + Math.random() * 900000)}`,
      status: 'success',
      paidAt: new Date()
    };

    let newOrder;

    if (getDBStatus()) {
      newOrder = await Order.create({
        orderId,
        userId: req.user._id,
        items: orderItems,
        shippingAddress: {
          fullName: shippingAddress.fullName,
          street: shippingAddress.street,
          city: shippingAddress.city,
          state: shippingAddress.state || 'Karnataka',
          postalCode: shippingAddress.postalCode || '560001',
          phone: shippingAddress.phone || req.user.phone || '+91 98765 43210',
          email: shippingAddress.email || req.user.email
        },
        paymentDetails,
        subtotal,
        tax,
        savingsAmount,
        totalAmount,
        status: 'Placed',
        trackingSteps,
        estimatedDelivery
      });

      // Clear DB Cart
      await Cart.findOneAndUpdate({ userId: req.user._id }, { $set: { items: [] } });

      // Update Budget
      const budget = await Budget.findOne({ userId: req.user._id, month: currentMonth });
      if (budget) {
        budget.currentSpent += totalAmount;
        budget.savingsGenerated += savingsAmount;

        const util = (budget.currentSpent / budget.budgetAmount) * 100;
        if (util >= 100) {
          budget.alerts.push({
            type: 'EXCEEDED_100',
            threshold: 100,
            message: `⚠️ Alert: Your shopping spend has exceeded your monthly budget of ₹${budget.budgetAmount.toLocaleString('en-IN')}!`,
            date: new Date()
          });
        } else if (util >= 90) {
          budget.alerts.push({
            type: 'ALERT_90',
            threshold: 90,
            message: `Critical Warning: You have utilized 90% of your monthly budget. Only ₹${(budget.budgetAmount - budget.currentSpent).toLocaleString('en-IN')} remains.`,
            date: new Date()
          });
        } else if (util >= 70) {
          budget.alerts.push({
            type: 'WARNING_70',
            threshold: 70,
            message: `Budget Notice: You have crossed 70% of your monthly budget limit.`,
            date: new Date()
          });
        }

        await budget.save();
      }
    } else {
      // Mock Store
      newOrder = {
        _id: 'ord_' + Date.now(),
        orderId,
        userId,
        userName: req.user.name,
        userEmail: req.user.email,
        items: orderItems,
        shippingAddress: {
          fullName: shippingAddress.fullName,
          street: shippingAddress.street,
          city: shippingAddress.city,
          state: shippingAddress.state || 'Karnataka',
          postalCode: shippingAddress.postalCode || '560001',
          phone: shippingAddress.phone || req.user.phone || '+91 98765 43210',
          email: shippingAddress.email || req.user.email
        },
        paymentDetails,
        subtotal,
        tax,
        savingsAmount,
        totalAmount,
        status: 'Placed',
        trackingSteps,
        estimatedDelivery,
        orderDate: new Date()
      };

      mockOrders.unshift(newOrder);

      // Clear mock cart
      if (mockCarts[userId]) {
        mockCarts[userId].items = [];
      }

      // Update mock budget
      const bKey = `${userId}_${currentMonth}`;
      if (mockBudgets[bKey]) {
        mockBudgets[bKey].currentSpent += totalAmount;
        mockBudgets[bKey].savingsGenerated += savingsAmount;
      }
    }

    res.status(201).json({
      success: true,
      message: 'Order placed successfully! Thank you for shopping smart with BudgetBuddy.',
      order: newOrder
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Get logged in user's orders
// @route   GET /api/orders/my-orders
export const getMyOrders = async (req, res, next) => {
  try {
    const userId = req.user._id.toString();

    if (getDBStatus()) {
      const orders = await Order.find({ userId: req.user._id }).sort({ orderDate: -1 });
      return res.json({ success: true, count: orders.length, orders });
    } else {
      const orders = mockOrders.filter(o => o.userId === userId || o.userEmail === req.user.email);
      return res.json({ success: true, count: orders.length, orders });
    }
  } catch (error) {
    next(error);
  }
};

// @desc    Get order by ID
// @route   GET /api/orders/:id
export const getOrderById = async (req, res, next) => {
  try {
    const orderIdParam = req.params.id;

    if (getDBStatus()) {
      const order = await Order.findOne({
        $or: [{ _id: orderIdParam }, { orderId: orderIdParam }]
      });
      if (!order) {
        return res.status(404).json({ success: false, message: 'Order not found' });
      }
      return res.json({ success: true, order });
    } else {
      const order = mockOrders.find(o => o._id === orderIdParam || o.orderId === orderIdParam);
      if (!order) {
        return res.status(404).json({ success: false, message: 'Order not found' });
      }
      return res.json({ success: true, order });
    }
  } catch (error) {
    next(error);
  }
};

// @desc    Get all orders (Admin only)
// @route   GET /api/orders/admin/all
export const getAllOrders = async (req, res, next) => {
  try {
    if (getDBStatus()) {
      const orders = await Order.find().populate('userId', 'name email').sort({ orderDate: -1 });
      return res.json({ success: true, count: orders.length, orders });
    } else {
      return res.json({ success: true, count: mockOrders.length, orders: mockOrders });
    }
  } catch (error) {
    next(error);
  }
};

// @desc    Update order status (Admin only)
// @route   PUT /api/orders/:id/status
export const updateOrderStatus = async (req, res, next) => {
  try {
    const { status } = req.body;
    const orderIdParam = req.params.id;

    const allowed = ['Placed', 'Processing', 'Shipped', 'Delivered', 'Cancelled'];
    if (!allowed.includes(status)) {
      return res.status(400).json({ success: false, message: 'Invalid status value' });
    }

    if (getDBStatus()) {
      const order = await Order.findOne({
        $or: [{ _id: orderIdParam }, { orderId: orderIdParam }]
      });
      if (!order) return res.status(404).json({ success: false, message: 'Order not found' });

      order.status = status;
      // Update step
      const step = order.trackingSteps.find(s => s.status === status);
      if (step) {
        step.completed = true;
        step.timestamp = new Date();
      }
      await order.save();
      return res.json({ success: true, message: `Order status updated to ${status}`, order });
    } else {
      const order = mockOrders.find(o => o._id === orderIdParam || o.orderId === orderIdParam);
      if (!order) return res.status(404).json({ success: false, message: 'Order not found' });

      order.status = status;
      const step = order.trackingSteps.find(s => s.status === status);
      if (step) {
        step.completed = true;
        step.timestamp = new Date();
      }
      return res.json({ success: true, message: `Order status updated to ${status}`, order });
    }
  } catch (error) {
    next(error);
  }
};
