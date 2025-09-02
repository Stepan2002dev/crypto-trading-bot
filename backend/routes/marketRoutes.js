const express = require('express');
const { getMarketData } = require('../controllers/marketController');

const router = express.Router();

router.get('/overview', getMarketData);

module.exports = router;
