const Strategy = require('../models/strategyModel');
const axios = require('axios');

// Pre-defined strategies
const predefinedStrategies = [
    {
        name: 'Market Making',
        description: 'A strategy that involves placing buy and sell orders to profit from bid-ask spreads.',
        parameters: { spread: 0.01, orderSize: 100 },
    },
    {
        name: 'Arbitrage',
        description: 'A strategy that exploits price differences across markets to make a profit.',
        parameters: { exchanges: ['Binance', 'Kraken'], minProfit: 0.1 },
    },
    {
        name: 'Trend Following',
        description: 'A strategy that buys assets that are trending upwards and sells assets that are trending downwards.',
        parameters: { movingAveragePeriod: 20 },
    },
];

const createStrategy = async (userId, name, description, parameters, isPredefined = false) => {
    const strategy = new Strategy({ userId, name, description, parameters, isPredefined });
    await strategy.save();
    return strategy;
};



const getStrategies = async (userId) => {
    const userStrategies = await Strategy.find({ userId });
    const allStrategies = predefinedStrategies.map(strategy => ({
        ...strategy,
        isPredefined: true,
    }));
    return [...allStrategies, ...userStrategies];
};

const backtestStrategy = async (strategyParameters) => {
    // Fetch historical data and simulate the strategy
    const historicalData = await axios.get('https://api.coingecko.com/api/v3/coins/bitcoin/market_chart', {
        params: {
            vs_currency: 'usd',
            days: '30',
        },
    });

    const { prices } = historicalData.data;
    // Basic backtesting logic (e.g., simulate strategy based on prices)
    // This is a simplified example. You would implement a detailed backtesting engine.
    const simulatedResults = prices.map(([timestamp, price]) => {
        return { timestamp, value: price * (1 + Math.random() * 0.01) };
    });

    return simulatedResults;
};

module.exports = { createStrategy, getStrategies, backtestStrategy };
