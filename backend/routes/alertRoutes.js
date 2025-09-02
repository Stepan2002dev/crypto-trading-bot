const express = require('express');
const { createAlert } = require('../controllers/alertController');
const { protect } = require('../middleware/authMiddleware');

const router = express.Router();

router.post('/create', protect, createAlert);

module.exports = router;
