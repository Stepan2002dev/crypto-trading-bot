const Strategy = require('../models/strategyMarketplaceModel');

const listStrategyForSale = async (userId, name, description, price) => {
    try {
        const strategy = new Strategy({ userId, name, description, price });
        await strategy.save();
        return strategy;
    } catch (error) {
        console.error('Error listing strategy for sale:', error.message);
        throw new Error('Failed to list strategy');
    }
};

const buyStrategy = async (userId, strategyId) => {
    try {
        const strategy = await Strategy.findById(strategyId);
        if (!strategy || strategy.isSold) {
            throw new Error('Strategy not available');
        }

        // Simplified transaction logic
        strategy.isSold = true;
        await strategy.save();

        // Logic to transfer strategy access to the buyer would be implemented here

        return strategy;
    } catch (error) {
        console.error('Error purchasing strategy:', error.message);
        throw new Error('Failed to purchase strategy');
    }
};

const getMarketplaceListings = async () => {
    try {
        return await Strategy.find({ isSold: false });
    } catch (error) {
        console.error('Error fetching marketplace listings:', error.message);
        throw new Error('Failed to fetch listings');
    }
};

module.exports = { listStrategyForSale, buyStrategy, getMarketplaceListings };
