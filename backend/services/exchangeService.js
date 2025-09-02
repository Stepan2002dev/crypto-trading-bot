const ccxt = require('ccxt');
const ExchangeCredentials = require('../models/ExchangeCredentials');

const initializeExchange = async (exchangeId, userId) => {
    const credentials = await ExchangeCredentials.findOne({ user: userId, exchangeId });
    if (!credentials) {
        throw new Error('Exchange credentials not found');
    }

    if (!(exchangeId in ccxt)) {
        throw new Error(`Exchange ${exchangeId} not supported`);
    }

    const exchange = new ccxt[exchangeId]({
        apiKey: credentials.apiKey,
        secret: credentials.secret,
        password: credentials.password,
        enableRateLimit: true,
    });

    return exchange;
};

const getExchangeMarkets = async (exchangeId, userId) => {
    const exchange = await initializeExchange(exchangeId, userId);
    await exchange.loadMarkets();
    return exchange.markets;
};

const placeOrderOnExchange = async (exchangeId, userId, symbol, type, side, amount, price = undefined) => {
    try {
        const exchange = await initializeExchange(exchangeId, userId);

        // Check balance before placing the order
        const balance = await exchange.fetchBalance();
        const baseAsset = symbol.split('/')[0];
        const availableBalance = balance.total[baseAsset];

        if (availableBalance < amount) {
            throw new Error('Insufficient balance to place the order');
        }

        // Place the order
        const order = await exchange.createOrder(symbol, type, side, amount, price);
        return order;
    } catch (error) {
        if (error instanceof ccxt.NetworkError) {
            throw new Error('Network error occurred while communicating with the exchange');
        } else if (error instanceof ccxt.ExchangeError) {
            throw new Error('Exchange error: ' + error.message);
        } else {
            throw new Error('Failed to place order: ' + error.message);
        }
    }
};

module.exports = { initializeExchange, getExchangeMarkets, placeOrderOnExchange };
