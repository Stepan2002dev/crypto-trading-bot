const express = require('express');
const { savePreferences, getPreferences } = require('../controllers/dashboardPreferencesController');
const { protect } = require('../middleware/authMiddleware');

const router = express.Router();

router.post('/save', protect, savePreferences);
router.get('/get', protect, getPreferences);

module.exports = router;
