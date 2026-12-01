import React, { createContext, useContext, useState, useEffect } from 'react';
import api from '../services/api.js';
import { useAuth } from './AuthContext.jsx';

const BudgetContext = createContext();

export const BudgetProvider = ({ children }) => {
  const { user } = useAuth();

  const [monthlyBudget, setMonthlyBudgetState] = useState(user?.monthlyBudget || 15000);
  const [currentSpent, setCurrentSpent] = useState(8394);
  const [savingsGenerated, setSavingsGenerated] = useState(4700);
  const [categorySpending, setCategorySpending] = useState([
    { category: 'electronics', amount: 3464, percentage: 41 },
    { category: "women's clothing", amount: 3042, percentage: 36 },
    { category: "men's clothing", amount: 1888, percentage: 23 }
  ]);
  const [alerts, setAlerts] = useState([
    {
      id: 1,
      type: 'INFO',
      message: 'Monthly budget active for November 2026.',
      threshold: 0,
      date: '2026-11-01'
    },
    {
      id: 2,
      type: 'SAVINGS_TIP',
      message: '₹4,700 saved so far by selecting BudgetBuddy Best Value alternatives!',
      threshold: 30,
      date: '2026-11-08'
    },
    {
      id: 3,
      type: 'WARNING_70',
      message: 'Notice: 55.9% of budget consumed. Daily pace is optimal.',
      threshold: 70,
      date: '2026-11-14'
    }
  ]);

  const [loading, setLoading] = useState(false);

  // Sync with user's budget setting
  useEffect(() => {
    if (user?.monthlyBudget) {
      setMonthlyBudgetState(user.monthlyBudget);
    }
  }, [user]);

  // Fetch live budget details from backend
  const fetchBudgetDetails = async () => {
    try {
      setLoading(true);
      const res = await api.get('/budget');
      if (res.data?.budget) {
        const b = res.data.budget;
        setMonthlyBudgetState(b.budgetAmount);
        setCurrentSpent(b.currentSpent);
        setSavingsGenerated(b.savingsGenerated);
        if (b.categorySpending?.length) setCategorySpending(b.categorySpending);
        if (b.alerts?.length) setAlerts(b.alerts);
      }
    } catch (err) {
      console.warn('Budget fetch fallback notice:', err.message);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (user) {
      fetchBudgetDetails();
    }
  }, [user]);

  const remainingBudget = Math.max(monthlyBudget - currentSpent, 0);
  const utilizationPercentage = monthlyBudget > 0 ? Math.min(Math.round((currentSpent / monthlyBudget) * 100), 100) : 0;

  // Day calculations
  const today = new Date().getDate(); // e.g. 18
  const daysInMonth = 30;
  const daysRemaining = Math.max(daysInMonth - today, 1);
  const recommendedDailyLimit = Math.max(Math.round(remainingBudget / daysRemaining), 0);

  // Set new budget limit
  const setBudgetLimit = async (newLimit) => {
    const val = Number(newLimit);
    if (!val || val < 500) return { success: false, message: 'Minimum budget is ₹500' };

    setMonthlyBudgetState(val);
    try {
      await api.put('/budget/set-limit', { amount: val });
    } catch (err) {
      console.warn('Budget sync local fallback');
    }
    return { success: true };
  };

  // Add spent amount on checkout
  const registerOrderSpend = (orderTotal, orderSavings, orderItems = []) => {
    setCurrentSpent(prev => prev + orderTotal);
    setSavingsGenerated(prev => prev + orderSavings);

    // Update category spending
    orderItems.forEach(item => {
      setCategorySpending(prev => {
        const existing = prev.find(c => c.category === item.category);
        if (existing) {
          return prev.map(c => c.category === item.category ? { ...c, amount: c.amount + (item.price * item.quantity) } : c);
        } else {
          return [...prev, { category: item.category, amount: item.price * item.quantity, percentage: 10 }];
        }
      });
    });

    // Check thresholds
    const newSpent = currentSpent + orderTotal;
    const newUtil = Math.round((newSpent / monthlyBudget) * 100);

    if (newUtil >= 100) {
      setAlerts(prev => [
        {
          id: Date.now(),
          type: 'EXCEEDED_100',
          message: `🚨 Critical: Your monthly shopping budget of ₹${monthlyBudget.toLocaleString('en-IN')} has been exceeded!`,
          threshold: 100,
          date: new Date().toISOString()
        },
        ...prev
      ]);
    } else if (newUtil >= 90) {
      setAlerts(prev => [
        {
          id: Date.now(),
          type: 'ALERT_90',
          message: `⚠️ Urgent: You have consumed ${newUtil}% of your shopping budget. Only ₹${(monthlyBudget - newSpent).toLocaleString('en-IN')} remains!`,
          threshold: 90,
          date: new Date().toISOString()
        },
        ...prev
      ]);
    }
  };

  return (
    <BudgetContext.Provider
      value={{
        monthlyBudget,
        currentSpent,
        remainingBudget,
        utilizationPercentage,
        savingsGenerated,
        recommendedDailyLimit,
        daysRemaining,
        categorySpending,
        alerts,
        loading,
        setBudgetLimit,
        registerOrderSpend,
        fetchBudgetDetails
      }}
    >
      {children}
    </BudgetContext.Provider>
  );
};

export const useBudget = () => useContext(BudgetContext);
