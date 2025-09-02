const { listStrategyForSale, buyStrategy, getMarketplaceListings } = require('../services/marketplaceService');

const createListing = async (req, res) => {
    try {
        const { name, description, price } = req.body;
        const strategy = await listStrategyForSale(req.user.id, name, description, price);
        res.json(strategy);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};

const purchaseStrategy = async (req, res) => {
    try {
        const { strategyId } = req.body;
        const strategy = await buyStrategy(req.user.id, strategyId);
        res.json(strategy);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};

const getListings = async (req, res) => {
    try {
        const listings = await getMarketplaceListings();
        res.json(listings);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};

module.exports = { createListing, purchaseStrategy, getListings };
