import React, { useEffect, useState } from 'react';

import CustomLineChart from '../../charts/CustomLineChart';

const ExpenseOverview = ({ transactions }) => {
  const [chartData, setChartData] = useState([]);

  const prepareExpenseBarChartData = (data = []) => {
    const dataArr = data?.map(item => ({
      date: new Date(item?.date).toLocaleDateString('en-US', {
        month: 'short',
        day: 'numeric',
      }),
      amount: item?.amount,
    }));

    return dataArr;
  };

  useEffect(() => {
    const result = prepareExpenseBarChartData(transactions);
    setChartData(result);

    return () => {};
  }, [transactions]);

  return (
    <div className="card">
      <CustomLineChart data={chartData} />
    </div>
  );
};

export default ExpenseOverview;
