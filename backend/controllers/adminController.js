import User from '../models/User.js';
import Order from '../models/Order.js';
import { getDBStatus } from '../config/db.js';
import { mockUsers, mockOrders, mockProducts } from '../utils/mockStore.js';
import { fetchEnrichedProducts } from '../utils/fakeStoreClient.js';

// @desc    Get Admin Overview & Analytics Statistics
// @route   GET /api/admin/stats
export const getAdminStats = async (req, res, next) => {
  try {
    const products = await fetchEnrichedProducts();

    let totalUsers = 2;
    let totalOrders = 3;
    let totalRevenue = 8918;
    let averageOrderValue = 2972;

    if (getDBStatus()) {
      totalUsers = await User.countDocuments();
      totalOrders = await Order.countDocuments();
      const revenueAgg = await Order.aggregate([
        { $match: { 'paymentDetails.status': 'success' } },
        { $group: { _id: null, total: { $sum: '$totalAmount' } } }
      ]);
      totalRevenue = revenueAgg[0]?.total || 0;
      averageOrderValue = totalOrders > 0 ? Math.round(totalRevenue / totalOrders) : 0;
    } else {
      totalUsers = mockUsers.length;
      totalOrders = mockOrders.length;
      totalRevenue = mockOrders.reduce((sum, ord) => sum + ord.totalAmount, 0);
      averageOrderValue = totalOrders > 0 ? Math.round(totalRevenue / totalOrders) : 0;
    }

    // Monthly revenue chart data
    const monthlySales = [
      { month: 'Jun', revenue: 42000, orders: 14 },
      { month: 'Jul', revenue: 58000, orders: 19 },
      { month: 'Aug', revenue: 64000, orders: 22 },
      { month: 'Sep', revenue: 79000, orders: 28 },
      { month: 'Oct', revenue: 85000, orders: 31 },
      { month: 'Nov', revenue: totalRevenue, orders: totalOrders }
    ];

    // Category performance
    const categorySales = [
      { category: 'Electronics', revenue: Math.round(totalRevenue * 0.45), orders: 18 },
      { category: "Women's Clothing", revenue: Math.round(totalRevenue * 0.30), orders: 14 },
      { category: "Men's Clothing", revenue: Math.round(totalRevenue * 0.18), orders: 9 },
      { category: 'Jewelery', revenue: Math.round(totalRevenue * 0.07), orders: 4 }
    ];

    // Top selling products
    const topProducts = products.slice(0, 5).map(p => ({
      id: p.id,
      title: p.title,
      category: p.category,
      price: p.price,
      stock: p.stock,
      salesCount: Math.floor(20 + p.rating.count / 10),
      revenueGenerated: Math.floor(20 + p.rating.count / 10) * p.price
    }));

    res.json({
      success: true,
      stats: {
        totalUsers,
        totalOrders,
        totalRevenue,
        averageOrderValue,
        totalSavingsEnabled: 31800,
        monthlySales,
        categorySales,
        topProducts
      }
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Get all registered users (Admin only)
// @route   GET /api/admin/users
export const getAllUsers = async (req, res, next) => {
  try {
    if (getDBStatus()) {
      const users = await User.find().select('-password').sort({ createdAt: -1 });
      return res.json({ success: true, count: users.length, users });
    } else {
      const sanitized = mockUsers.map(({ password, ...rest }) => rest);
      return res.json({ success: true, count: sanitized.length, users: sanitized });
    }
  } catch (error) {
    next(error);
  }
};

// @desc    Update user role (e.g., promote to admin or demote)
// @route   PUT /api/admin/users/:id/role
export const updateUserRole = async (req, res, next) => {
  try {
    const { role } = req.body;
    const userId = req.params.id;

    if (!['user', 'admin'].includes(role)) {
      return res.status(400).json({ success: false, message: 'Invalid role specified' });
    }

    if (getDBStatus()) {
      const user = await User.findByIdAndUpdate(userId, { role }, { new: true }).select('-password');
      if (!user) return res.status(404).json({ success: false, message: 'User not found' });
      return res.json({ success: true, message: `Role updated to ${role}`, user });
    } else {
      const user = mockUsers.find(u => u._id.toString() === userId);
      if (!user) return res.status(404).json({ success: false, message: 'User not found' });
      user.role = role;
      const { password, ...sanitized } = user;
      return res.json({ success: true, message: `Role updated to ${role}`, user: sanitized });
    }
  } catch (error) {
    next(error);
  }
};

// @desc    Delete user
// @route   DELETE /api/admin/users/:id
export const deleteUser = async (req, res, next) => {
  try {
    const userId = req.params.id;

    if (getDBStatus()) {
      await User.findByIdAndDelete(userId);
      return res.json({ success: true, message: 'User removed successfully' });
    } else {
      const idx = mockUsers.findIndex(u => u._id.toString() === userId);
      if (idx > -1) {
        mockUsers.splice(idx, 1);
      }
      return res.json({ success: true, message: 'User removed successfully' });
    }
  } catch (error) {
    next(error);
  }
};
