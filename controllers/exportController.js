const Expense = require("../models/Expense");
const { Parser } = require("json2csv");

const exportExpensesCSV = async (req, res) => {
  try {
    const expenses = await Expense.find({ userId: req.user._id });

    if (!expenses.length) {
      return res.status(404).json({ message: "No expenses found" });
    }

    // Convert data into clean format
    const data = expenses.map((exp) => ({
      Title: exp.title,
      Amount: exp.amount,
      Category: exp.category,
      Date: exp.date.toISOString().split("T")[0],
    }));

    const fields = ["Title", "Amount", "Category", "Date"];
    const parser = new Parser({ fields });

    const csv = parser.parse(data);

    res.header("Content-Type", "text/csv");
    res.attachment("expenses.csv");

    return res.send(csv);

  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};

module.exports = { exportExpensesCSV };