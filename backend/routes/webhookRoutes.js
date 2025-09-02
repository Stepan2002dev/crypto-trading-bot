const express = require('express');
const { registerWebhook, removeWebhook } = require('../controllers/webhookController');
const { protect } = require('../middleware/authMiddleware');

const router = express.Router();

router.post('/register', protect, registerWebhook);
router.delete('/remove/:id', protect, removeWebhook);

module.exports = router;
