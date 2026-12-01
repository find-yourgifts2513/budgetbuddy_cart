import Budget from '../models/Budget.js';
import User from '../models/User.js';
import Order from '../models/Order.js';
import { getDBStatus } from '../config/db.js';
import { mockBudgets, mockOrders, mockUsers } from '../utils/mockStore.js';

// @desc    Get current user's monthly budget & alert status
// @route   GET /api/budget
export const getBudget = async (req, res, next) => {
  try {
    const userId = req.user._id.toString();
    const currentMonth = new Date().toISOString().slice(0, 7); // '2026-11'
    const userBudgetLimit = req.user.monthlyBudget || 15000;

    let budgetData;

    if (getDBStatus()) {
      budgetData = await Budget.findOne({ userId: req.user._id, month: currentMonth });
      if (!budgetData) {
        budgetData = await Budget.create({
          userId: req.user._id,
          month: currentMonth,
          budgetAmount: userBudgetLimit,
          currentSpent: 0,
          savingsGenerated: 0,
          alerts: [{
            type: 'INFO',
            message: `Monthly budget initiated at ₹${userBudgetLimit.toLocaleString('en-IN')}`,
            threshold: 0
          }]
        });
      }
    } else {
      const bKey = `${userId}_${currentMonth}`;
      if (!mockBudgets[bKey]) {
        mockBudgets[bKey] = {
          userId,
          month: currentMonth,
          budgetAmount: userBudgetLimit,
          currentSpent: 8394,
          savingsGenerated: 4700,
          categorySpending: [
            { category: 'electronics', amount: 3464, percentage: 41.3, itemCount: 1 },
            { category: 'women\'s clothing', amount: 3042, percentage: 36.2, itemCount: 3 },
            { category: 'men\'s clothing', amount: 1888, percentage: 22.5, itemCount: 2 }
          ],
          alerts: [
            {
              type: 'INFO',
              message: 'Monthly budget initialized for November 2026.',
              threshold: 0,
              date: new Date('2026-11-01'),
              read: true
            },
            {
              type: 'WARNING_70',
              message: 'Notice: You have reached 55.9% of your monthly shopping budget. ₹6,606 remaining.',
              threshold: 70,
              date: new Date('2026-11-12'),
              read: false
            }
          ]
        };
      }
      budgetData = mockBudgets[bKey];
    }

    const budgetAmount = budgetData.budgetAmount || userBudgetLimit;
    const currentSpent = budgetData.currentSpent || 0;
    const remainingBudget = Math.max(budgetAmount - currentSpent, 0);
    const utilizationPercentage = budgetAmount > 0 ? Math.min(Math.round((currentSpent / budgetAmount) * 100), 100) : 0;
    const actualUtilization = budgetAmount > 0 ? ((currentSpent / budgetAmount) * 100).toFixed(1) : '0';

    // Current day info
    const dayOfMonth = new Date().getDate();
    const daysInMonth = new Date(new Date().getFullYear(), new Date().getMonth() + 1, 0).getDate();
    const daysRemaining = Math.max(daysInMonth - dayOfMonth, 1);
    const recommendedDailyLimit = Math.max(Math.round(remainingBudget / daysRemaining), 0);

    // Dynamic alert generation
    const activeAlerts = [...(budgetData.alerts || [])];
    if (Number(actualUtilization) >= 100) {
      activeAlerts.unshift({
        type: 'EXCEEDED_100',
        message: `🚨 Critical Alert: You have exceeded your monthly budget by ₹${(currentSpent - budgetAmount).toLocaleString('en-IN')}!`,
        threshold: 100,
        date: new Date()
      });
    } else if (Number(actualUtilization) >= 90) {
      activeAlerts.unshift({
        type: 'ALERT_90',
        message: `⚠️ Urgent Warning: You have consumed ${actualUtilization}% of your shopping budget. Only ₹${remainingBudget.toLocaleString('en-IN')} remains.`,
        threshold: 90,
        date: new Date()
      });
    } else if (Number(actualUtilization) >= 70) {
      activeAlerts.unshift({
        type: 'WARNING_70',
        message: `Caution: You have utilized ${actualUtilization}% of your monthly limit.`,
        threshold: 70,
        date: new Date()
      });
    }

    res.json({
      success: true,
      budget: {
        month: currentMonth,
        budgetAmount,
        currentSpent,
        remainingBudget,
        utilizationPercentage,
        actualUtilization,
        savingsGenerated: budgetData.savingsGenerated || 4700,
        daysPassed: dayOfMonth,
        daysRemaining,
        recommendedDailyLimit,
        categorySpending: budgetData.categorySpending || [],
        alerts: activeAlerts
      }
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Set or update monthly budget
// @route   PUT /api/budget/set-limit
export const setMonthlyBudget = async (req, res, next) => {
  try {
    const { amount } = req.body;
    const newAmount = Number(amount);

    if (!newAmount || newAmount < 500) {
      return res.status(400).json({
        success: false,
        message: 'Please provide a valid budget amount (minimum ₹500)'
      });
    }

    const currentMonth = new Date().toISOString().slice(0, 7);
    const userId = req.user._id.toString();

    if (getDBStatus()) {
      await User.findByIdAndUpdate(req.user._id, { monthlyBudget: newAmount });
      const budget = await Budget.findOneAndUpdate(
        { userId: req.user._id, month: currentMonth },
        { $set: { budgetAmount: newAmount } },
        { upsert: true, new: true }
      );

      budget.alerts.push({
        type: 'INFO',
        message: `Monthly budget updated to ₹${newAmount.toLocaleString('en-IN')}`,
        threshold: 0,
        date: new Date()
      });
      await budget.save();

      return res.json({
        success: true,
        message: `Monthly budget set to ₹${newAmount.toLocaleString('en-IN')}`,
        budget
      });
    } else {
      const u = mockUsers.find(user => user._id.toString() === userId);
      if (u) u.monthlyBudget = newAmount;

      const bKey = `${userId}_${currentMonth}`;
      if (mockBudgets[bKey]) {
        mockBudgets[bKey].budgetAmount = newAmount;
      }

      return res.json({
        success: true,
        message: `Monthly budget set to ₹${newAmount.toLocaleString('en-IN')}`,
        budget: mockBudgets[bKey] || { budgetAmount: newAmount }
      });
    }
  } catch (error) {
    next(error);
  }
};

// @desc    Get complete expense analytics data
// @route   GET /api/budget/analytics
export const getExpenseAnalytics = async (req, res, next) => {
  try {
    const userId = req.user._id.toString();
    const currentMonth = new Date().toISOString().slice(0, 7);

    // Multi-month trend dataset (6 months)
    const monthlySpendingTrend = [
      { month: 'Jun', budget: 12000, spent: 9800, savings: 2400 },
      { month: 'Jul', budget: 12000, spent: 11400, savings: 3100 },
      { month: 'Aug', budget: 15000, spent: 13200, savings: 4200 },
      { month: 'Sep', budget: 15000, spent: 14800, savings: 3900 },
      { month: 'Oct', budget: 15000, spent: 10200, savings: 5100 },
      { month: 'Nov', budget: req.user.monthlyBudget || 15000, spent: 8394, savings: 4700 }
    ];

    // Category distribution breakdown
    const categorySpending = [
      { name: "Electronics", value: 3464, percentage: 41, color: '#6366F1' },
      { name: "Women's Clothing", value: 3042, percentage: 36, color: '#EC4899' },
      { name: "Men's Clothing", value: 1888, percentage: 23, color: '#10B981' },
      { name: "Jewelery", value: 499, percentage: 6, color: '#F59E0B' }
    ];

    // Budget vs Actual
    const budgetVsActual = [
      { metric: 'Budget Limit', amount: req.user.monthlyBudget || 15000, fill: '#3B82F6' },
      { metric: 'Actual Spent', amount: 8394, fill: '#10B981' },
      { metric: 'Savings Generated', amount: 4700, fill: '#8B5CF6' }
    ];

    res.json({
      success: true,
      analytics: {
        currentMonth,
        monthlySpendingTrend,
        categorySpending,
        budgetVsActual,
        keyMetrics: {
          totalSpentYearToDate: 67794,
          totalSavingsYearToDate: 23400,
          averageMonthlySpending: 11299,
          topCategory: 'Electronics',
          budgetAdherenceRate: '83.3%'
        }
      }
    });
  } catch (error) {
    next(error);
  }
};
