export const validateEmail = email => {
  const re =
    /^(([^<>()\[\]\\.,;:\s@"]+(\.[^<>()\[\]\\.,;:\s@"]+)*)|(".+"))@((\[[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\])|(([a-zA-Z\-0-9]+\.)+[a-zA-Z]{2,}))$/;
  return re.test(email);
};

export const getInitials = fullname => {
  if (!fullname) return '';
  const name = fullname.split(' ');
  return (
    name[0].charAt(0).toUpperCase() + (name[1]?.charAt(0)?.toUpperCase() ?? '')
  );
};

export const prepareExpenseBarChartData = (data = []) => {
  const chartData = data.map(item => ({
    category: item?.category,
    amount: item?.amount,
  }));

  return chartData;
};
