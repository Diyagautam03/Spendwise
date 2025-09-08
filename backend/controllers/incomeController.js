const income = require('../models/income.js');
const User = require('../models/user.js');

const addIncome = async (req, res) => {
  const userId = req.user.id;

  console.log(userId);
  try {
    const { incomeSource, amount, date, icon } = req.body;
    if (!incomeSource || !amount || !date) {
      return res
        .status(400)
        .json({ message: 'Income source,amount and date are required' });
    }
    const newIncome = new income({
      userId,
      incomeSource,
      amount,
      date: new Date(date),
      icon,
    });
    await newIncome.save();
    res.status(201).json(newIncome);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

const getAllIncome = async (req, res) => {
  const uderId = req.user.id;
  try {
    const incomes = (
      await income.find({ userId: uderId }).sort({ date: -1 })
    ).map(txn => ({ ...txn.toObject(), type: 'income' }));

    res.status(200).json(incomes);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

const deleteIncome = async (req, res) => {
  // const userId=req.user.id;
  const id = req.params.id;

  try {
    await income.findByIdAndDelete(id);
    res.status(200).json({ message: 'income deleted successfully' });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

module.exports = { addIncome, getAllIncome, deleteIncome };
