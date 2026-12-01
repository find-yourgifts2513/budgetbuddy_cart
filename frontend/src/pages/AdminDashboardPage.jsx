import React, { useEffect, useState } from 'react';
import api from '../services/api.js';

export default function AdminDashboardPage() {
  const [stats, setStats] = useState(null);
  useEffect(() => { api.get('/admin/dashboard').then(res => setStats(res.data.stats)).catch(() => setStats({ totalUsers: 0, totalProducts: 20, totalOrders: 0, totalRevenue: 0 })); }, []);
  if (!stats) return <div className="p-10">Loading admin dashboard…</div>;
  return <div className="max-w-5xl mx-auto px-4 py-10"><h1 className="text-3xl font-bold">Admin Dashboard</h1><div className="mt-6 grid sm:grid-cols-4 gap-4">{Object.entries(stats).map(([key, value]) => <div key={key} className="p-5 bg-white dark:bg-slate-900 rounded-xl"><p className="capitalize">{key.replace(/([A-Z])/g, ' $1')}</p><p className="text-2xl font-bold">{typeof value === 'number' ? value.toLocaleString('en-IN') : value}</p></div>)}</div></div>;
}
