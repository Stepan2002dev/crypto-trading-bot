const express = require('express');
const { getTradeAnalytics, getPortfolioAnalysis, downloadReport } = require('../controllers/analyticsController');
const { protect } = require('../middleware/authMiddleware');

const router = express.Router();

router.get('/trade', protect, getTradeAnalytics);
router.get('/portfolio', protect, getPortfolioAnalysis);
router.post('/report', protect, downloadReport);

module.exports = router;
