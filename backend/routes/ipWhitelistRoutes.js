const express = require('express');
const { addIPToWhitelist, removeIPFromWhitelist } = require('../controllers/ipWhitelistController');
const { protect } = require('../middleware/authMiddleware');

const router = express.Router();

router.post('/add', protect, addIPToWhitelist);
router.post('/remove', protect, removeIPFromWhitelist);

module.exports = router;
