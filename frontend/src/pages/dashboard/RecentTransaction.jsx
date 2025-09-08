import React from 'react';
import { LuArrowRight } from 'react-icons/lu';
import TransactionInfoCard from './TransactionInfoCard';

function RecentTransaction({
  title,
  transactions,
  onSeeMore,
  handleDeleteTransaction,
}) {
  return (
    <div className="card">
      <div className="flex items-start justify-between relative">
        <h5 className="text-lg gradient-text">{title}</h5>
        <button onClick={onSeeMore} className="card-btn">
          See More <LuArrowRight className="text-base" />
        </button>
      </div>
      <div className="mt-6">
        {transactions?.slice(0, 5)?.map(item => (
          <TransactionInfoCard
            key={item._id}
            title={item.type == 'expense' ? item.category : item.incomeSource}
            amount={item.amount}
            icon={item.icon}
            date={item.date}
            type={item.type}
            hideDeleteBtn
            onDelete={() => handleDeleteTransaction(item.type, item._id)}
          />
        ))}
      </div>
    </div>
  );
}

export default RecentTransaction;
