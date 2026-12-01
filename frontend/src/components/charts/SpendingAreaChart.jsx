import React from 'react';
import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Legend
} from 'recharts';

const SpendingAreaChart = ({ data }) => {
  const chartData = data || [
    { month: 'Jun', budget: 12000, spent: 9800, savings: 2400 },
    { month: 'Jul', budget: 12000, spent: 11400, savings: 3100 },
    { month: 'Aug', budget: 15000, spent: 13200, savings: 4200 },
    { month: 'Sep', budget: 15000, spent: 14800, savings: 3900 },
    { month: 'Oct', budget: 15000, spent: 10200, savings: 5100 },
    { month: 'Nov', budget: 15000, spent: 8394, savings: 4700 }
  ];

  return (
    <div className="w-full h-72 sm:h-80">
      <ResponsiveContainer width="100%" height="100%">
        <AreaChart data={chartData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
          <defs>
            <linearGradient id="colorSpent" x1="0" y1="0" x2="0" y2="1">
              <stop offset="5%" stopColor="#10b981" stopOpacity={0.4} />
              <stop offset="95%" stopColor="#10b981" stopOpacity={0.0} />
            </linearGradient>
            <linearGradient id="colorBudget" x1="0" y1="0" x2="0" y2="1">
              <stop offset="5%" stopColor="#6366f1" stopOpacity={0.2} />
              <stop offset="95%" stopColor="#6366f1" stopOpacity={0.0} />
            </linearGradient>
          </defs>
          <CartesianGrid strokeDasharray="3 3" opacity={0.15} />
          <XAxis dataKey="month" stroke="#94a3b8" fontSize={12} />
          <YAxis stroke="#94a3b8" fontSize={12} tickFormatter={(val) => `₹${val / 1000}k`} />
          <Tooltip
            formatter={(value) => [`₹${value.toLocaleString('en-IN')}`, '']}
            contentStyle={{
              backgroundColor: '#0f172a',
              borderRadius: '16px',
              border: '1px solid #334155',
              color: '#f8fafc',
              fontSize: '12px'
            }}
          />
          <Legend wrapperStyle={{ fontSize: '12px', paddingTop: '10px' }} />
          <Area
            type="monotone"
            dataKey="budget"
            name="Monthly Budget Limit"
            stroke="#6366f1"
            strokeWidth={2}
            strokeDasharray="4 4"
            fillOpacity={1}
            fill="url(#colorBudget)"
          />
          <Area
            type="monotone"
            dataKey="spent"
            name="Actual Spend"
            stroke="#10b981"
            strokeWidth={3}
            fillOpacity={1}
            fill="url(#colorSpent)"
          />
        </AreaChart>
      </ResponsiveContainer>
    </div>
  );
};

export default SpendingAreaChart;
