const { calculatePerformanceMetrics } = require('../services/performanceService');

const getPerformanceMetrics = async (req, res) => {
    try {
        const metrics = await calculatePerformanceMetrics(req.user.id);
        res.json(metrics);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};

module.exports = { getPerformanceMetrics };
