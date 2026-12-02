import React, { useState, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import { Filter, SlidersHorizontal, ArrowUpDown, Sparkles, X, Check, Search } from 'lucide-react';
import api from '../services/api.js';
import ProductCard from '../components/common/ProductCard.jsx';
import { ProductCardSkeleton } from '../components/common/LoadingSkeleton.jsx';
import { useBudget } from '../context/BudgetContext.jsx';
import { initialMockProducts } from '../services/mockData.js';

const ProductsPage = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const { remainingBudget } = useBudget();

  const [products, setProducts] = useState(initialMockProducts);
  const [loading, setLoading] = useState(true);
  const [mobileFilterOpen, setMobileFilterOpen] = useState(false);

  // Filter States initialized from URL params
  const categoryParam = searchParams.get('category') || 'all';
  const searchParam = searchParams.get('search') || '';
  const bestValueParam = searchParams.get('bestValueOnly') === 'true';

  const [selectedCategory, setSelectedCategory] = useState(categoryParam);
  const [searchQuery, setSearchQuery] = useState(searchParam);
  const [minRating, setMinRating] = useState(0);
  const [maxPrice, setMaxPrice] = useState(50000);
  const [inBudgetOnly, setInBudgetOnly] = useState(false);
  const [bestValueOnly, setBestValueOnly] = useState(bestValueParam);
  const [sortBy, setSortBy] = useState('recommended');

  const categories = [
    { id: 'all', label: 'All Categories' },
    { id: "electronics", label: 'Electronics' },
    { id: "women's clothing", label: "Women's Clothing" },
    { id: "men's clothing", label: "Men's Clothing" },
    { id: "jewelery", label: 'Jewelery' }
  ];

  // Sync state if URL search query changes
  useEffect(() => {
    if (searchParam !== searchQuery) {
      setSearchQuery(searchParam);
    }
    if (categoryParam !== selectedCategory) {
      setSelectedCategory(categoryParam);
    }
  }, [searchParams]);

  const loadProducts = async () => {
    try {
      setLoading(true);
      const params = new URLSearchParams();
      if (selectedCategory && selectedCategory !== 'all') params.append('category', selectedCategory);
      if (searchQuery.trim()) params.append('search', searchQuery.trim());
      if (maxPrice < 50000) params.append('maxPrice', maxPrice);
      if (minRating > 0) params.append('minRating', minRating);
      if (bestValueOnly) params.append('bestValueOnly', 'true');
      if (inBudgetOnly) {
        params.append('inBudgetOnly', 'true');
        params.append('maxBudget', remainingBudget);
      }
      if (sortBy === 'price-low') params.append('sortBy', 'price-low');
      if (sortBy === 'price-high') params.append('sortBy', 'price-high');
      if (sortBy === 'rating') params.append('sortBy', 'rating');
      if (sortBy === 'savings') params.append('sortBy', 'savings');

      const res = await api.get(`/products?${params.toString()}`);
      if (res.data?.products) {
        setProducts(res.data.products);
      }
    } catch (err) {
      // Local filtering fallback
      let filtered = [...initialMockProducts];
      if (selectedCategory !== 'all') {
        filtered = filtered.filter(p => p.category.toLowerCase() === selectedCategory.toLowerCase());
      }
      if (searchQuery.trim()) {
        const q = searchQuery.toLowerCase().trim();
        filtered = filtered.filter(p =>
          [p.title, p.description, p.brand, ...(p.aiTags || [])]
            .filter(Boolean)
            .join(' ')
            .toLowerCase()
            .includes(q)
        );
      }
      if (inBudgetOnly) {
        filtered = filtered.filter(p => p.price <= remainingBudget);
      }
      if (bestValueOnly) {
        filtered = filtered.filter(p => p.isBestValue || p.savingsPercentage >= 40);
      }
      if (minRating > 0) {
        filtered = filtered.filter(p => (p.rating?.rate || 0) >= minRating);
      }
      if (maxPrice < 50000) {
        filtered = filtered.filter(p => p.price <= maxPrice);
      }
      if (sortBy === 'price-low') filtered.sort((a, b) => a.price - b.price);
      if (sortBy === 'price-high') filtered.sort((a, b) => b.price - a.price);
      if (sortBy === 'rating') filtered.sort((a, b) => (b.rating?.rate || 0) - (a.rating?.rate || 0));
      if (sortBy === 'savings') filtered.sort((a, b) => (b.savingsPercentage || 0) - (a.savingsPercentage || 0));

      setProducts(filtered);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadProducts();
  }, [selectedCategory, searchQuery, maxPrice, minRating, inBudgetOnly, bestValueOnly, sortBy, remainingBudget]);

  const clearAllFilters = () => {
    setSelectedCategory('all');
    setSearchQuery('');
    setMinRating(0);
    setMaxPrice(50000);
    setInBudgetOnly(false);
    setBestValueOnly(false);
    setSortBy('recommended');
    setSearchParams({});
  };

  const hasActiveFilters = selectedCategory !== 'all' || searchQuery || minRating > 0 || maxPrice < 50000 || inBudgetOnly || bestValueOnly;

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
      
      {/* Top Header & Search Bar */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-extrabold text-slate-900 dark:text-white tracking-tight">
            Product Catalog
          </h1>
          <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400 mt-1">
            Browse {products.length} products dynamically integrated from FakeStoreAPI with INR pricing.
          </p>
        </div>

        {/* Search & Sort Controls */}
        <div className="flex flex-wrap items-center gap-3">
          <div className="relative flex-1 sm:w-64">
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search items..."
              className="w-full pl-9 pr-3 py-2 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-xs sm:text-sm focus:outline-none focus:ring-2 focus:ring-brand-500 shadow-xs"
            />
            <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
            {searchQuery && (
              <button
                onClick={() => setSearchQuery('')}
                className="absolute right-2.5 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600"
              >
                <X className="w-3.5 h-3.5" />
              </button>
            )}
          </div>

          <div className="flex items-center gap-2">
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
              className="py-2 px-3 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-xs sm:text-sm text-slate-700 dark:text-slate-300 font-medium focus:outline-none focus:ring-2 focus:ring-brand-500 shadow-xs"
            >
              <option value="recommended">Sort: Recommended</option>
              <option value="price-low">Price: Low to High</option>
              <option value="price-high">Price: High to Low</option>
              <option value="rating">Highest Rated</option>
              <option value="savings">Maximum Savings %</option>
            </select>

            <button
              onClick={() => setMobileFilterOpen(!mobileFilterOpen)}
              className="md:hidden p-2 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-slate-700 dark:text-slate-300"
            >
              <SlidersHorizontal className="w-5 h-5" />
            </button>
          </div>
        </div>
      </div>

      {/* Main Grid: Sidebar Filters + Products */}
      <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-start">
        
        {/* Filter Sidebar (Desktop) */}
        <div className={`md:col-span-3 space-y-6 ${mobileFilterOpen ? 'block' : 'hidden md:block'} p-5 rounded-3xl glass-panel`}>
          <div className="flex items-center justify-between pb-3 border-b border-slate-100 dark:border-slate-800">
            <div className="flex items-center gap-2 font-bold text-sm text-slate-900 dark:text-white">
              <Filter className="w-4 h-4 text-brand-500" />
              <span>Filter Products</span>
            </div>
            {hasActiveFilters && (
              <button
                onClick={clearAllFilters}
                className="text-xs font-semibold text-rose-500 hover:underline"
              >
                Reset All
              </button>
            )}
          </div>

          {/* Budget Protector Switches */}
          <div className="space-y-3 pb-4 border-b border-slate-100 dark:border-slate-800">
            <h4 className="text-xs font-bold uppercase tracking-wider text-slate-400">
              AI Budget Controls
            </h4>

            {/* In-Budget Only Toggle */}
            <label className="flex items-center justify-between p-3 rounded-2xl bg-brand-50/60 dark:bg-brand-950/30 border border-brand-200 dark:border-brand-900/50 cursor-pointer group">
              <div>
                <p className="text-xs font-bold text-slate-900 dark:text-white group-hover:text-brand-600 transition">
                  In-Budget Only
                </p>
                <p className="text-[10px] text-slate-500 dark:text-slate-400">
                  ≤ ₹{remainingBudget.toLocaleString('en-IN')} balance
                </p>
              </div>
              <input
                type="checkbox"
                checked={inBudgetOnly}
                onChange={(e) => setInBudgetOnly(e.target.checked)}
                className="w-4 h-4 text-brand-600 rounded-md focus:ring-brand-500"
              />
            </label>

            {/* Best Value Toggle */}
            <label className="flex items-center justify-between p-3 rounded-2xl bg-emerald-50/60 dark:bg-emerald-950/30 border border-emerald-200 dark:border-emerald-900/50 cursor-pointer group">
              <div>
                <p className="text-xs font-bold text-slate-900 dark:text-white group-hover:text-emerald-600 transition flex items-center gap-1">
                  <Sparkles className="w-3.5 h-3.5 text-emerald-500" />
                  Best Value Picks
                </p>
                <p className="text-[10px] text-slate-500 dark:text-slate-400">
                  High rating / low cost ratio
                </p>
              </div>
              <input
                type="checkbox"
                checked={bestValueOnly}
                onChange={(e) => setBestValueOnly(e.target.checked)}
                className="w-4 h-4 text-emerald-600 rounded-md focus:ring-emerald-500"
              />
            </label>
          </div>

          {/* Categories Filter */}
          <div className="space-y-2 pb-4 border-b border-slate-100 dark:border-slate-800">
            <h4 className="text-xs font-bold uppercase tracking-wider text-slate-400 mb-2">
              Category
            </h4>
            <div className="space-y-1">
              {categories.map((cat) => (
                <button
                  key={cat.id}
                  onClick={() => setSelectedCategory(cat.id)}
                  className={`w-full text-left px-3 py-2 rounded-xl text-xs font-medium transition flex items-center justify-between ${
                    selectedCategory.toLowerCase() === cat.id.toLowerCase()
                      ? 'bg-brand-600 text-white font-bold shadow-xs'
                      : 'text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800'
                  }`}
                >
                  <span>{cat.label}</span>
                  {selectedCategory.toLowerCase() === cat.id.toLowerCase() && (
                    <Check className="w-3.5 h-3.5" />
                  )}
                </button>
              ))}
            </div>
          </div>

          {/* Price Range Slider */}
          <div className="space-y-2 pb-4 border-b border-slate-100 dark:border-slate-800">
            <div className="flex justify-between items-center text-xs">
              <span className="font-bold uppercase tracking-wider text-slate-400">Max Price:</span>
              <span className="font-extrabold text-slate-900 dark:text-white">
                ₹{maxPrice.toLocaleString('en-IN')}
              </span>
            </div>
            <input
              type="range"
              min="500"
              max="50000"
              step="500"
              value={maxPrice}
              onChange={(e) => setMaxPrice(Number(e.target.value))}
              className="w-full accent-brand-500 cursor-pointer"
            />
            <div className="flex justify-between text-[10px] text-slate-400">
              <span>₹500</span>
              <span>₹50,000</span>
            </div>
          </div>

          {/* Rating Filter */}
          <div className="space-y-2">
            <h4 className="text-xs font-bold uppercase tracking-wider text-slate-400 mb-2">
              Minimum Rating
            </h4>
            <div className="flex gap-1.5">
              {[0, 3, 4, 4.5].map((rate) => (
                <button
                  key={rate}
                  onClick={() => setMinRating(rate)}
                  className={`flex-1 py-1.5 px-2 rounded-xl text-xs font-semibold text-center transition ${
                    minRating === rate
                      ? 'bg-amber-500 text-white shadow-xs'
                      : 'bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 hover:bg-slate-200'
                  }`}
                >
                  {rate === 0 ? 'All' : `${rate}★+`}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Product Grid Area */}
        <div className="md:col-span-9">
          {loading ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {Array.from({ length: 6 }).map((_, idx) => (
                <ProductCardSkeleton key={idx} />
              ))}
            </div>
          ) : products.length > 0 ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {products.map((product) => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
          ) : (
            <div className="text-center py-16 px-4 rounded-3xl glass-panel space-y-4">
              <div className="w-16 h-16 rounded-3xl bg-slate-100 dark:bg-slate-800 flex items-center justify-center mx-auto text-slate-400">
                <Search className="w-8 h-8" />
              </div>
              <h3 className="text-lg font-bold text-slate-900 dark:text-white">
                No matching products found
              </h3>
              <p className="text-xs sm:text-sm text-slate-500 max-w-sm mx-auto">
                Try widening your price range, clearing specific filters, or disabling "In-Budget Only".
              </p>
              <button
                onClick={clearAllFilters}
                className="px-5 py-2.5 rounded-xl bg-brand-600 text-white text-xs font-bold hover:bg-brand-700 transition"
              >
                Clear All Filters
              </button>
            </div>
          )}
        </div>

      </div>

    </div>
  );
};

export default ProductsPage;
