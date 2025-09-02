const { executeTrade } = require('../services/tradingService');


const trade = async (req, res) => {
    const { exchangeId, symbol, amount, side, type, price } = req.body;

    try {
        const tradeResult = await executeTrade(req.user._id, exchangeId, symbol, amount, side, type, price);
        res.json(tradeResult);
    } catch (error) {
        console.error('Trade execution failed:', error.message);
        res.status(400).json({ error: error.message });
    }
};



module.exports = { trade };
