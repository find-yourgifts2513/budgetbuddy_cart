import React from 'react';
import { Link } from 'react-router-dom';

export default function OrderConfirmationPage() {
  return <div className="max-w-xl mx-auto px-4 py-20 text-center"><div className="text-6xl">✓</div><h1 className="mt-4 text-3xl font-bold">Order confirmed</h1><p className="mt-3 text-slate-500">Thank you for shopping with BudgetBuddy Cart.</p><Link to="/orders" className="inline-block mt-6 px-6 py-3 rounded-xl bg-brand-600 text-white font-bold">View Orders</Link></div>;
}
