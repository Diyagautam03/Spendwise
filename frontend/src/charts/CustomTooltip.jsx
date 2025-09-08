import React from 'react';

const CustomTooltip = ({ active, payload }) => {
  if (active && payload && payload.length) {
    return (
      <div className="bg-primary shadow-md rounded-lg p-2 border border-secondary/10">
        <p className="text-xs font-semibold mb-1 capitalize">
          {payload[0].name}
        </p>
        <p className="text-sm text-secondary/60 ">
          Amount:{' '}
          <span className="text text-secondary font-medium">
            ₹{payload[0].value}
          </span>
        </p>
      </div>
    );
  }
  return null;
};

export default CustomTooltip;
