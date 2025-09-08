const expense = require('../models/expense.js');
const income = require('../models/income.js');
const User = require('../models/user.js');

const addExpense = async (req, res) => {
  const userId = req.user.id;

  console.log(userId);
  try {
    const { icon, category, amount, date } = req.body;
    if (!category || !amount || !date) {
      return res
        .status(400)
        .json({ message: 'Income source,amount and date are required' });
    }
    const newExpense = new expense({
      userId,
      icon,
      category,
      amount,
      date: new Date(date),
    });
    await newExpense.save();
    res.status(201).json(newExpense);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

const getAllExpenses = async (req, res) => {
  const uderId = req.user.id;
  try {
    const expenses = (
      await expense.find({ userId: uderId }).sort({ date: -1 })
    ).map(txn => ({ ...txn.toObject(), type: 'expense' }));

    res.status(200).json(expenses);
  } catch (err) {
    console.log(err);
    res.status(500).json({ message: err.message });
  }
};

const deleteExpense = async (req, res) => {
  // const userId = req.user.id;
  const id = req.params.id;
  try {
    await expense.findByIdAndDelete(id);
    res.status(200).json({ message: 'expense deleted successfully' });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

module.exports = {
  addExpense,
  getAllExpenses,
  deleteExpense,
};
