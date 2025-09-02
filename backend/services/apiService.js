const ApiKey = require('../models/apiKeyModel');
const crypto = require('crypto');
const bcrypt = require('bcryptjs');

const generateApiKey = async (userId) => {
    try {
        const apiKey = crypto.randomBytes(32).toString('hex');
        const hashedKey = await bcrypt.hash(apiKey, 10);
        const newApiKey = new ApiKey({
            userId,
            apiKey: hashedKey,
        });

        await newApiKey.save();
        return apiKey;
    } catch (error) {
        console.error("Error generating API key:", error);
        throw new Error('Failed to generate API key');
    }
};

const verifyApiKey = async (apiKey) => {
    try {
        const existingKey = await ApiKey.findOne();
        if (existingKey) {
            const isMatch = await bcrypt.compare(apiKey, existingKey.apiKey);
            return isMatch;
        }
        return false;
    } catch (error) {
        console.error("Error verifying API key:", error);
        throw new Error('Failed to verify API key');
    }
};

module.exports = { generateApiKey, verifyApiKey };
