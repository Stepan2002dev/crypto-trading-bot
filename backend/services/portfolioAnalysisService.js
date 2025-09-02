const Portfolio = require('../models/portfolioModel');

const calculatePortfolioAnalysis = async (userId) => {
    const portfolio = await Portfolio.find({ userId });

    let totalValue = 0;
    const assetAllocation = {};

    portfolio.forEach(asset => {
        totalValue += asset.balance;
        if (assetAllocation[asset.asset]) {
            assetAllocation[asset.asset] += asset.balance;
        } else {
            assetAllocation[asset.asset] = asset.balance;
        }
    });

    const riskExposure = totalValue * 0.1; // Simplified risk exposure calculation

    return {
        totalValue,
        assetAllocation,
        riskExposure,
    };
};

module.exports = { calculatePortfolioAnalysis };
