const CopyTrade = require('../models/copyTradeModel');
const Order = require('../models/orderModel');

const followTrader = async (followerId, leaderId) => {
    try {
        const copyTrade = new CopyTrade({ followerId, leaderId });
        await copyTrade.save();
        return copyTrade;
    } catch (error) {
        console.error('Error following trader:', error);
        throw new Error('Failed to follow the trader.');
    }
};

const replicateTrades = async (leaderId, orderData) => {
    try {
        const followers = await CopyTrade.find({ leaderId });

        const replicatedOrders = [];
        for (const follower of followers) {
            const replicatedOrder = new Order({
                userId: follower.followerId,
                asset: orderData.asset,
                amount: orderData.amount,
                orderType: orderData.orderType,
                status: 'executed',
            });
            await replicatedOrder.save();
            replicatedOrders.push(replicatedOrder);
        }

        return replicatedOrders;
    } catch (error) {
        console.error('Error replicating trades:', error);
        throw new Error('Failed to replicate trades.');
    }
};

module.exports = { followTrader, replicateTrades };
