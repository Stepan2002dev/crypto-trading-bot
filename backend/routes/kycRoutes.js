const express = require('express');
const { initiateKyc, getKycStatus } = require('../controllers/kycController');
const { protect } = require('../middleware/authMiddleware');

const router = express.Router();

router.post('/initiate', protect, initiateKyc);
router.get('/status/:applicantId', protect, getKycStatus);

module.exports = router;
