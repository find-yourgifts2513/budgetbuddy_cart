import { fetchEnrichedProducts } from '../utils/fakeStoreClient.js';
import {
  getSimilarProducts,
  getCartRecommendations,
  getBudgetRecommendations,
  findSmartAlternative,
  predictMonthlyExpense,
  generateAiAssistantAdvice
} from '../utils/aiEngine.js';
import { mockCarts, mockBudgets } from '../utils/mockStore.js';
import Cart from '../models/Cart.js';
import Budget from '../models/Budget.js';
import { getDBStatus } from '../config/db.js';

// @desc    Get comprehensive AI recommendations (Category, Cart, Budget, Preference)
// @route   GET /api/ai/recommendations
export const getRecommendations = async (req, res, next) => {
  try {
    const allProducts = await fetchEnrichedProducts();
    const userId = req.user._id.toString();
    const monthlyBudget = req.user.monthlyBudget || 15000;

    // Get user's cart
    let cartItems = [];
    let currentSpent = 8394;

    if (getDBStatus()) {
      const cart = await Cart.findOne({ userId: req.user._id });
      if (cart) cartItems = cart.items;
      const budgetDoc = await Budget.findOne({ userId: req.user._id });
      if (budgetDoc) currentSpent = budgetDoc.currentSpent;
    } else {
      cartItems = mockCarts[userId]?.items || [];
      const bKey = `${userId}_2026-11`;
      if (mockBudgets[bKey]) currentSpent = mockBudgets[bKey].currentSpent;
    }

    const remainingBudget = Math.max(monthlyBudget - currentSpent, 0);

    // 1. Category / Trending Recommendations (High-rated across categories)
    const categoryBased = allProducts
      .filter(p => p.rating?.rate >= 4.3)
      .slice(0, 4);

    // 2. Cart-Based Complementary Recommendations
    const cartBased = getCartRecommendations(cartItems, allProducts, remainingBudget, 4);

    // 3. Budget-Based Recommendations (Fits strictly in remaining budget with high utility)
    const budgetBased = getBudgetRecommendations(remainingBudget, allProducts, 4);

    // 4. Personalized / Preference-Based Recommendations
    const favCategories = req.user.preferences?.favoriteCategories || ['electronics', "women's clothing"];
    const preferenceBased = allProducts
      .filter(p => favCategories.some(cat => p.category.toLowerCase().includes(cat.toLowerCase())))
      .sort((a, b) => (b.rating?.rate || 0) - (a.rating?.rate || 0))
      .slice(0, 4);

    res.json({
      success: true,
      recommendations: {
        categoryBased,
        cartBased,
        budgetBased,
        preferenceBased,
        metadata: {
          remainingBudget,
          monthlyBudget,
          algorithm: 'Cosine Similarity & Multi-Attribute Utility Function'
        }
      }
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Smart Savings Engine - Alternative suggestions & best value highlights
// @route   GET /api/ai/savings-engine
export const getSmartSavings = async (req, res, next) => {
  try {
    const allProducts = await fetchEnrichedProducts();
    const userId = req.user._id.toString();

    let cartItems = [];
    if (getDBStatus()) {
      const cart = await Cart.findOne({ userId: req.user._id });
      if (cart) cartItems = cart.items;
    } else {
      cartItems = mockCarts[userId]?.items || [];
    }

    // Find smart alternatives for every cart item
    const alternativeOpportunities = [];
    let potentialAdditionalSavings = 0;

    cartItems.forEach(item => {
      const originalProduct = allProducts.find(p => p.id === item.productId) || item;
      const alt = findSmartAlternative(originalProduct, allProducts);
      if (alt) {
        const itemSavings = alt.savingsAmount * item.quantity;
        potentialAdditionalSavings += itemSavings;
        alternativeOpportunities.push({
          cartItem: item,
          ...alt,
          totalBatchSavings: itemSavings
        });
      }
    });

    // Best value products overall
    const bestValuePicks = allProducts
      .filter(p => p.isBestValue)
      .sort((a, b) => (b.savingsPercentage || 0) - (a.savingsPercentage || 0))
      .slice(0, 6);

    res.json({
      success: true,
      savingsEngine: {
        totalPotentialSavings: potentialAdditionalSavings,
        alternativeOpportunities,
        bestValuePicks,
        savingsInsights: [
          'Swapping premium brand items for verified BudgetBuddy Alternatives saves an average of 42% without sacrificing build quality.',
          'Consolidate clothing purchases during mid-month deal windows to lower overall basket cost.'
        ]
      }
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Spending Prediction & Monthly Expense Forecast (AIML Feature)
// @route   GET /api/ai/forecast
export const getExpenseForecast = async (req, res, next) => {
  try {
    const userId = req.user._id.toString();
    const monthlyBudget = req.user.monthlyBudget || 15000;
    const currentMonth = new Date().toISOString().slice(0, 7);

    let currentSpent = 8394;
    if (getDBStatus()) {
      const budgetDoc = await Budget.findOne({ userId: req.user._id, month: currentMonth });
      if (budgetDoc) currentSpent = budgetDoc.currentSpent;
    } else {
      const bKey = `${userId}_${currentMonth}`;
      if (mockBudgets[bKey]) currentSpent = mockBudgets[bKey].currentSpent;
    }

    const dayOfMonth = new Date().getDate(); // e.g. Day 18
    const daysInMonth = new Date(new Date().getFullYear(), new Date().getMonth() + 1, 0).getDate();

    const forecast = predictMonthlyExpense(currentSpent, monthlyBudget, dayOfMonth, daysInMonth);

    res.json({
      success: true,
      forecast
    });
  } catch (error) {
    next(error);
  }
};

// @desc    AI Savings Assistant Interactive Chat / Q&A
// @route   POST /api/ai/assistant
export const chatWithAiAssistant = async (req, res, next) => {
  try {
    const { question } = req.body;
    const userId = req.user._id.toString();
    const allProducts = await fetchEnrichedProducts();
    const monthlyBudget = req.user.monthlyBudget || 15000;

    let cartItems = [];
    let currentSpent = 8394;

    if (getDBStatus()) {
      const cart = await Cart.findOne({ userId: req.user._id });
      if (cart) cartItems = cart.items;
      const budgetDoc = await Budget.findOne({ userId: req.user._id });
      if (budgetDoc) currentSpent = budgetDoc.currentSpent;
    } else {
      cartItems = mockCarts[userId]?.items || [];
      const bKey = `${userId}_2026-11`;
      if (mockBudgets[bKey]) currentSpent = mockBudgets[bKey].currentSpent;
    }

    const advice = generateAiAssistantAdvice({
      question,
      cartItems,
      budget: monthlyBudget,
      currentSpent,
      allProducts
    });

    res.json({
      success: true,
      response: advice
    });
  } catch (error) {
    next(error);
  }
};
