import React from 'react';

export const ProductCardSkeleton = () => {
  return (
    <div className="rounded-3xl glass-panel p-4 animate-pulse flex flex-col justify-between h-96">
      <div className="w-full h-48 bg-slate-200 dark:bg-slate-800 rounded-2xl mb-4" />
      <div className="space-y-2">
        <div className="w-1/3 h-3 bg-slate-200 dark:bg-slate-800 rounded-full" />
        <div className="w-full h-4 bg-slate-200 dark:bg-slate-800 rounded-full" />
        <div className="w-2/3 h-4 bg-slate-200 dark:bg-slate-800 rounded-full" />
      </div>
      <div className="pt-4 flex items-center justify-between border-t border-slate-100 dark:border-slate-800">
        <div className="w-1/3 h-6 bg-slate-200 dark:bg-slate-800 rounded-lg" />
        <div className="w-10 h-10 bg-slate-200 dark:bg-slate-800 rounded-xl" />
      </div>
    </div>
  );
};

export const DashboardCardSkeleton = () => {
  return (
    <div className="p-6 rounded-3xl glass-panel animate-pulse space-y-3">
      <div className="w-24 h-4 bg-slate-200 dark:bg-slate-800 rounded-full" />
      <div className="w-40 h-8 bg-slate-200 dark:bg-slate-800 rounded-lg" />
      <div className="w-32 h-3 bg-slate-200 dark:bg-slate-800 rounded-full" />
    </div>
  );
};
