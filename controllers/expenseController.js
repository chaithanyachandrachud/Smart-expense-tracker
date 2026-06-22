const Expense = require("../models/Expense");
const formatDate = require("../utils/formatDate");

// Add Expense
const addExpense = async (req, res) => {
  try {
    const { title, amount, category, date } = req.body;

    const formattedDate = formatDate(date);

    const expense = await Expense.create({
      userId: req.user._id,
      title,
      amount,
      category,
      date: formattedDate,
    });

   res.status(201).json({
  ...expense._doc,
  date: expense.date.toISOString().split("T")[0]
});

  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};


// Get All Expenses
const getExpenses = async (req, res) => {
  try {
    const expenses = await Expense.find({
      userId: req.user._id,
    });
    const formattedExpenses = expenses.map(expense => ({
  ...expense._doc,
  date: expense.date.toISOString().split("T")[0]
}));

res.status(200).json(formattedExpenses);
    res.status(200).json(expenses);

  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};


// Filter Expenses by Date
const filterExpensesByDate = async (req, res) => {
  try {
    const { from, to } = req.query;

    const expenses = await Expense.find({
      userId: req.user._id,
      date: {
        $gte: new Date(from),
        $lte: new Date(to),
      },
    });

    const total = expenses.reduce(
      (acc, item) => acc + item.amount,
      0
    );

    res.json({
      count: expenses.length,
      totalExpense: total,
      data: expenses,
    });

  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};


// Export once
module.exports = {
  addExpense,
  getExpenses,
  filterExpensesByDate,
};