const {
    executeMarketOrder,
    executeLimitOrder,
    executeStopLossOrder,
    executeTakeProfitOrder,
    executeTrailingStopOrder,
    batchExecuteOrders,
} = require('../services/orderService');

const createOrder = async (req, res) => {
    try {
        const { asset, amount, orderType, limitPrice, stopPrice, trailingStopDistance, exchangeId } = req.body;
        const userId = req.user.id;
        let order;

        switch (orderType) {
            case 'market':
                order = await executeMarketOrder(userId, exchangeId, asset, amount);
                break;
            case 'limit':
                order = await executeLimitOrder(userId, exchangeId, asset, amount, limitPrice);
                break;
            case 'stop-loss':
                order = await executeStopLossOrder(userId, exchangeId, asset, amount, stopPrice);
                break;
            case 'take-profit':
                order = await executeTakeProfitOrder(userId, exchangeId, asset, amount, limitPrice);
                break;
            case 'trailing-stop':
                order = await executeTrailingStopOrder(userId, exchangeId, asset, amount, trailingStopDistance);
                break;
            default:
                throw new Error('Invalid order type');
        }
        res.json(order);
    } catch (error) {
        console.error('Order creation failed:', error.message);
        res.status(500).json({ error: error.message });
    }
};

const batchOrderExecution = async (req, res) => {
    try {
        const { orders } = req.body;

        // Ensure userId and exchangeId are attached to each order
        const ordersWithUserAndExchange = orders.map(order => ({
            ...order,
            userId: req.user.id,
            exchangeId: order.exchangeId || req.body.exchangeId,  // use exchangeId from the request body if not present
        }));

        const executedOrders = await batchExecuteOrders(ordersWithUserAndExchange);

        // Check if there were any failed orders
        const failedOrders = executedOrders.filter(order => order.status === 'failed');
        if (failedOrders.length > 0) {
            return res.status(400).json({ error: 'Some orders failed', executedOrders });
        }

        res.json(executedOrders);
    } catch (error) {
        console.error('Batch order execution failed:', error.message);
        res.status(500).json({ error: error.message });
    }
};

module.exports = { createOrder, batchOrderExecution };
