import React, { useEffect, useState } from 'react';
import CustomBarChart from '../../charts/CustomBarChart';
import { prepareExpenseBarChartData } from '../../utils/helper';

const Last30DaysExpenses = ({ data }) => {
  const [chartData, setChartData] = useState([]);

  useEffect(() => {
    const result = prepareExpenseBarChartData(data);
    setChartData(result);
    console.log(result);
    return () => {};
  }, [data]);

  return (
    <div className="card col-span-1">
      <div className="flex items-center justify-between">
        <h5 className="text-lg gradient-text">Last 30 Days Expenses</h5>
      </div>
      <div className="flex items-center justify-center h-full">
        <div className="w-full h-fit">
          <CustomBarChart data={chartData} />
        </div>
      </div>
    </div>
  );
};

export default Last30DaysExpenses;
