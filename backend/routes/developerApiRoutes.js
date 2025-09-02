const express = require('express');
const { getUserInfo } = require('../controllers/developerApiController');
const { protect } = require('../middleware/authMiddleware');

const router = express.Router();

router.get('/user-info', protect, getUserInfo);

module.exports = router;
