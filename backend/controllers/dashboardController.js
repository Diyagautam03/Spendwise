const income = require('../models/income.js');
const expense = require('../models/expense.js');
const { isValidObject, Types } = require('mongoose');

const getDashboardData = async (req, res) => {
  try {
    const userId = req.user.id;
    const userIdObject = new Types.ObjectId(String(userId));

    //fetch total income &expenses
    const [totalIncome] = await income.aggregate([
      { $match: { userId: userIdObject } },
      { $group: { _id: null, total: { $sum: '$amount' } } },
    ]);

    const [totalExpenses] = await expense.aggregate([
      { $match: { userId: userIdObject } },
      { $group: { _id: null, total: { $sum: '$amount' } } },
    ]);

    //Get income transactions in last 60 days
    const last60DaysIncomeTransactions = (
      await income
        .find({
          userId,
          date: { $gte: new Date(new Date() - 60 * 24 * 60 * 60 * 1000) },
        })
        .sort({ date: -1 })
    ).map(txn => ({ ...txn.toObject(), type: 'income' }));

    //Get total income for last 60 days
    const incomeLast60Days = last60DaysIncomeTransactions.reduce(
      (sum, transaction) => sum + transaction.amount,
      0
    );

    //Get expense transactions in last 30 days
    const last30DaysExpenseTransactions = (
      await expense
        .find({
          userId,
          date: { $gte: new Date(new Date() - 30 * 24 * 60 * 60 * 1000) },
        })
        .sort({ date: -1 })
    ).map(txn => ({ ...txn.toObject(), type: 'expense' }));
    //Get total expenses for last 30 days
    const expensesLast30Days = last30DaysExpenseTransactions.reduce(
      (sum, transaction) => sum + transaction.amount,
      0
    );

    const lastTransactions = [
      (await income.find({ userId }).sort({ date: -1 }).limit(5)).map(txn => ({
        ...txn.toObject(),
        type: 'income',
      })),
      (await expense.find({ userId }).sort({ date: -1 }).limit(5)).map(txn => ({
        ...txn.toObject(),
        type: 'expense',
      })),
    ]
      .flat()
      .sort((a, b) => b.date - a.date); //sort latest first

    res.status(200).json({
      totalbalance: (totalIncome?.total || 0) - (totalExpenses?.total || 0),
      totalIncome: totalIncome?.total || 0,
      totalExpenses: totalExpenses?.total || 0,
      last30DaysExpenses: {
        total: expensesLast30Days,
        transactions: last30DaysExpenseTransactions,
      },
      last60DaysIncome: {
        total: incomeLast60Days,
        transactions: last60DaysIncomeTransactions,
      },
      recentTransactions: lastTransactions,
    });
  } catch (err) {
    console.log(err);
    res.status(500).json({ message: 'Internal server error' });
  }
};

module.exports = { getDashboardData };
