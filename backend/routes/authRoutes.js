const express = require('express');
const { register, login, enable2FA, verify2FA  } = require('../controllers/authController');
const { protect } = require('../middleware/authMiddleware');

const router = express.Router();

router.post('/register', register);
router.post('/login', login);
router.post('/enable-2fa', protect, enable2FA);
router.post('/verify-2fa', protect, verify2FA);
router.get('/me', protect, (req, res) => {
    res.json({
        id: req.user._id,
        username: req.user.username,
        email: req.user.email,
    });
});

module.exports = router;
