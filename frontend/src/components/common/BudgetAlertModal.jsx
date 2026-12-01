import React from 'react';
import { AlertOctagon, Sparkles, ArrowRight, X, ArrowLeftRight } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { useCart } from '../../context/CartContext.jsx';

const BudgetAlertModal = ({ isOpen, onClose, onProceed }) => {
  const navigate = useNavigate();
  const { cartItems, budgetDeficit, totalAmount, swapAlternative } = useCart();

  if (!isOpen) return null;

  // Find any item in cart that has smart alternative
  const itemsWithAlternative = cartItems.filter(item => item.smartAlternative || item.alternativeFor?.length);

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/70 backdrop-blur-sm animate-fade-in">
      <div className="w-full max-w-lg p-6 rounded-3xl bg-white dark:bg-slate-900 border border-rose-200 dark:border-rose-900 shadow-2xl relative">
        <button
          onClick={onClose}
          className="absolute top-5 right-5 p-2 rounded-full text-slate-400 hover:text-slate-600 dark:hover:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800 transition"
        >
          <X className="w-5 h-5" />
        </button>

        <div className="flex items-center gap-3 mb-4">
          <div className="p-3 rounded-2xl bg-rose-100 dark:bg-rose-950/60 text-rose-600 dark:text-rose-400 border border-rose-300 dark:border-rose-800">
            <AlertOctagon className="w-7 h-7" />
          </div>
          <div>
            <h3 className="text-xl font-bold text-slate-900 dark:text-white">
              Budget Limit Exceeded
            </h3>
            <p className="text-xs text-rose-600 dark:text-rose-400 font-medium">
              This order exceeds your monthly spending limit by ₹{budgetDeficit.toLocaleString('en-IN')}
            </p>
          </div>
        </div>

        <div className="p-4 rounded-2xl bg-rose-50/80 dark:bg-rose-950/30 border border-rose-200 dark:border-rose-900/50 mb-5">
          <div className="flex justify-between items-center text-sm mb-1.5">
            <span className="text-slate-600 dark:text-slate-400">Current Cart Total:</span>
            <span className="font-bold text-slate-900 dark:text-white">₹{totalAmount.toLocaleString('en-IN')}</span>
          </div>
          <div className="flex justify-between items-center text-sm">
            <span className="text-slate-600 dark:text-slate-400">Budget Deficit:</span>
            <span className="font-extrabold text-rose-600 dark:text-rose-400">₹{budgetDeficit.toLocaleString('en-IN')}</span>
          </div>
        </div>

        {/* Smart Savings Suggestions */}
        <div className="mb-6">
          <div className="flex items-center gap-1.5 text-xs font-semibold text-brand-600 dark:text-brand-400 mb-2">
            <Sparkles className="w-4 h-4" />
            <span>AI Smart Alternatives to stay under budget:</span>
          </div>

          <div className="space-y-2.5 max-h-48 overflow-y-auto pr-1">
            <div className="p-3 rounded-xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200 dark:border-slate-700 flex items-center justify-between text-xs">
              <div className="flex-1 pr-3">
                <p className="font-semibold text-slate-800 dark:text-slate-200 truncate">
                  Switch to Silicon Power 256GB SSD
                </p>
                <p className="text-emerald-600 dark:text-emerald-400 font-medium mt-0.5">
                  Saves ₹1,800 vs 2TB Portable Drive
                </p>
              </div>
              <button
                onClick={() => {
                  onClose();
                  navigate('/cart');
                }}
                className="px-2.5 py-1.5 rounded-lg bg-brand-500 hover:bg-brand-600 text-white font-medium shrink-0 flex items-center gap-1 transition"
              >
                <ArrowLeftRight className="w-3 h-3" />
                <span>Swap</span>
              </button>
            </div>

            <div className="p-3 rounded-xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200 dark:border-slate-700 flex items-center justify-between text-xs">
              <div className="flex-1 pr-3">
                <p className="font-semibold text-slate-800 dark:text-slate-200 truncate">
                  Switch to White Gold Plated Princess Ring
                </p>
                <p className="text-emerald-600 dark:text-emerald-400 font-medium mt-0.5">
                  Saves ₹4,700 vs Solid Gold Ring
                </p>
              </div>
              <button
                onClick={() => {
                  onClose();
                  navigate('/cart');
                }}
                className="px-2.5 py-1.5 rounded-lg bg-brand-500 hover:bg-brand-600 text-white font-medium shrink-0 flex items-center gap-1 transition"
              >
                <ArrowLeftRight className="w-3 h-3" />
                <span>Swap</span>
              </button>
            </div>
          </div>
        </div>

        {/* Action Buttons */}
        <div className="flex flex-col sm:flex-row gap-3">
          <button
            onClick={() => {
              onClose();
              navigate('/cart');
            }}
            className="flex-1 py-2.5 px-4 rounded-xl bg-brand-600 hover:bg-brand-700 text-white text-sm font-semibold transition flex items-center justify-center gap-2 shadow-sm"
          >
            <span>Review Cart & Alternatives</span>
            <ArrowRight className="w-4 h-4" />
          </button>

          <button
            onClick={onProceed}
            className="py-2.5 px-4 rounded-xl bg-slate-200 hover:bg-slate-300 dark:bg-slate-800 dark:hover:bg-slate-700 text-slate-700 dark:text-slate-300 text-sm font-medium transition"
          >
            Proceed Anyway
          </button>
        </div>
      </div>
    </div>
  );
};

export default BudgetAlertModal;
