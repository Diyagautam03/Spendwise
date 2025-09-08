import React, { useEffect, useState } from 'react';
import DashboardLayout from './DashboardLayout';
import { useUserAuth } from '../../hooks/useUserAuth';
import { useNavigate } from 'react-router-dom';
import { API_PATHS } from '../../utils/api';
import axiosInstance from '../../utils/axios';
import { IoMdCard } from 'react-icons/io';
import InfoCard from './InfoCard';
import { LuHandCoins, LuWalletMinimal } from 'react-icons/lu';
import RecentTransaction from './RecentTransaction';
import FinanceOverview from './FinanceOverview';
import Last30DaysExpenses from './Last30DaysExpenses';
import Last60DaysIncome from './Last60DaysIncome';
import toast from 'react-hot-toast';

const Home = () => {
  const navigate = useNavigate();

  useUserAuth();

  const [dashoboardData, setDashboardData] = useState(null);
  const [isLoading, setIsLoading] = useState(false);

  async function handleDeleteTransaction(type, id) {
    try {
      await axiosInstance.delete(
        type == 'expense'
          ? API_PATHS.EXPENSE.DELETE_EXPENSE(id)
          : API_PATHS.INCOME.DELETE_INCOME(id)
      );
      toast.success(`${type} deleted successfully`);
      fetchDashBoardData();
    } catch (error) {
      console.error('error deleting transaction', error);
    }
  }

  const fetchDashBoardData = async () => {
    if (isLoading) return;
    setIsLoading(true);
    try {
      const response = await axiosInstance.get(
        API_PATHS.DASHBOARD.GET_DASHBOARD_DATA
      );
      // console.log(response.data);
      setDashboardData(response.data);

      // setIsLoading(false)
    } catch (error) {
      // setIsLoading(false);
      console.log('something went worng pls try again later', error);
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    fetchDashBoardData();
    return () => {};
  }, []);

  return (
    <DashboardLayout activeMenu="Dashboard">
      <div className="my-5 mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <InfoCard
            title="Total Balance"
            value={dashoboardData?.totalbalance}
            icon={<IoMdCard />}
            color="bg-emerald-300"
          />
          <InfoCard
            title="Total income"
            value={dashoboardData?.totalIncome}
            icon={<LuHandCoins />}
            color="bg-indigo-300"
          />
          <InfoCard
            title="Total expenses"
            value={dashoboardData?.totalExpenses}
            icon={<LuWalletMinimal />}
            color="bg-pink-200"
          />
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mt-8">
          <RecentTransaction
            title="Recent Transactions"
            transactions={dashoboardData?.recentTransactions}
            onSeeMore={() => navigate('/expense')}
            handleDeleteTransaction={handleDeleteTransaction}
          />

          <FinanceOverview
            totalbalance={dashoboardData?.totalbalance || 0}
            totalIncome={dashoboardData?.totalIncome || 0}
            totalExpenses={dashoboardData?.totalExpenses || 0}
          />

          <RecentTransaction
            title="Expense Transactions"
            transactions={dashoboardData?.last30DaysExpenses?.transactions}
            onSeeMore={() => navigate('/expense')}
            handleDeleteTransaction={handleDeleteTransaction}
          />

          <Last30DaysExpenses
            data={dashoboardData?.last30DaysExpenses?.transactions || []}
          />

          <RecentTransaction
            title="Income Transactions"
            transactions={dashoboardData?.last60DaysIncome?.transactions}
            onSeeMore={() => navigate('/income')}
            handleDeleteTransaction={handleDeleteTransaction}
          />

          <Last60DaysIncome
            data={dashoboardData?.last60DaysIncome?.transactions || []}
            totalIncome={dashoboardData?.totalIncome || 0}
          />
        </div>
      </div>
    </DashboardLayout>
  );
};

export default Home;
