import React from 'react';
import { ShoppingCart, ShieldCheck, Cpu, Heart, Sparkles } from 'lucide-react';
import { Link } from 'react-router-dom';

const Footer = () => {
  return (
    <footer className="mt-20 border-t border-slate-200 dark:border-slate-800 bg-white/50 dark:bg-slate-900/50 backdrop-blur-md">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          
          {/* Brand & Project Info */}
          <div className="md:col-span-2">
            <div className="flex items-center gap-2.5 mb-3">
              <div className="w-8 h-8 rounded-xl bg-gradient-to-tr from-brand-600 to-teal-400 flex items-center justify-center text-white">
                <ShoppingCart className="w-4 h-4" />
              </div>
              <span className="font-extrabold text-lg tracking-tight text-slate-900 dark:text-white">
                BudgetBuddy Cart
              </span>
            </div>
            <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400 max-w-sm leading-relaxed mb-4">
              An AI-Powered Smart Shopping Cart and Budget Management System designed for BE AIML.
              Engineered with Cosine Similarity recommendations, Linear Regression expense forecasting, and automated budget risk prevention.
            </p>
            <div className="flex items-center gap-3 text-xs text-brand-600 dark:text-brand-400 font-medium">
              <span className="flex items-center gap-1">
                <Cpu className="w-4 h-4" /> AIML Powered
              </span>
              <span>•</span>
              <span className="flex items-center gap-1">
                <ShieldCheck className="w-4 h-4" /> JWT Secure
              </span>
              <span>•</span>
              <span className="flex items-center gap-1">
                <Sparkles className="w-4 h-4 text-amber-500" /> Smart Savings Engine
              </span>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-xs font-bold uppercase tracking-wider text-slate-900 dark:text-white mb-3">
              Platform Features
            </h4>
            <ul className="space-y-2 text-xs text-slate-500 dark:text-slate-400">
              <li><Link to="/products" className="hover:text-brand-600 dark:hover:text-brand-400 transition">FakeStore Product Catalog</Link></li>
              <li><Link to="/budget" className="hover:text-brand-600 dark:hover:text-brand-400 transition">Monthly Budget Tracker</Link></li>
              <li><Link to="/analytics" className="hover:text-brand-600 dark:hover:text-brand-400 transition">Expense & AI Analytics</Link></li>
              <li><Link to="/cart" className="hover:text-brand-600 dark:hover:text-brand-400 transition">Smart Alternative Cart</Link></li>
              <li><Link to="/admin" className="hover:text-brand-600 dark:hover:text-brand-400 transition">Admin Management Dashboard</Link></li>
            </ul>
          </div>

          {/* Mini Project Academic Details */}
          <div>
            <h4 className="text-xs font-bold uppercase tracking-wider text-slate-900 dark:text-white mb-3">
              Mini Project Details
            </h4>
            <div className="p-3 rounded-2xl bg-slate-100 dark:bg-slate-800/60 border border-slate-200 dark:border-slate-700/60 text-xs space-y-1.5 text-slate-600 dark:text-slate-300">
              <p><span className="font-semibold">Course:</span> BE - AIML</p>
              <p><span className="font-semibold">Subject:</span> Mini Project Viva</p>
              <p><span className="font-semibold">Architecture:</span> MERN + AI Engine</p>
              <p><span className="font-semibold">API Source:</span> FakeStoreAPI</p>
            </div>
          </div>
        </div>

        <div className="mt-10 pt-6 border-t border-slate-200 dark:border-slate-800 flex flex-col sm:flex-row items-center justify-between text-xs text-slate-400 gap-3">
          <p>© 2026 BudgetBuddy Cart. Production-Ready Academic Project.</p>
          <p className="flex items-center gap-1">
            Built with <Heart className="w-3.5 h-3.5 text-rose-500 fill-current" /> for Smart Shopping & Financial Discipline
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
