const express = require('express');
const { createCustomStrategy, getAllStrategies, backtestUserStrategy } = require('../controllers/strategyController');
const { protect } = require('../middleware/authMiddleware');

const router = express.Router();

router.post('/create', protect, createCustomStrategy);
router.get('/all', protect, getAllStrategies);
router.post('/backtest', protect, backtestUserStrategy);

module.exports = router;
