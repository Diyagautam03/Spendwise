import React, { useState } from 'react';
import Input from '../auth/Input';
import EmojiPickerPopup from './EmojiPickerPopup';
import { IoMdClose } from 'react-icons/io';

const DialogBox = ({ onClose, title, onAddIncome, defaultvalues }) => {
  const [income, setIncome] = useState(
    defaultvalues || {
      incomeSource: '',
      amount: '',
      date: '',
      icon: '',
    }
  );

  const handleIncomeChange = e => {
    setIncome({
      ...income,
      [e.target.name]: e.target.value,
    });
  };

  return (
    <div className="fixed top-0 left-0 z-50 flex justify-center items-center w-full h-[calc(100%-1rem)] max-h-full overflow-y-auto overflow-x-hidden  bg-opacity-50 backdrop-blur-xs">
      <div className="relative p-4 w-full max-w-2xl max-h-full">
        {/* modal content */}
        <div className="relative bg-primary rounded-lg shadow-xl  ">
          {/* modal header */}

          <div className="flex items-center justify-between p-4 md:py-4 md:px-6 border-b rounded-t border-secondary/20 ">
            <h3 className="text-lg font-bold gradient-text">{title}</h3>

            <button
              onClick={onClose}
              className="text-secondary  bg-transparent hover:bg-secondary/10  rounded-lg text-lg w-8 h-8 inline-flex justify-center items-center  cursor-pointer"
            >
              <IoMdClose />
            </button>
          </div>
          {/* modal body */}
          <div className="p-6 md:p-5 space-y-6">
            <div>
              <EmojiPickerPopup
                icon={income.icon}
                name="icon"
                onSelect={handleIncomeChange}
              />

              <Input
                value={income.incomeSource}
                label="Income Source"
                placeholder="salary,rent,etc"
                name="incomeSource"
                onChange={handleIncomeChange}
                type="text"
              />
              <Input
                value={income.amount}
                name="amount"
                label="Amount"
                placeholder="₹"
                onChange={handleIncomeChange}
                type="number"
              />
              <Input
                value={income.date}
                name="date"
                label="Date"
                placeholder=""
                onChange={handleIncomeChange}
                type="date"
              />
              <div className="flex justify-end mt-6">
                <button
                  type="button"
                  className="text-sm font-medium btn-primary"
                  onClick={() => onAddIncome(income)}
                >
                  Add Income
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default DialogBox;
