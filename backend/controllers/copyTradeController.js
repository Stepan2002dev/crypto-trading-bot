const { followTrader, replicateTrades } = require('../services/copyTradeService');

const startFollowing = async (req, res) => {
    try {
        const { leaderId } = req.body;
        const copyTrade = await followTrader(req.user.id, leaderId);
        res.json(copyTrade);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};

const executeCopyTrade = async (req, res) => {
    try {
        const { leaderId, orderData } = req.body;
        const replicatedOrders = await replicateTrades(leaderId, orderData);
        res.json(replicatedOrders);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};

module.exports = { startFollowing, executeCopyTrade };
