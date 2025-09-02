const { startKycProcess, checkKycStatus } = require('../services/kycService');

const initiateKyc = async (req, res) => {
    try {
        const { externalUserId } = req.body;
        const kyc = await startKycProcess(req.user.id, externalUserId);
        res.json(kyc);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};

const getKycStatus = async (req, res) => {
    try {
        const { applicantId } = req.params;
        const kyc = await checkKycStatus(applicantId);
        res.json(kyc);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};

module.exports = { initiateKyc, getKycStatus };
