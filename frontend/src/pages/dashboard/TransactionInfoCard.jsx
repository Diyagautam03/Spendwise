import React from 'react';
import {
  LuUtensils,
  LuTrendingUp,
  LuTrendingDown,
  LuTrash2,
} from 'react-icons/lu';
import { MdEditNote } from 'react-icons/md';

const TransactionInfoCard = ({
  title,
  amount,
  icon,
  date,
  type,
  hideDeleteBtn,
  hideEditBtn,
  onEdit,
  onDelete,
}) => {
  const getAmountStyles = () => {
    if (type == 'expense') {
      return 'bg-red-400/10 text-red-400';
    } else if (type == 'income') {
      return 'bg-green-400/10 text-green-400';
    }
  };

  return (
    <div className="group relative flex items-center gap-4 mt-2 p-3 rounded-lg hover:bg-secondary/10 ">
      <div className="w-12 h-12 flex items-center justify-center text-xl text-secondary bg-secondary/20 rounded-full drop-shadow-xl">
        {icon ? (
          <img src={icon} alt={title} className="w-6 h-6" />
        ) : (
          <LuUtensils />
        )}
      </div>
      <div className="flex-1 flex items-center justify-between">
        <div>
          <p className="text-sm font-medium capitalize">{title}</p>
          <p className="text-xs text-secondary/60 mt-1">
            {new Date(String(date)).toLocaleDateString('en-IN', {
              day: 'numeric',
              weekday: 'short',
              month: '2-digit',
              year: 'numeric',
            })}
          </p>
        </div>
        <div className="flex items-center gap-2">
          {hideDeleteBtn && (
            <button
              className=" text-gray-400 hover:text-red-500 opacity-0 group-hover:opacity-100 transition-opacity cursor-pointer"
              onClick={onDelete}
            >
              <LuTrash2 size={18} />
            </button>
          )}
          {hideEditBtn && (
            <button
              className=" text-gray-400 hover:text-green-500 opacity-0 group-hover:opacity-100 transition-opacity cursor-pointer"
              onClick={onEdit}
            >
              <MdEditNote size={30} />
            </button>
          )}
          <div
            className={`flex items-center gap-2 px-3 py-1.5 rounded-md ${getAmountStyles()}`}
          >
            <h6 className="text-xs font-medium">
              {type == 'income' ? '+' : '-'}₹{amount}
            </h6>
            {type == 'income' ? <LuTrendingUp /> : <LuTrendingDown />}
          </div>
        </div>
      </div>
    </div>
  );
};

export default TransactionInfoCard;
