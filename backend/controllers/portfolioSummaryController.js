const Portfolio = require('../models/portfolioModel');
const Trade = require('../models/tradeModel');

const getPortfolioSummary = async (req, res) => {
    try {
        const portfolio = await Portfolio.find({ userId: req.user.id });
        const recentTrades = await Trade.find({ userId: req.user.id }).sort({ createdAt: -1 }).limit(5);

        const totalBalance = portfolio.reduce((acc, asset) => acc + asset.balance, 0);

        res.json({
            totalBalance,
            assetDistribution: portfolio.map(asset => ({
                asset: asset.asset,
                balance: asset.balance,
            })),
            recentTrades: recentTrades.map(trade => ({
                _id: trade._id,
                asset: trade.asset,
                amount: trade.amount,
                type: trade.type,
            })),
        });
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};

module.exports = { getPortfolioSummary };
