const { generateApiKey, verifyApiKey } = require('../services/apiService');

const createApiKey = async (req, res) => {
    try {
        const apiKey = await generateApiKey(req.user.id);
        res.json({ apiKey });
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};

const verifyUserApiKey = async (req, res) => {
    try {
        const { apiKey } = req.body;
        const isValid = await verifyApiKey(apiKey);
        res.json({ isValid });
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};

module.exports = { createApiKey, verifyUserApiKey };
