const express = require('express');
const { createListing, purchaseStrategy, getListings } = require('../controllers/marketplaceController');
const { protect } = require('../middleware/authMiddleware');

const router = express.Router();

router.post('/list', protect, createListing);
router.post('/buy', protect, purchaseStrategy);
router.get('/listings', getListings);

module.exports = router;
