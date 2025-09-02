const express = require('express');
const { addAsset, getAssets, getAssetsByExchange } = require('../controllers/assetController');
const { protect } = require('../middleware/authMiddleware');

const router = express.Router();

router.post('/add', protect, addAsset);
router.get('/', protect, getAssets);
router.get('/exchange/:exchange', protect, getAssetsByExchange);

module.exports = router;
