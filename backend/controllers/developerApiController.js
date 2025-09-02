const { verifyApiKey } = require('../services/apiService');
const User = require('../models/userModel');

const getUserInfo = async (req, res) => {
    try {
        const apiKey = req.headers['x-api-key'];
        const isValid = await verifyApiKey(apiKey);

        if (!isValid) {
            return res.status(401).json({ error: 'Invalid API Key' });
        }

        const user = await User.findById(req.user.id).select('-password');
        res.json(user);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};

module.exports = { getUserInfo };
