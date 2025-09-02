const User = require('../models/userModel');
const jwt = require('jsonwebtoken');
const speakeasy = require('speakeasy');
const qrcode = require('qrcode');

// Generate JWT Token
const generateToken = (userId) => {
    return jwt.sign({ id: userId }, process.env.JWT_SECRET, { expiresIn: '1d' });
};

// Register a new user
const register = async (req, res) => {
    const { username, email, password } = req.body;
    try {
        let user = await User.findOne({ $or: [{ username }, { email }] });
        if (user) {
            return res.status(400).json({ error: 'Username or email already exists' });
        }

        user = new User({ username, email, password });
        await user.save();

        const token = generateToken(user._id);
        res.status(201).json({ token });
    } catch (error) {
        console.error('Registration error:', error);
        res.status(500).json({ error: 'Server error' });
    }
};

// Login with optional MFA
const login = async (req, res) => {
    const { email, password, token } = req.body;
    try {
        const user = await User.findOne({ email });
        if (!user || !(await user.matchPassword(password))) {
            return res.status(400).json({ error: 'Invalid email or password' });
        }

        if (user.mfaEnabled) {
            const verified = speakeasy.totp.verify({
                secret: user.mfaSecret,
                encoding: 'base32',
                token,
            });
            if (!verified) {
                return res.status(400).json({ error: 'Invalid MFA token' });
            }
        }

        const jwtToken = generateToken(user._id);
        res.json({ token: jwtToken });
    } catch (error) {
        console.error('Login error:', error);
        res.status(500).json({ error: 'Server error' });
    }
};

// Enable 2FA
const enable2FA = async (req, res) => {
    const user = await User.findById(req.user.id);
    const secret = speakeasy.generateSecret();
    const url = speakeasy.otpauthURL({
        secret: secret.base32,
        label: `SmallCapAI (${user.email})`,
        issuer: 'SmallCapAI',
    });

    user.mfaSecret = secret.base32;
    user.mfaEnabled = true;
    await user.save();

    qrcode.toDataURL(url, (err, data_url) => {
        if (err) {
            console.error('QR Code generation error:', err);
            return res.status(500).json({ error: 'Failed to generate QR code' });
        }
        res.json({ qrCode: data_url });
    });
};

// Verify 2FA token
const verify2FA = async (req, res) => {
    const { token } = req.body;
    const user = await User.findById(req.user.id);

    const verified = speakeasy.totp.verify({
        secret: user.mfaSecret,
        encoding: 'base32',
        token,
    });

    if (verified) {
        res.json({ success: true });
    } else {
        res.status(400).json({ error: 'Invalid 2FA token' });
    }
};

module.exports = { register, login, enable2FA, verify2FA };
