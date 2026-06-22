const express = require("express");
const router = express.Router();

const protect = require("../middleware/authMiddleware");

const {
  
  getDashboard,
  getCategoryAnalysis,
  getExpensePercentage,
  getAverageExpense,
  getMonthlyReport
} = require("../controllers/dashboardController");

router.get("/", protect, getDashboard);
router.get("/categories", protect, getCategoryAnalysis);
router.get("/percentage", protect, getExpensePercentage);
router.get("/average-expense", protect, getAverageExpense);
router.get("/monthly-report", protect, getMonthlyReport);

module.exports = router;