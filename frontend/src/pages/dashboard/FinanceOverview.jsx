import React from 'react';
import CustomPiechart from '../../charts/CustomPiechart';

const colors = [
  'var(--color-emerald-200)',
  'var(--color-pink-100)',
  'var(--color-indigo-300)',
];

const FinanceOverview = ({ totalbalance, totalIncome, totalExpenses }) => {
  const balanceData = [
    { name: 'Total Balance', amount: totalbalance },
    { name: 'Total Income', amount: totalIncome },
    { name: 'Total Expense', amount: totalExpenses },
  ];
  return (
    <div className="card">
      <div className="flex items-center justify-between">
        <h5 className="text-lg gradient-text">Finance Overview</h5>
      </div>
      <div className="flex items-center justify-center h-full">
        <CustomPiechart
          data={balanceData}
          colors={colors}
          label="TotalBalance"
          totalAmount={`₹${totalbalance}`}
          showTextAnchor
        />
      </div>
    </div>
  );
};

export default FinanceOverview;
