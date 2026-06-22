const express = require("express");
const router = express.Router();

const protect = require("../middleware/authMiddleware");

const {
    setBudget,
    checkBudget
} = require("../controllers/budgetController");

router.post("/", protect, setBudget);
router.get("/", protect, checkBudget);

module.exports = router;