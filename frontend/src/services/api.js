import axios from 'axios';
import { initialMockProducts, demoUser, demoAdmin } from './mockData.js';

const configuredApiUrl = (import.meta.env.VITE_API_URL || 'http://localhost:5000').replace(/\/+$/, '');
const API_BASE_URL = configuredApiUrl.endsWith('/api')
  ? configuredApiUrl
  : `${configuredApiUrl}/api`;

const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
  timeout: 8000,
});

// Request Interceptor: Attach JWT Token if available
api.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem('budgetbuddy_token');
    if (token) {
      config.headers.Authorization = 'Bearer ' + token;
    }
    return config;
  },
  (error) => Promise.reject(error)
);

// Response Interceptor: Seamless Fallback Handling
api.interceptors.response.use(
  (response) => response,
  async (error) => {
    console.warn(`API call failed (${error.config?.url}):`, error.message);
    
    // Fallback interceptor for offline / demo mode
    const url = error.config?.url || '';

    if (url.includes('/products/categories/list')) {
      const categories = [
        {
          name: "men's clothing",
          count: initialMockProducts.filter(product => product.category === "men's clothing").length,
          sampleImage: initialMockProducts[0].image
        },
        {
          name: "jewelery",
          count: initialMockProducts.filter(product => product.category === 'jewelery').length,
          sampleImage: initialMockProducts[4].image
        },
        {
          name: 'electronics',
          count: initialMockProducts.filter(product => product.category === 'electronics').length,
          sampleImage: initialMockProducts[8].image
        },
        {
          name: "women's clothing",
          count: initialMockProducts.filter(product => product.category === "women's clothing").length,
          sampleImage: initialMockProducts[14].image
        }
      ];
      return { data: { success: true, categories } };
    }

    if (url.includes('/products/featured/deals')) {
      return {
        data: {
          success: true,
          bestValueDeals: initialMockProducts.filter(p => p.isBestValue).slice(0, 8),
          topBudgetFriendly: initialMockProducts.filter(p => p.isBudgetFriendly).slice(0, 6)
        }
      };
    }

    if (url.includes('/products') && !url.includes('/ai/')) {
      return {
        data: {
          success: true,
          products: initialMockProducts,
          totalCount: initialMockProducts.length,
          totalPages: 1,
          currentPage: 1
        }
      };
    }

    if (url.includes('/budget/analytics')) {
      return {
        data: {
          success: true,
          analytics: {
            currentMonth: '2026-11',
            monthlySpendingTrend: [
              { month: 'Jun', budget: 12000, spent: 9800, savings: 2400 },
              { month: 'Jul', budget: 12000, spent: 11400, savings: 3100 },
              { month: 'Aug', budget: 15000, spent: 13200, savings: 4200 },
              { month: 'Sep', budget: 15000, spent: 14800, savings: 3900 },
              { month: 'Oct', budget: 15000, spent: 10200, savings: 5100 },
              { month: 'Nov', budget: 15000, spent: 8394, savings: 4700 }
            ],
            categorySpending: [
              { name: "Electronics", value: 3464, percentage: 41, color: '#6366F1' },
              { name: "Women's Clothing", value: 3042, percentage: 36, color: '#EC4899' },
              { name: "Men's Clothing", value: 1888, percentage: 23, color: '#10B981' },
              { name: "Jewelery", value: 499, percentage: 6, color: '#F59E0B' }
            ],
            budgetVsActual: [
              { metric: 'Budget Limit', amount: 15000, fill: '#3B82F6' },
              { metric: 'Actual Spent', amount: 8394, fill: '#10B981' },
              { metric: 'Savings Generated', amount: 4700, fill: '#8B5CF6' }
            ],
            keyMetrics: {
              totalSpentYearToDate: 67794,
              totalSavingsYearToDate: 23400,
              averageMonthlySpending: 11299,
              topCategory: 'Electronics',
              budgetAdherenceRate: '83.3%'
            }
          }
        }
      };
    }

    if (url.includes('/ai/forecast')) {
      return {
        data: {
          success: true,
          forecast: {
            currentSpent: 8394,
            monthlyBudget: 15000,
            remainingBudget: 6606,
            daysPassed: 18,
            daysRemaining: 12,
            dailyBurnRate: 466,
            predictedTotal: 13986,
            overBudgetAmount: 0,
            currentUtilization: 56,
            forecastedUtilization: 93,
            riskLevel: 'MODERATE',
            riskColor: 'amber',
            message: 'Moderate Risk: Projected spend is ₹13,986 (93% of budget). Daily discretionary limit is ₹550.',
            trendPoints: Array.from({ length: 30 }, (_, i) => ({
              day: `Day ${i + 1}`,
              actual: i < 18 ? Math.round((8394 / 18) * (i + 1)) : null,
              forecast: Math.round(i < 18 ? (8394 / 18) * (i + 1) : 8394 + 466 * (i - 17)),
              budgetLimit: 15000
            }))
          }
        }
      };
    }

    return Promise.reject(error);
  }
);

export default api;
