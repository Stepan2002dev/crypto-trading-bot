const express = require('express');
const { createApiKey, verifyUserApiKey } = require('../controllers/apiKeyController');
const { protect } = require('../middleware/authMiddleware');

const router = express.Router();

router.post('/generate', protect, createApiKey);
router.post('/verify', protect, verifyUserApiKey);

module.exports = router;
