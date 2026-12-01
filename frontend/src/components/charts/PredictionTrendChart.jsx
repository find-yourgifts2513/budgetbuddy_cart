import React from 'react';
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Legend,
  ReferenceLine
} from 'recharts';

const PredictionTrendChart = ({ data, budget = 15000 }) => {
  // Generate default 30-day projection points if not passed
  const chartData = data || Array.from({ length: 30 }, (_, i) => {
    const day = i + 1;
    const currentSpent = 8394;
    const daysPassed = 18;
    const dailyRate = 466;

    return {
      day: `D${day}`,
      actual: day <= daysPassed ? Math.round((currentSpent / daysPassed) * day) : null,
      forecast: day <= daysPassed ? Math.round((currentSpent / daysPassed) * day) : Math.round(currentSpent + dailyRate * (day - daysPassed)),
      budgetLimit: budget
    };
  });

  return (
    <div className="w-full h-72 sm:h-80">
      <ResponsiveContainer width="100%" height="100%">
        <LineChart data={chartData} margin={{ top: 15, right: 15, left: -15, bottom: 0 }}>
          <CartesianGrid strokeDasharray="3 3" opacity={0.15} />
          <XAxis dataKey="day" stroke="#94a3b8" fontSize={10} interval={3} />
          <YAxis stroke="#94a3b8" fontSize={11} tickFormatter={(val) => `₹${val / 1000}k`} />
          <Tooltip
            formatter={(value, name) => value ? [`₹${value.toLocaleString('en-IN')}`, name] : ['-', name]}
            contentStyle={{
              backgroundColor: '#0f172a',
              borderRadius: '16px',
              border: '1px solid #334155',
              color: '#f8fafc',
              fontSize: '12px'
            }}
          />
          <Legend wrapperStyle={{ fontSize: '11px', paddingTop: '10px' }} />
          <ReferenceLine y={budget} label={{ value: 'Budget Limit', fill: '#f43f5e', fontSize: 10 }} stroke="#f43f5e" strokeDasharray="3 3" />
          <Line
            type="monotone"
            dataKey="actual"
            name="Actual Cumulative Spend"
            stroke="#10b981"
            strokeWidth={3}
            dot={false}
            activeDot={{ r: 6 }}
          />
          <Line
            type="monotone"
            dataKey="forecast"
            name="Linear Regression Forecast (Day 19-30)"
            stroke="#8b5cf6"
            strokeWidth={2}
            strokeDasharray="5 5"
            dot={false}
          />
        </LineChart>
      </ResponsiveContainer>
    </div>
  );
};

export default PredictionTrendChart;
