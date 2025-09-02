const express = require('express');
const { logAction } = require('../middleware/auditMiddleware');
const { protect } = require('../middleware/authMiddleware');
const { getAuditLogs } = require('../controllers/auditController');
const { initiateKyc, getKycStatus } = require('../controllers/kycController'); // Import the KYC-related controllers

const router = express.Router();

// KYC Routes with audit logging
router.post('/initiate', protect, logAction('initiate_kyc'), initiateKyc);
router.get('/status/:providerId', protect, logAction('get_kyc_status'), getKycStatus);


// Route to fetch audit logs
router.get('/', protect, getAuditLogs);

module.exports = router;
