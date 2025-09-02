const ccxt = require('ccxt');

const Trade = require('../models/tradeModel');
const { getExchangeMarkets, initializeExchange } = require('./exchangeService');

const executeTrade = async (userId, exchangeId, symbol, amount, side, type, price) => {
    if (!symbol) {
        throw new Error('Market symbol must be provided');
    }

    // Fetch user's exchange credentials and initialize the exchange
    const exchange = await initializeExchange(exchangeId, userId);

    // Ensure the user has sufficient balance
    const balance = await exchange.fetchBalance();
    const baseAsset = symbol.split('/')[0];

    if (!balance[baseAsset] || balance[baseAsset].total < amount) {
        throw new Error(`Insufficient balance for ${baseAsset}`);
    }

    // Execute the trade
    let trade;
    try {
        if (type === 'limit') {
            trade = await exchange.createLimitOrder(symbol, side, amount, price);
        } else if (type === 'market') {
            trade = await exchange.createMarketOrder(symbol, side, amount);
        } else {
            throw new Error('Unsupported order type');
        }
    } catch (error) {
        throw new Error(`Trade execution failed: ${error.message}`);
    }

    // Save the trade details to the database
    const tradeRecord = new Trade({
        userId,
        exchangeId,
        symbol,
        amount,
        side,
        type,
        price,
        status: 'completed', // You can adjust based on the exchange response
    });
    await tradeRecord.save();

    return tradeRecord;
};


module.exports = { executeTrade };


