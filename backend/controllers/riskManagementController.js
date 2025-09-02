const RiskManagement = require('../models/riskManagementModel');

const setRiskManagement = async (req, res) => {
    try {
        const { maxLossLimit, positionSizing, rebalanceFrequency } = req.body;
        const riskManagement = new RiskManagement({
            userId: req.user.id,
            maxLossLimit,
            positionSizing,
            rebalanceFrequency,
        });
        await riskManagement.save();
        res.json(riskManagement);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};

module.exports = { setRiskManagement };
