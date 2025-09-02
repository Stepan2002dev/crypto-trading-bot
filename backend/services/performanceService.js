const Trade = require('../models/tradeModel');
const Portfolio = require('../models/portfolioModel');

const calculatePerformanceMetrics = async (userId) => {
    const trades = await Trade.find({ userId });
    const portfolio = await Portfolio.find({ userId });

    // Calculate initial balance from all buy trades
    const initialBalance = trades
        .filter(trade => trade.type === 'buy')
        .reduce((acc, trade) => acc + trade.amount, 0);

    // Calculate current balance from the portfolio
    const currentBalance = portfolio.reduce((acc, asset) => acc + asset.balance, 0);

    // Calculate ROI
    const roi = initialBalance > 0 ? ((currentBalance - initialBalance) / initialBalance) * 100 : 0;

    return {
        portfolioGrowth: currentBalance - initialBalance,
        roi,
        tradingHistory: trades,
    };
};

module.exports = { calculatePerformanceMetrics };
