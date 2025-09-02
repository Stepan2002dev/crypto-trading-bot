const axios = require('axios');
const crypto = require('crypto');
const dotenv = require('dotenv');

dotenv.config();


const apiBaseUrl = 'https://api.sumsub.com';
const apiToken = process.env.SUMSUB_API_TOKEN;
const secretKey = process.env.SUMSUB_SECRET_KEY;

const generateSignature = (url, body, secretKey) => {
    const stringToSign = `${url}${JSON.stringify(body)}`;
    return crypto.createHmac('sha256', secretKey).update(stringToSign).digest('hex');
};


const startKycProcess = async (userId, externalUserId) => {
    if (!apiToken || !secretKey) {
        throw new Error('API token or secret key is missing');
    }

    const url = `${apiBaseUrl}/resources/applicants?levelName=basic-kyc-level`;

    const body = {
        externalUserId,
        info: {
            country: 'US', // Example country, replace with actual data
        },
    };

    const signature = generateSignature(url, body, secretKey);

    try {
        const response = await axios.post(url, body, {
            headers: {
                'Content-Type': 'application/json',
                'X-App-Token': apiToken,
                'X-App-Access-Sig': signature,
            },
        });

        return response.data;
    } catch (error) {
        console.error('Error initiating KYC process:', error.response ? error.response.data : error.message);
        throw new Error('Failed to initiate KYC process');
    }
};


const checkKycStatus = async (applicantId) => {
    const url = `${apiBaseUrl}/resources/applicants/${applicantId}/status`;

    const signature = generateSignature(url, null, secretKey);

    try {
        const response = await axios.get(url, {
            headers: {
                'X-App-Token': apiToken,
                'X-App-Access-Sig': signature,
            },
        });

        return response.data;
    } catch (error) {
        console.error('Error checking KYC status:', error.message);
        throw new Error('Failed to check KYC status');
    }
};

module.exports = { startKycProcess, checkKycStatus };
