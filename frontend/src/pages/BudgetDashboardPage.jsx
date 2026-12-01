import React, { useState } from 'react';
import { useBudget } from '../context/BudgetContext.jsx';

export default function BudgetDashboardPage() {
  const { monthlyBudget, currentSpent, remainingBudget, utilizationPercentage, savingsGenerated, setBudgetLimit, alerts } = useBudget();
  const [limit, setLimit] = useState(monthlyBudget);
  const save = async () => await setBudgetLimit(limit);
  return <div className="max-w-5xl mx-auto px-4 py-10"><h1 className="text-3xl font-bold">Budget Dashboard</h1><div className="mt-6 grid sm:grid-cols-3 gap-4"><div className="p-5 bg-white dark:bg-slate-900 rounded-xl"><p>Monthly budget</p><p className="text-2xl font-bold">₹{monthlyBudget.toLocaleString('en-IN')}</p></div><div className="p-5 bg-white dark:bg-slate-900 rounded-xl"><p>Spent</p><p className="text-2xl font-bold">₹{currentSpent.toLocaleString('en-IN')}</p></div><div className="p-5 bg-white dark:bg-slate-900 rounded-xl"><p>Remaining</p><p className="text-2xl font-bold">₹{remainingBudget.toLocaleString('en-IN')}</p></div></div><div className="mt-6 p-5 bg-white dark:bg-slate-900 rounded-xl"><p>Budget utilization: {utilizationPercentage}%</p><p className="mt-2">Savings: ₹{savingsGenerated.toLocaleString('en-IN')}</p><div className="mt-4 flex gap-3"><input type="number" value={limit} onChange={e => setLimit(Number(e.target.value))} className="border rounded p-2"/><button onClick={save} className="px-4 py-2 rounded bg-brand-600 text-white">Update Limit</button></div></div><div className="mt-6">{alerts.map(alert => <p key={alert.id} className="p-3 mt-2 rounded bg-amber-50 dark:bg-slate-900">{alert.message}</p>)}</div></div>;
}
