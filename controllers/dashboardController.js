const Income = require("../models/Income");
const Expense = require("../models/Expense");


// 📊 DASHBOARD SUMMARY
const getDashboard = async (req, res) => {
  try {
    const incomes = await Income.find({ userId: req.user._id });
    const expenses = await Expense.find({ userId: req.user._id });

    const totalIncome = incomes.reduce(
      (acc, item) => acc + item.amount,
      0
    );

    const totalExpense = expenses.reduce(
      (acc, item) => acc + item.amount,
      0
    );

    const savings = totalIncome - totalExpense;

    res.status(200).json({
      totalIncome,
      totalExpense,
      savings,
    });

  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};


// 📊 CATEGORY ANALYSIS
const getCategoryAnalysis = async (req, res) => {
  try {
    const expenses = await Expense.find({
      userId: req.user._id,
    });

    const categoryMap = {};

    expenses.forEach((expense) => {
      if (categoryMap[expense.category]) {
        categoryMap[expense.category] += expense.amount;
      } else {
        categoryMap[expense.category] = expense.amount;
      }
    });

    let highestCategory = null;
    let lowestCategory = null;
    let max = -Infinity;
    let min = Infinity;

    for (let category in categoryMap) {
      if (categoryMap[category] > max) {
        max = categoryMap[category];
        highestCategory = category;
      }

      if (categoryMap[category] < min) {
        min = categoryMap[category];
        lowestCategory = category;
      }
    }

    res.status(200).json({
      categoryBreakdown: categoryMap,
      highestCategory,
      lowestCategory,
    });

  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};


// 📊 EXPENSE PERCENTAGE
const getExpensePercentage = async (req, res) => {
  try {
    const expenses = await Expense.find({
      userId: req.user._id,
    });

    const categoryMap = {};
    let totalExpense = 0;

    expenses.forEach((expense) => {
      totalExpense += expense.amount;

      if (categoryMap[expense.category]) {
        categoryMap[expense.category] += expense.amount;
      } else {
        categoryMap[expense.category] = expense.amount;
      }
    });

    const percentageMap = {};

    for (let category in categoryMap) {
      percentageMap[category] =
        ((categoryMap[category] / totalExpense) * 100).toFixed(2) + "%";
    }

    res.json({
      totalExpense,
      percentages: percentageMap,
    });

  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};


// 📊 AVERAGE EXPENSE
const getAverageExpense = async (req, res) => {
  try {
    const expenses = await Expense.find({
      userId: req.user._id,
    });

    const totalExpense = expenses.reduce(
      (acc, item) => acc + item.amount,
      0
    );

    const averageMonthlyExpense = (totalExpense / 3).toFixed(2);

    res.json({
      totalExpense,
      averageMonthlyExpense,
    });

  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};


// 📅 MONTHLY REPORT
const getMonthlyReport = async (req, res) => {
  try {
    const expenses = await Expense.find({ userId: req.user._id });

    const monthlyReport = {};

    expenses.forEach((expense) => {
      const month = new Date(expense.date).toLocaleString("default", {
        month: "long",
      });

      monthlyReport[month] =
        (monthlyReport[month] || 0) + expense.amount;
    });

    res.json({
      message: "Monthly report generated successfully",
      data: monthlyReport,
    });

  } catch (error) {
    res.status(500).json({
      message: "Error generating monthly report",
      error: error.message,
    });
  }
};


// ✅ EXPORT ALL (IMPORTANT FIX)
module.exports = {
  getDashboard,
  getCategoryAnalysis,
  getExpensePercentage,
  getAverageExpense,
  getMonthlyReport,
};