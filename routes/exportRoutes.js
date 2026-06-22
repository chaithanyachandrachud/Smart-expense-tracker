const express = require("express");
const router = express.Router();

const protect = require("../middleware/authMiddleware");
const { exportExpensesCSV } = require("../controllers/exportController");

router.get("/expenses", protect, exportExpensesCSV);

module.exports = router;