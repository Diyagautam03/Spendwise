import React from 'react';
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Cell,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from 'recharts';

const CustomBarChart = ({ data }) => {
  const getBarColor = index => {
    return index % 2 === 0
      ? 'var(--color-indigo-300)'
      : 'var(--color-emerald-200)';
  };

  const CustomTooltip = ({ active, payload }) => {
    if (active && payload && payload.length) {
      return (
        <div className="bg-primary p-2 rounded-lg shadow-lg border border-secondary/10">
          <p className="text-xs font-semibold text-secondary mb-1">
            {payload[0].payload.category}
          </p>
          <p className="text-sm text-secondary/60">
            Amount:{' '}
            <span className="text-sm font-medium text-secondary">
              ${payload[0].payload.amount}
            </span>
          </p>
        </div>
      );
    }

    return null;
  };

  return (
    <div className="bg-primary mt-6">
      <ResponsiveContainer width="100%" height={300}>
        <BarChart data={data}>
          <CartesianGrid strokeDasharray="3 3" />
          <XAxis
            dataKey="date"
            tick={{
              fontSize: 12,
              fill: 'color-mix(in srgb, var(--color-secondary) 50%, transparent)',
            }}
            stroke="none"
          />
          <YAxis
            tick={{
              fontSize: 12,
              fill: 'color-mix(in srgb, var(--color-secondary) 50%, transparent)',
            }}
            stroke="none"
          />
          <Tooltip
            content={<CustomTooltip />}
            cursor={{
              fill: 'color-mix(in srgb, var(--color-secondary) 10%, transparent)',
            }}
          />

          <Bar dataKey="amount" fill="#ff8042" radius={[10, 10, 0, 0]}>
            {data.map((entry, index) => (
              <Cell key={index} fill={getBarColor(index)} />
            ))}
          </Bar>
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
};

export default CustomBarChart;
