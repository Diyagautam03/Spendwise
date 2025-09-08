import React, { useEffect, useState } from 'react';
import DashboardLayout from './DashboardLayout';
import IncomeOverview from '../income/IncomeOverview';
import { useUserAuth } from '../../hooks/useUserAuth';
import { API_PATHS } from '../../utils/api';
import axiosInstance from '../../utils/axios';
import TransactionInfoCard from './TransactionInfoCard';
import DialogBox from '../income/DialogBox';
import toast from 'react-hot-toast';

const Income = () => {
  useUserAuth();

  const [incomeData, setIncomeData] = useState([]);
  const [isLoading, setIsLoading] = useState(false);
  const [openDialog, setOpenDialog] = useState(false);

  const fetchIncomeData = async () => {
    if (isLoading) return;
    setIsLoading(true);
    try {
      const response = await axiosInstance.get(API_PATHS.INCOME.GET_INCOME);
      if (response.data) {
        setIncomeData(response.data);
      }
    } catch (error) {
      // setIsLoading(false);
      console.log('something went worng pls try again later', error);
    } finally {
      setIsLoading(false);
    }
  };

  const handleAddIncome = async income => {
    const { incomeSource, amount, date, icon } = income;

    if (!incomeSource.trim()) {
      toast.error('Source is required');
      return;
    }
    if (!amount || isNaN(amount) || Number(amount) <= 0) {
      toast.error('Amount should be a vlaid no. greater than 0');
      return;
    }
    if (!date) {
      toast.error('Date is required');
      return;
    }
    try {
      const response = await axiosInstance.post(API_PATHS.INCOME.ADD_INCOME, {
        incomeSource,
        amount,
        date,
        icon,
      });
      toast.success('Income added successfully');
      fetchIncomeData();
    } catch (error) {
      toast.error('Something went wrong. Please try again later');
    }
  };

  const handleDeleteIncome = async id => {
    try {
      console.log(id);

      await axiosInstance.delete(API_PATHS.INCOME.DELETE_INCOME(id));
      toast.success('Income deleted successfully');
      fetchIncomeData();
    } catch (error) {
      console.error(
        'error deleting income',
        error.response?.data?.message || error.message
      );
    }
  };

  useEffect(() => {
    fetchIncomeData();
    return () => {};
  }, []);

  useEffect(() => {
    console.log('Updated incomeData:', incomeData);
  }, [incomeData]);

  return (
    <DashboardLayout activeMenu="Income">
      <div className="my-5 mx-auto"></div>
      <IncomeOverview
        transactions={incomeData}
        openDialog={openDialog}
        setOpenDialog={setOpenDialog}
      />

      {(openDialog || openDialog?.mode) && (
        <DialogBox
          onClose={() => setOpenDialog(false)}
          title="Add Income"
          onAddIncome={income => handleAddIncome(income)}
          defaultValues={
            openDialog?.mode == 'edit'
              ? incomeData.find(item => item._id == openDialog.id)
              : {}
          }
        />
      )}

      <div className="card">
        <div className="mt-6 grid grid-cols-1 md:grid-cols-2 gap-4">
          {incomeData?.map(item => (
            <TransactionInfoCard
              key={item._id}
              title={item.type == 'expense' ? item.category : item.incomeSource}
              amount={item.amount}
              icon={item.icon}
              date={item.date}
              type={item.type}
              onDelete={() => handleDeleteIncome(item._id)}
              onEdit={() => setOpenDialog({ mode: 'edit', id: item._id })}
              hideEditBtn
              hideDeleteBtn
            />
          ))}
        </div>
      </div>
    </DashboardLayout>
  );
};

export default Income;
