import React from 'react';
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from 'recharts';
import CustomTooltip from './CustomTooltip';

const CustomLineChart = ({ data }) => {
  return (
    <div className="bg-primary mt-6">
      <ResponsiveContainer width="100%" height={300}>
        <LineChart data={data}>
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
          <Tooltip content={<CustomTooltip />} />
          <Line
            dataKey="amount"
            type="monotone"
            strokeWidth={2}
            dot={false}
            stroke="var(--color-indigo-300)"
          ></Line>
        </LineChart>
      </ResponsiveContainer>
    </div>
  );
};

export default CustomLineChart;
