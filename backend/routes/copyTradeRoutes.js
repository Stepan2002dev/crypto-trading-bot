const express = require('express');
const { startFollowing, executeCopyTrade } = require('../controllers/copyTradeController');
const { protect } = require('../middleware/authMiddleware');

const router = express.Router();

router.post('/follow', protect, startFollowing);
router.post('/replicate', protect, executeCopyTrade);

module.exports = router;
