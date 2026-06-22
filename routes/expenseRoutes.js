const express = require("express");
const router = express.Router();

const protect = require("../middleware/authMiddleware");
const {
  addExpense,
  getExpenses,
  filterExpensesByDate
} = require("../controllers/expenseController");

router.post("/", protect, addExpense);
router.get("/filter", protect, filterExpensesByDate);

router.get("/", protect, getExpenses);

module.exports = router;