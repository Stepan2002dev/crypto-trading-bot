const express = require('express');
const { trade } = require('../controllers/tradingController');
const { protect } = require('../middleware/authMiddleware');

const router = express.Router();

router.post('/trade', protect, trade);

module.exports = router;
