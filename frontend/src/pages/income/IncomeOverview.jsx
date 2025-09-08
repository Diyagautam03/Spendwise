import React, { useEffect, useState } from 'react';
import { LuPlus } from 'react-icons/lu';
import CustomBarChart from '../../charts/CustomBarChart';

const IncomeOverview = ({ transactions, openDialog, setOpenDialog }) => {
  const [chartData, setChartData] = useState([]);
  // const [openDialog, setOpenDialog] = useState(false);

  const prepareIncomeBarChartData = (data = []) => {
    const dataArr = data?.map(item => ({
      date: new Date(item?.date).toLocaleDateString('en-US', {
        month: 'short',
        day: 'numeric',
      }),
      amount: item?.amount,
    }));

    return dataArr;

    //  console.log(chartData)
  };

  useEffect(() => {
    const result = prepareIncomeBarChartData(transactions);
    setChartData(result);
    // console.log(dataArr)

    return () => {};
  }, [transactions]);

  return (
    <div className="card">
      <div className="flex items-center justify-between">
        <h5 className="text-lg gradient-text">Income Overview</h5>
        <button onClick={() => setOpenDialog(true)} className="card-btn">
          Add Income <LuPlus className="text-base" />
        </button>
      </div>
      <CustomBarChart data={chartData} />
    </div>
  );
};

export default IncomeOverview;
