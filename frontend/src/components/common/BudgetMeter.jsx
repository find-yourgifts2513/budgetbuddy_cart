import React from 'react';
import { AlertTriangle, AlertOctagon, CheckCircle2 } from 'lucide-react';

const BudgetMeter = ({
  spent = 8394,
  budget = 15000,
  compact = false,
  cartAddition = 0,
  showMarkers = true
}) => {
  const totalProjected = spent + cartAddition;
  const percentage = budget > 0 ? Math.min(Math.round((totalProjected / budget) * 100), 100) : 0;
  const remaining = Math.max(budget - totalProjected, 0);

  // Status color calculation
  let barColor = 'bg-brand-500';
  let badgeColor = 'bg-emerald-100 text-emerald-800 dark:bg-emerald-900/40 dark:text-emerald-300 border-emerald-300 dark:border-emerald-700';
  let statusText = 'Budget Healthy';
  let Icon = CheckCircle2;

  if (totalProjected > budget) {
    barColor = 'bg-rose-500';
    badgeColor = 'bg-rose-100 text-rose-800 dark:bg-rose-900/40 dark:text-rose-300 border-rose-300 dark:border-rose-700';
    statusText = 'Budget Exceeded';
    Icon = AlertOctagon;
  } else if (percentage >= 90) {
    barColor = 'bg-orange-500';
    badgeColor = 'bg-orange-100 text-orange-800 dark:bg-orange-900/40 dark:text-orange-300 border-orange-300 dark:border-orange-700';
    statusText = 'Critical (90%+ Spent)';
    Icon = AlertTriangle;
  } else if (percentage >= 70) {
    barColor = 'bg-amber-500';
    badgeColor = 'bg-amber-100 text-amber-800 dark:bg-amber-900/40 dark:text-amber-300 border-amber-300 dark:border-amber-700';
    statusText = 'Warning (70%+ Spent)';
    Icon = AlertTriangle;
  }

  if (compact) {
    return (
      <div className="flex items-center gap-2">
        <div className="w-24 bg-slate-200 dark:bg-slate-700 rounded-full h-2 overflow-hidden">
          <div
            className={`h-full ${barColor} transition-all duration-500`}
            style={{ width: `${percentage}%` }}
          />
        </div>
        <span className="text-xs font-semibold">{percentage}%</span>
      </div>
    );
  }

  return (
    <div className="p-4 rounded-2xl glass-panel">
      <div className="flex flex-wrap items-center justify-between gap-2 mb-2">
        <div>
          <span className="text-xs font-medium text-slate-500 dark:text-slate-400 uppercase tracking-wider">
            Monthly Shopping Budget
          </span>
          <div className="flex items-baseline gap-2 mt-0.5">
            <span className="text-2xl font-bold tracking-tight text-slate-900 dark:text-white">
              ₹{totalProjected.toLocaleString('en-IN')}
            </span>
            <span className="text-sm text-slate-500 dark:text-slate-400">
              / ₹{budget.toLocaleString('en-IN')}
            </span>
          </div>
        </div>

        <div className={`flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-medium border ${badgeColor}`}>
          <Icon className="w-3.5 h-3.5" />
          <span>{statusText}</span>
        </div>
      </div>

      {/* Progress Bar Container with 70% and 90% threshold indicators */}
      <div className="relative my-3">
        <div className="w-full bg-slate-200 dark:bg-slate-800 rounded-full h-3.5 overflow-hidden">
          <div
            className={`h-full ${barColor} transition-all duration-700 rounded-full`}
            style={{ width: `${percentage}%` }}
          />
        </div>

        {showMarkers && (
          <div className="absolute top-0 left-0 w-full h-full pointer-events-none flex justify-between">
            {/* 70% Marker */}
            <div
              className="absolute top-0 bottom-0 border-l-2 border-dashed border-amber-500/80"
              style={{ left: '70%' }}
              title="70% Budget Warning Threshold"
            />
            {/* 90% Marker */}
            <div
              className="absolute top-0 bottom-0 border-l-2 border-dashed border-rose-500/80"
              style={{ left: '90%' }}
              title="90% Critical Alert Threshold"
            />
          </div>
        )}
      </div>

      {showMarkers && (
        <div className="flex justify-between text-[10px] text-slate-400 dark:text-slate-500 font-medium px-1">
          <span>0%</span>
          <span className="text-amber-500 font-semibold">70% Warning</span>
          <span className="text-rose-500 font-semibold">90% Alert</span>
          <span>100%</span>
        </div>
      )}

      <div className="flex items-center justify-between text-xs mt-3 pt-3 border-t border-slate-100 dark:border-slate-800/80">
        <span className="text-slate-500 dark:text-slate-400">
          Remaining Available:
        </span>
        <span className={`font-bold text-sm ${remaining > 0 ? 'text-brand-600 dark:text-brand-400' : 'text-rose-600 dark:text-rose-400'}`}>
          ₹{remaining.toLocaleString('en-IN')}
        </span>
      </div>
    </div>
  );
};

export default BudgetMeter;
