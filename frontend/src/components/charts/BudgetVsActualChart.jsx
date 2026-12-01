import React from 'react';
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Cell
} from 'recharts';

const BudgetVsActualChart = ({ data }) => {
  const chartData = data || [
    { metric: 'Budget Limit', amount: 15000, color: '#3B82F6' },
    { metric: 'Actual Spent', amount: 8394, color: '#10B981' },
    { metric: 'Savings Generated', amount: 4700, color: '#8B5CF6' }
  ];

  return (
    <div className="w-full h-72 sm:h-80">
      <ResponsiveContainer width="100%" height="100%">
        <BarChart data={chartData} margin={{ top: 20, right: 10, left: -10, bottom: 0 }}>
          <CartesianGrid strokeDasharray="3 3" opacity={0.15} />
          <XAxis dataKey="metric" stroke="#94a3b8" fontSize={11} />
          <YAxis stroke="#94a3b8" fontSize={11} tickFormatter={(val) => `₹${val / 1000}k`} />
          <Tooltip
            formatter={(value) => [`₹${value.toLocaleString('en-IN')}`, 'Value']}
            contentStyle={{
              backgroundColor: '#0f172a',
              borderRadius: '16px',
              border: '1px solid #334155',
              color: '#f8fafc',
              fontSize: '12px'
            }}
          />
          <Bar dataKey="amount" radius={[12, 12, 0, 0]}>
            {chartData.map((entry, index) => (
              <Cell key={`bar-${index}`} fill={entry.color || entry.fill || '#10b981'} />
            ))}
          </Bar>
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
};

export default BudgetVsActualChart;
