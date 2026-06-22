const express = require("express");
const router = express.Router();

const protect = require("../middleware/authMiddleware");
const { getTopCategory } = require("../controllers/analyticsController");

router.get("/top-category", protect, getTopCategory);

module.exports = router;