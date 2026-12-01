import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import {
  Sparkles,
  ArrowRight,
  ShieldCheck,
  TrendingDown,
  PieChart,
  Bot,
  Zap,
  CheckCircle2,
  Package,
  Layers,
  ArrowLeftRight
} from 'lucide-react';
import api from '../services/api.js';
import ProductCard from '../components/common/ProductCard.jsx';
import BudgetMeter from '../components/common/BudgetMeter.jsx';
import { useBudget } from '../context/BudgetContext.jsx';
import { initialMockProducts } from '../services/mockData.js';

const HomePage = () => {
  const { monthlyBudget, currentSpent, remainingBudget, savingsGenerated } = useBudget();
  const [featuredProducts, setFeaturedProducts] = useState(() => 
    initialMockProducts.filter(p => p.isBestValue).slice(0, 8)
  );
  const [categories, setCategories] = useState([
    { name: "electronics", label: "Electronics & Audio", count: 11, icon: Zap, color: "from-blue-500 to-indigo-600" },
    { name: "women's clothing", label: "Women's Fashion", count: 8, icon: Layers, color: "from-pink-500 to-rose-600" },
    { name: "men's clothing", label: "Men's Fashion", count: 8, icon: Package, color: "from-emerald-500 to-teal-600" },
    { name: "jewelery", label: "Jewelery & Watches", count: 6, icon: Sparkles, color: "from-amber-500 to-orange-600" }
  ]);

  useEffect(() => {
    const loadFeatured = async () => {
      try {
        const res = await api.get('/products/featured/deals');
        if (res.data?.bestValueDeals?.length) {
          setFeaturedProducts(res.data.bestValueDeals);
        }
      } catch (err) {
        // Fallback
      }
    };
    loadFeatured();
  }, []);

  return (
    <div className="space-y-16 pb-16">
      
      {/* Hero Section with Live Budget Preview */}
      <section className="relative overflow-hidden pt-8 pb-12 sm:pt-16 sm:pb-20">
        {/* Background glow orbs */}
        <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-[600px] h-[300px] bg-gradient-to-tr from-brand-500/20 via-accent-500/10 to-transparent blur-3xl -z-10 rounded-full" />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            
            {/* Left Column: Headline & Action */}
            <div className="lg:col-span-7 space-y-6 text-center lg:text-left">
              <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-brand-500/10 border border-brand-500/20 text-brand-600 dark:text-brand-400 text-xs font-bold uppercase tracking-wider">
                <Sparkles className="w-4 h-4 text-brand-500" />
                BE AIML Mini Project • AI Smart Shopping System
              </div>

              <h1 className="text-4xl sm:text-6xl font-black tracking-tight text-slate-900 dark:text-white leading-[1.15]">
                Smart Shopping Meets{' '}
                <span className="bg-gradient-to-r from-brand-600 via-teal-500 to-accent-600 bg-clip-text text-transparent">
                  Intelligent Budgeting
                </span>
              </h1>

              <p className="text-base sm:text-lg text-slate-600 dark:text-slate-300 max-w-xl mx-auto lg:mx-0 leading-relaxed font-normal">
                Never overspend again. BudgetBuddy Cart combines dynamic FakeStore catalog browsing with real-time budget tracking, cosine similarity recommendations, and instant cheaper alternative swaps.
              </p>

              <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4 pt-2">
                <Link
                  to="/products"
                  className="w-full sm:w-auto px-8 py-3.5 rounded-2xl bg-brand-600 hover:bg-brand-700 text-white font-bold text-sm shadow-xl shadow-brand-500/25 hover:shadow-brand-500/40 hover:-translate-y-0.5 transition-all flex items-center justify-center gap-2 group"
                >
                  <span>Start Smart Shopping</span>
                  <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </Link>

                <Link
                  to="/budget"
                  className="w-full sm:w-auto px-8 py-3.5 rounded-2xl glass-panel hover:bg-slate-100 dark:hover:bg-slate-800 text-slate-800 dark:text-white font-bold text-sm transition-all flex items-center justify-center gap-2"
                >
                  <PieChart className="w-4 h-4 text-brand-500" />
                  <span>View Budget Dashboard</span>
                </Link>
              </div>

              {/* Trust & Metric Pills */}
              <div className="pt-6 grid grid-cols-3 gap-4 border-t border-slate-200 dark:border-slate-800 text-center lg:text-left">
                <div>
                  <p className="text-2xl font-black text-slate-900 dark:text-white">₹{savingsGenerated.toLocaleString('en-IN')}</p>
                  <p className="text-xs text-slate-400 font-medium">Smart Savings Achieved</p>
                </div>
                <div>
                  <p className="text-2xl font-black text-brand-600 dark:text-brand-400">70% / 90%</p>
                  <p className="text-xs text-slate-400 font-medium">Predictive Risk Alerts</p>
                </div>
                <div>
                  <p className="text-2xl font-black text-accent-600 dark:text-accent-400">4-Way</p>
                  <p className="text-xs text-slate-400 font-medium">AI Recommendation Engine</p>
                </div>
              </div>
            </div>

            {/* Right Column: Live Interactive Budget Widget */}
            <div className="lg:col-span-5">
              <div className="relative">
                <div className="absolute -inset-1 rounded-3xl bg-gradient-to-r from-brand-500 to-accent-600 opacity-30 blur-xl" />

                <div className="relative p-6 rounded-3xl glass-panel space-y-6 border border-slate-200 dark:border-slate-700 shadow-2xl">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2.5">
                      <div className="p-2 rounded-xl bg-brand-500/10 text-brand-600 dark:text-brand-400">
                        <ShieldCheck className="w-5 h-5" />
                      </div>
                      <div>
                        <h4 className="text-sm font-bold text-slate-900 dark:text-white">
                          Live Budget Monitor
                        </h4>
                        <p className="text-xs text-slate-400">Real-Time Cart Protection</p>
                      </div>
                    </div>
                    <span className="px-2.5 py-1 rounded-full text-xs font-bold bg-emerald-100 text-emerald-800 dark:bg-emerald-950/60 dark:text-emerald-300">
                      Active
                    </span>
                  </div>

                  <BudgetMeter
                    spent={currentSpent}
                    budget={monthlyBudget}
                    compact={false}
                  />

                  {/* AI Alternative Spotlight Mini-Card */}
                  <div className="p-4 rounded-2xl bg-brand-50 dark:bg-brand-950/40 border border-brand-200 dark:border-brand-800/60 space-y-2">
                    <div className="flex items-center gap-2 text-xs font-bold text-brand-700 dark:text-brand-300">
                      <ArrowLeftRight className="w-4 h-4" />
                      <span>Smart Savings Opportunity Detected</span>
                    </div>
                    <p className="text-xs text-slate-600 dark:text-slate-300 leading-snug">
                      Swapping 2TB Hard Drive with <span className="font-semibold text-slate-900 dark:text-white">Silicon Power 256GB SSD</span> saves <span className="font-extrabold text-emerald-600 dark:text-emerald-400">₹1,800 (54%)</span> while retaining 4.8★ customer satisfaction.
                    </p>
                    <Link
                      to="/cart"
                      className="inline-flex items-center gap-1 text-xs font-bold text-brand-600 dark:text-brand-400 hover:underline pt-1"
                    >
                      <span>Try it in Cart</span>
                      <ArrowRight className="w-3 h-3" />
                    </Link>
                  </div>
                </div>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* Categories Showcase */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-end justify-between mb-8">
          <div>
            <span className="text-xs font-bold text-brand-600 dark:text-brand-400 uppercase tracking-wider">
              Explore Catalog
            </span>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-white mt-1">
              Shop by Category
            </h2>
          </div>
          <Link to="/products" className="text-xs sm:text-sm font-semibold text-brand-600 dark:text-brand-400 hover:underline flex items-center gap-1">
            <span>View All</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
          {categories.map((cat, idx) => {
            const Icon = cat.icon;
            return (
              <Link
                key={idx}
                to={`/products?category=${encodeURIComponent(cat.name)}`}
                className="group p-5 rounded-3xl glass-panel hover:border-brand-500/50 hover:shadow-xl transition-all duration-300 flex flex-col justify-between h-40"
              >
                <div className={`w-12 h-12 rounded-2xl bg-gradient-to-tr ${cat.color} flex items-center justify-center text-white shadow-md group-hover:scale-110 transition-transform`}>
                  <Icon className="w-6 h-6" />
                </div>
                <div>
                  <h3 className="font-bold text-slate-900 dark:text-white text-base group-hover:text-brand-600 dark:group-hover:text-brand-400 transition">
                    {cat.label}
                  </h3>
                  <p className="text-xs text-slate-400 mt-0.5">{cat.count} Enriched Items</p>
                </div>
              </Link>
            );
          })}
        </div>
      </section>

      {/* Featured "Best Value" Deals Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col sm:flex-row items-start sm:items-end justify-between gap-4 mb-8">
          <div>
            <div className="flex items-center gap-2 text-xs font-bold text-emerald-600 dark:text-emerald-400 uppercase tracking-wider">
              <Sparkles className="w-4 h-4" />
              <span>Smart Savings Engine Picks</span>
            </div>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-white mt-1">
              Top Best-Value Products
            </h2>
            <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400 mt-1">
              Ranked highest by user reviews and maximum discount per rupee.
            </p>
          </div>

          <Link
            to="/products?bestValueOnly=true"
            className="px-4 py-2 rounded-xl bg-brand-50 text-brand-700 dark:bg-brand-950/50 dark:text-brand-300 hover:bg-brand-100 dark:hover:bg-brand-900 text-xs font-bold transition flex items-center gap-1.5"
          >
            <span>View All Best-Value</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {featuredProducts.slice(0, 8).map(product => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </section>

      {/* Core AI Modules Showcase (For Academic Mini-Project Viva) */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="rounded-3xl bg-gradient-to-br from-slate-900 via-slate-950 to-indigo-950 text-white p-8 sm:p-12 relative overflow-hidden border border-slate-800 shadow-2xl">
          <div className="absolute top-0 right-0 w-96 h-96 bg-brand-500/10 rounded-full blur-3xl pointer-events-none" />

          <div className="max-w-3xl space-y-4 mb-10">
            <span className="px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider bg-brand-500/20 text-brand-400 border border-brand-500/30">
              AIML System Architecture
            </span>
            <h2 className="text-3xl sm:text-4xl font-black tracking-tight">
              Four Intelligent Pillars Powering BudgetBuddy
            </h2>
            <p className="text-sm sm:text-base text-slate-400">
              Unlike ordinary e-commerce websites, BudgetBuddy continuously executes algorithmic checks to preserve the shopper’s financial health.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            <div className="p-6 rounded-2xl bg-white/5 border border-white/10 space-y-3 backdrop-blur-xs">
              <div className="w-10 h-10 rounded-xl bg-brand-500/20 text-brand-400 flex items-center justify-center">
                <PieChart className="w-5 h-5" />
              </div>
              <h3 className="font-bold text-base">Monthly Budget Tracker</h3>
              <p className="text-xs text-slate-400 leading-relaxed">
                Tracks expenditures against a user-defined ceiling with warning triggers at 70% and critical alerts at 90%.
              </p>
            </div>

            <div className="p-6 rounded-2xl bg-white/5 border border-white/10 space-y-3 backdrop-blur-xs">
              <div className="w-10 h-10 rounded-xl bg-accent-500/20 text-accent-400 flex items-center justify-center">
                <TrendingDown className="w-5 h-5" />
              </div>
              <h3 className="font-bold text-base">Smart Savings Engine</h3>
              <p className="text-xs text-slate-400 leading-relaxed">
                Identifies high-rated cheaper counterparts for items in cart, enabling 1-click alternative swaps.
              </p>
            </div>

            <div className="p-6 rounded-2xl bg-white/5 border border-white/10 space-y-3 backdrop-blur-xs">
              <div className="w-10 h-10 rounded-xl bg-amber-500/20 text-amber-400 flex items-center justify-center">
                <Zap className="w-5 h-5" />
              </div>
              <h3 className="font-bold text-base">Cosine Recommendations</h3>
              <p className="text-xs text-slate-400 leading-relaxed">
                Computes high-dimensional vector similarity across product category, price ratio, and ratings.
              </p>
            </div>

            <div className="p-6 rounded-2xl bg-white/5 border border-white/10 space-y-3 backdrop-blur-xs">
              <div className="w-10 h-10 rounded-xl bg-rose-500/20 text-rose-400 flex items-center justify-center">
                <Bot className="w-5 h-5" />
              </div>
              <h3 className="font-bold text-base">Expense Forecaster</h3>
              <p className="text-xs text-slate-400 leading-relaxed">
                Uses linear regression on daily purchase pace to predict month-end burn rate and budget risk index.
              </p>
            </div>
          </div>
        </div>
      </section>

    </div>
  );
};

export default HomePage;
