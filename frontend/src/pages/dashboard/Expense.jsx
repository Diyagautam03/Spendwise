import React, { useEffect, useState } from 'react';
import DashboardLayout from './DashboardLayout';
import TransactionInfoCard from './TransactionInfoCard';
import ExpenseDialogueBox from '../expense/ExpenseDialogueBox';
import toast from 'react-hot-toast';
import axiosInstance from '../../utils/axios';
import { API_PATHS } from '../../utils/api';
import { useUserAuth } from '../../hooks/useUserAuth';
import { LuPlus } from 'react-icons/lu';
import ExpenseOverview from '../expense/ExpenseOverview';

const Expense = () => {
  useUserAuth();

  const [expenseData, setExpenseData] = useState([]);
  const [isLoading, setIsLoading] = useState(false);
  const [openDialog, setOpenDialog] = useState(false);

  const fetchExpenseData = async () => {
    if (isLoading) return;
    setIsLoading(true);
    try {
      const response = await axiosInstance.get(API_PATHS.EXPENSE.GET_EXPENSE);
      if (response.data) {
        console.log('response');
        setExpenseData(response.data);
      }
    } catch (error) {
      // setIsLoading(false);
      console.log('something went worng pls try again later', error);
    } finally {
      setIsLoading(false);
    }
  };

  const handleAddExpense = async expense => {
    const { category, amount, date, icon } = expense;

    if (!category.trim()) {
      toast.error('Category is required');
      return;
    }
    if (!amount || isNaN(amount) || Number(amount) <= 0) {
      toast.error('Amount should be a valid no. greater than 0');
      return;
    }
    if (!date) {
      toast.error('Date is required');
      return;
    }
    try {
      const response = await axiosInstance.post(API_PATHS.EXPENSE.ADD_EXPENSE, {
        category,
        amount,
        date,
        icon,
      });
      toast.success('Expense added successfully');
      fetchExpenseData();
    } catch (error) {
      toast.error('Something went wrong. Please try again later');
    }
  };

  const handleDeleteExpense = async id => {
    try {
      console.log(id);

      await axiosInstance.delete(API_PATHS.EXPENSE.DELETE_EXPENSE(id));
      toast.success('expense deleted successfully');
      fetchExpenseData();
    } catch (error) {
      console.error(
        'error deleting expense',
        error.response?.data?.message || error.message
      );
    }
  };
  const handleEditExpense = async id => {
    console.log('edit expense', id);
    setOpenDialog({ mode: 'edit', id });
  };

  useEffect(() => {
    fetchExpenseData();
    return () => {};
  }, []);

  useEffect(() => {
    console.log('Updated expenseData:', expenseData);
  }, [expenseData]);

  return (
    <DashboardLayout activeMenu="Expense">
      <div className="my-5 mx-auto"></div>

      <div className="card">
        <div className="flex items-center justify-between">
          <h5 className="text-lg gradient-text">Expense transactions</h5>
          <button onClick={() => setOpenDialog(true)} className="card-btn">
            Add Expense <LuPlus className="text-base" />
          </button>
        </div>
        {(openDialog || openDialog?.mode) && (
          <ExpenseDialogueBox
            onClose={() => setOpenDialog(false)}
            title="Add Expense"
            defaultData={
              openDialog?.mode == 'edit'
                ? expenseData.find(item => item._id == openDialog.id)
                : {}
            }
            onAddExpense={expense => handleAddExpense(expense)}
          />
        )}

        <div className="mt-6">
          {expenseData?.map(item => (
            <TransactionInfoCard
              key={item._id}
              title={item.type == 'expense' ? item.category : item.incomeSource}
              amount={item.amount}
              icon={item.icon}
              date={item.date}
              type={item.type}
              onDelete={() => handleDeleteExpense(item._id)}
              hideDeleteBtn
              hideEditBtn
              onEdit={() => handleEditExpense(item._id)}
            />
          ))}
        </div>
      </div>
      <ExpenseOverview transactions={expenseData} />
    </DashboardLayout>
  );
};

export default Expense;
