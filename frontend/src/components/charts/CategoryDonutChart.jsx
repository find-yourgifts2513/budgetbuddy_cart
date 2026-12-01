import React from 'react';
import {
  PieChart,
  Pie,
  Cell,
  Tooltip,
  ResponsiveContainer,
  Legend
} from 'recharts';

const CategoryDonutChart = ({ data }) => {
  const chartData = data || [
    { name: "Electronics", value: 3464, color: '#6366F1' },
    { name: "Women's Clothing", value: 3042, color: '#EC4899' },
    { name: "Men's Clothing", value: 1888, color: '#10B981' },
    { name: "Jewelery", value: 499, color: '#F59E0B' }
  ];

  return (
    <div className="w-full h-72 sm:h-80">
      <ResponsiveContainer width="100%" height="100%">
        <PieChart>
          <Pie
            data={chartData}
            cx="50%"
            cy="50%"
            innerRadius={65}
            outerRadius={95}
            paddingAngle={4}
            dataKey="value"
          >
            {chartData.map((entry, index) => (
              <Cell key={`cell-${index}`} fill={entry.color || '#10b981'} stroke="transparent" />
            ))}
          </Pie>
          <Tooltip
            formatter={(value) => [`₹${value.toLocaleString('en-IN')}`, 'Amount']}
            contentStyle={{
              backgroundColor: '#0f172a',
              borderRadius: '16px',
              border: '1px solid #334155',
              color: '#f8fafc',
              fontSize: '12px'
            }}
          />
          <Legend
            layout="horizontal"
            verticalAlign="bottom"
            align="center"
            wrapperStyle={{ fontSize: '11px', paddingTop: '10px' }}
          />
        </PieChart>
      </ResponsiveContainer>
    </div>
  );
};

export default CategoryDonutChart;
