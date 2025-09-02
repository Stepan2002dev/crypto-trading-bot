const express = require('express');
const { getPortfolioSummary } = require('../controllers/portfolioSummaryController');
const { protect } = require('../middleware/authMiddleware');

const router = express.Router();

router.get('/summary', protect, getPortfolioSummary);

module.exports = router;
