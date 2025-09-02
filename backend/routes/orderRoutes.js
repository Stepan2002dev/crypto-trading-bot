const express = require('express');
const { createOrder, batchOrderExecution } = require('../controllers/orderController');
const { protect } = require('../middleware/authMiddleware');

const router = express.Router();

router.post('/create', protect, createOrder);
router.post('/batch', protect, batchOrderExecution);

module.exports = router;
