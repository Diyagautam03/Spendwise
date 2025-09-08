const mongoose = require('mongoose');
const incomeSchema = new mongoose.Schema(
  {
    userId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'user',
      required: true,
    },
    incomeSource: {
      type: String,
      required: true,
    },
    amount: {
      type: Number,
      required: true,
    },
    date: {
      type: Date,
      default: Date.now,
    },
    icon: {
      type: String,
    },
  },
  { timestamps: true }
);

const income = mongoose.model('Income', incomeSchema);
module.exports = income;
