const express = require('express');
const { getPerformanceMetrics } = require('../controllers/performanceController');
const { protect } = require('../middleware/authMiddleware');

const router = express.Router();

router.get('/metrics', protect, getPerformanceMetrics);

module.exports = router;
