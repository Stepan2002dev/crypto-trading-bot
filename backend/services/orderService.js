const ccxt = require('ccxt');
const Order = require('../models/orderModel');
const { initializeExchange } = require('./exchangeService');

const executeMarketOrder = async (userId, exchangeId, market, amount) => {
    if (!userId || !exchangeId) {
        throw new Error('Missing userId or exchangeId for the order');
    }

    const exchange = await initializeExchange(exchangeId, userId);

    // Ensure the user has sufficient balance
    const balance = await exchange.fetchBalance();
    const baseAsset = market.split('/')[0];

    if (!balance[baseAsset] || balance[baseAsset].total < amount) {
        throw new Error(`Insufficient balance for ${baseAsset}`);
    }

    // Execute the market order
    const orderResult = await exchange.createMarketOrder(market, 'buy', amount);

    // Save the order to the database
    const order = new Order({
        userId,
        asset: market,
        amount,
        orderType: 'market',
        status: 'executed',
        exchangeId,
        exchangeOrderId: orderResult.id,  // Save the exchange-specific order ID
    });
    await order.save();
    return order;
};

const executeLimitOrder = async (userId, exchangeId, market, amount, limitPrice) => {
    if (!userId || !exchangeId) {
        throw new Error('Missing userId or exchangeId for the order');
    }
    if (!limitPrice) {
        throw new Error('Limit price is required for limit orders');
    }

    const exchange = await initializeExchange(exchangeId, userId);

    // Ensure the user has sufficient balance
    const balance = await exchange.fetchBalance();
    const baseAsset = market.split('/')[0];

    if (!balance[baseAsset] || balance[baseAsset].total < amount) {
        throw new Error(`Insufficient balance for ${baseAsset}`);
    }

    // Execute the limit order
    const orderResult = await exchange.createLimitOrder(market, 'buy', amount, limitPrice);

    // Save the order to the database
    const order = new Order({
        userId,
        asset: market,
        amount,
        orderType: 'limit',
        limitPrice,
        status: 'pending',
        exchangeId,
        exchangeOrderId: orderResult.id,
    });
    await order.save();
    return order;
};

const executeStopLossOrder = async (userId, exchangeId, market, amount, stopPrice) => {
    if (!userId || !exchangeId) {
        throw new Error('Missing userId or exchangeId for the order');
    }
    if (!stopPrice) {
        throw new Error('Stop price is required for stop-loss orders');
    }

    const exchange = await initializeExchange(exchangeId, userId);

    // Ensure the user has sufficient balance
    const balance = await exchange.fetchBalance();
    const baseAsset = market.split('/')[0];

    if (!balance[baseAsset] || balance[baseAsset].total < amount) {
        throw new Error(`Insufficient balance for ${baseAsset}`);
    }

    // Execute the stop-loss order
    const orderResult = await exchange.createOrder(market, 'stop', 'sell', amount, undefined, {
        stopPrice,
    });

    // Save the order to the database
    const order = new Order({
        userId,
        asset: market,
        amount,
        orderType: 'stop-loss',
        stopPrice,
        status: 'pending',
        exchangeId,
        exchangeOrderId: orderResult.id,
    });
    await order.save();
    return order;
};

const executeTakeProfitOrder = async (userId, exchangeId, market, amount, limitPrice) => {
    if (!userId || !exchangeId) {
        throw new Error('Missing userId or exchangeId for the order');
    }
    if (!limitPrice) {
        throw new Error('Limit price is required for take-profit orders');
    }

    const exchange = await initializeExchange(exchangeId, userId);

    // Ensure the user has sufficient balance
    const balance = await exchange.fetchBalance();
    const baseAsset = market.split('/')[0];

    if (!balance[baseAsset] || balance[baseAsset].total < amount) {
        throw new Error(`Insufficient balance for ${baseAsset}`);
    }

    // Execute the take-profit order
    const orderResult = await exchange.createOrder(market, 'limit', 'sell', amount, limitPrice);

    // Save the order to the database
    const order = new Order({
        userId,
        asset: market,
        amount,
        orderType: 'take-profit',
        limitPrice,
        status: 'pending',
        exchangeId,
        exchangeOrderId: orderResult.id,
    });
    await order.save();
    return order;
};

const executeTrailingStopOrder = async (userId, exchangeId, market, amount, trailingStopDistance) => {
    if (!userId || !exchangeId) {
        throw new Error('Missing userId or exchangeId for the order');
    }
    if (!trailingStopDistance) {
        throw new Error('Trailing stop distance is required for trailing stop orders');
    }

    const exchange = await initializeExchange(exchangeId, userId);

    // Ensure the user has sufficient balance
    const balance = await exchange.fetchBalance();
    const baseAsset = market.split('/')[0];

    if (!balance[baseAsset] || balance[baseAsset].total < amount) {
        throw new Error(`Insufficient balance for ${baseAsset}`);
    }

    // Execute the trailing stop order
    const orderResult = await exchange.createOrder(market, 'trailing-stop', 'sell', amount, undefined, {
        trailingStopDistance,
    });

    // Save the order to the database
    const order = new Order({
        userId,
        asset: market,
        amount,
        orderType: 'trailing-stop',
        trailingStopDistance,
        status: 'pending',
        exchangeId,
        exchangeOrderId: orderResult.id,
    });
    await order.save();
    return order;
};

const batchExecuteOrders = async (orders) => {
    const executedOrders = [];
    for (const order of orders) {
        let executedOrder;
        try {
            if (!order.userId || !order.exchangeId) {
                throw new Error('Missing userId or exchangeId for the order');
            }

            switch (order.orderType) {
                case 'market':
                    executedOrder = await executeMarketOrder(order.userId, order.exchangeId, order.market, order.amount);
                    break;
                case 'limit':
                    executedOrder = await executeLimitOrder(order.userId, order.exchangeId, order.market, order.amount, order.limitPrice);
                    break;
                case 'stop-loss':
                    executedOrder = await executeStopLossOrder(order.userId, order.exchangeId, order.market, order.amount, order.stopPrice);
                    break;
                case 'take-profit':
                    executedOrder = await executeTakeProfitOrder(order.userId, order.exchangeId, order.market, order.amount, order.limitPrice);
                    break;
                case 'trailing-stop':
                    executedOrder = await executeTrailingStopOrder(order.userId, order.exchangeId, order.market, order.amount, order.trailingStopDistance);
                    break;
                default:
                    throw new Error(`Unknown order type: ${order.orderType}`);
            }
            executedOrders.push(executedOrder);
        } catch (error) {
            console.error(`Failed to execute order for ${order.market}: ${error.message}`);
            executedOrders.push({ ...order, status: 'failed', error: error.message });
        }
    }
    return executedOrders;
};

module.exports = {
    executeMarketOrder,
    executeLimitOrder,
    executeStopLossOrder,
    executeTakeProfitOrder,
    executeTrailingStopOrder,
    batchExecuteOrders,
};
