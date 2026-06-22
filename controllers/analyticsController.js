const Expense = require("../models/Expense");

const getTopCategory = async (req, res) => {
  try {
    const expenses = await Expense.find({ userId: req.user._id });

    const categoryMap = {};

    expenses.forEach((exp) => {
      categoryMap[exp.category] =
        (categoryMap[exp.category] || 0) + exp.amount;
    });

    let topCategory = null;
    let max = 0;

    for (let cat in categoryMap) {
      if (categoryMap[cat] > max) {
        max = categoryMap[cat];
        topCategory = cat;
      }
    }

    res.json({
      topCategory,
      amount: max,
    });

  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

module.exports = { getTopCategory };    