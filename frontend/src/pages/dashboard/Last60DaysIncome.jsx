import React, { useEffect, useState } from 'react';
import CustomPiechart from '../../charts/CustomPiechart';
import CustomLineChart from '../../charts/CustomLineChart';

const Last60DaysIncome = ({ data, totalIncome }) => {
  const [chartData, setChartData] = useState([]);

  const prepareIncomePieChartData = () => {
    const dataArr = data?.map(item => ({
      name: item?.incomeSource,
      amount: item?.amount,
    }));
    setChartData(dataArr);
  };

  useEffect(() => {
    prepareIncomePieChartData(data);

    return () => {};
  }, [data]);

  return (
    <div className="card">
      <div className="flex items-center justify-between">
        <h5 className="text-lg gradient-text">Last 60 Days Income</h5>
      </div>
      <CustomLineChart data={chartData} />
    </div>
  );
};

export default Last60DaysIncome;
