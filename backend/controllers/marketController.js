const { getMarketOverview, getTopGainers } = require('../services/marketService');

const getMarketData = async (req, res) => {
    try {
        const marketOverview = await getMarketOverview();
        const topGainers = await getTopGainers();

        res.json({ marketOverview, topGainers });
    } catch (error) {
        console.error('Error fetching market data:', error.message);
        res.status(500).json({ error: error.message });
    }
};

module.exports = { getMarketData };
