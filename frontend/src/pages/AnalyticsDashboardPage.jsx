import React, { useEffect, useState } from 'react';
import api from '../services/api.js';

export default function AnalyticsDashboardPage() {
  const [analytics, setAnalytics] = useState(null);
  useEffect(() => { api.get('/budget/analytics').then(res => setAnalytics(res.data.analytics)).catch(() => {}); }, []);
  if (!analytics) return <div className="max-w-5xl mx-auto px-4 py-10">Loading analytics…</div>;
  return <div className="max-w-5xl mx-auto px-4 py-10"><h1 className="text-3xl font-bold">Analytics Dashboard</h1><div className="mt-6 grid sm:grid-cols-2 gap-4"><div className="p-5 bg-white dark:bg-slate-900 rounded-xl"><p>Year-to-date spend</p><p className="text-2xl font-bold">₹{analytics.keyMetrics.totalSpentYearToDate.toLocaleString('en-IN')}</p></div><div className="p-5 bg-white dark:bg-slate-900 rounded-xl"><p>Year-to-date savings</p><p className="text-2xl font-bold">₹{analytics.keyMetrics.totalSavingsYearToDate.toLocaleString('en-IN')}</p></div></div></div>;
}
