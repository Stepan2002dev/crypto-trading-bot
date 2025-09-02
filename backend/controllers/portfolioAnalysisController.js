const { calculatePortfolioAnalysis } = require('../services/portfolioAnalysisService');

const getPortfolioSummary = async (req, res) => {
    try {
        const analysis = await calculatePortfolioAnalysis(req.user.id);
        res.json(analysis);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};

module.exports = { getPortfolioSummary };
