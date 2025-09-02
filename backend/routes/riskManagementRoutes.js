const express = require('express');
const { setRiskManagement } = require('../controllers/riskManagementController');
const { protect } = require('../middleware/authMiddleware');

const router = express.Router();

router.post('/set', protect, setRiskManagement);

module.exports = router;
