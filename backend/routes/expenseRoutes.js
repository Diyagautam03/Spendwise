const express = require('express');

const {
  addExpense,
  getAllExpenses,
  deleteExpense,
} = require('../controllers/expenseController.js');
const { protect } = require('../middleware/authMiddleware.js');

const router = express.Router();

router.post('/add', protect, addExpense);
router.get('/get', protect, getAllExpenses);
router.delete('/delete/:id', protect, deleteExpense);

module.exports = router;
