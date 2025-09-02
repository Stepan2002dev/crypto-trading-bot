const express = require('express');
const { fetchMarkets, createOrder, integrateExchange, getIntegratedExchanges } = require('../controllers/exchangeController');
const { protect } = require('../middleware/authMiddleware');

const router = express.Router();

router.post('/markets', protect, fetchMarkets);
router.post('/order', protect, createOrder);
router.post('/integrate', protect, integrateExchange);
router.get('/integrated', protect, getIntegratedExchanges);

module.exports = router;
