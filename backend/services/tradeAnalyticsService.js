const Order = require('../models/orderModel');

const calculateTradeAnalytics = async (userId) => {
    const orders = await Order.find({ userId, status: 'executed' });

    let totalWins = 0;
    let totalLosses = 0;
    let totalDuration = 0;
    let totalRiskReward = 0;

    orders.forEach(order => {
        if (order.amount > 0) {
            totalWins++;
        } else {
            totalLosses++;
        }
        const duration = order.updatedAt ? (order.updatedAt - order.createdAt) / (1000 * 60) : 0; // in minutes
        totalDuration += duration;

        const riskReward = order.stopPrice ? order.amount / order.stopPrice : (order.limitPrice ? order.amount / order.limitPrice : 1);
        totalRiskReward += riskReward;
    });

    const totalTrades = totalWins + totalLosses;
    const winLossRatio = totalTrades > 0 ? totalWins / totalTrades : 0;
    const avgTradeDuration = orders.length > 0 ? totalDuration / orders.length : 0;
    const riskRewardRatio = orders.length > 0 ? totalRiskReward / orders.length : 0;

    return {
        winLossRatio,
        avgTradeDuration,
        riskRewardRatio,
    };
};


module.exports = { calculateTradeAnalytics };
