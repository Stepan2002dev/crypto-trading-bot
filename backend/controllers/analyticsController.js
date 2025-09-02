const { calculateTradeAnalytics } = require('../services/tradeAnalyticsService');
const { calculatePortfolioAnalysis } = require('../services/portfolioAnalysisService');
const { generateReport } = require('../services/reportService');

const getTradeAnalytics = async (req, res) => {
    try {
        const analytics = await calculateTradeAnalytics(req.user.id);
        res.json(analytics);
    } catch (error) {
        console.error(`Error fetching trade analytics: ${error.message}`);
        res.status(500).json({ error: error.message });
    }
};


const getPortfolioAnalysis = async (req, res) => {
    try {
        const analysis = await calculatePortfolioAnalysis(req.user.id);
        res.json(analysis);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};

const downloadReport = async (req, res) => {
    try {
        const { reportType } = req.body;
        const reportPath = await generateReport(req.user.id, reportType);
        res.download(reportPath);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};

module.exports = { getTradeAnalytics, getPortfolioAnalysis, downloadReport };
