const Asset = require('../models/assetModel');

const addAsset = async (req, res) => {
    try {
        const { symbol, name, type, market, exchanges } = req.body;

        // Check if asset already exists
        const existingAsset = await Asset.findOne({ symbol });
        if (existingAsset) {
            return res.status(400).json({ error: 'Asset with this symbol already exists' });
        }

        const asset = new Asset({ symbol, name, type, market, exchanges });
        await asset.save();
        res.status(201).json(asset);
    } catch (error) {
        res.status(500).json({ error: 'Failed to add asset: ' + error.message });
    }
};

const getAssets = async (req, res) => {
    try {
        const assets = await Asset.find();
        res.json(assets);
    } catch (error) {
        res.status(500).json({ error: 'Failed to fetch assets: ' + error.message });
    }
};

const getAssetsByExchange = async (req, res) => {
    try {
        const { exchange } = req.params;
        const assets = await Asset.find({ exchanges: exchange });
        res.json(assets);
    } catch (error) {
        res.status(500).json({ error: 'Failed to fetch assets by exchange: ' + error.message });
    }
};

module.exports = { addAsset, getAssets, getAssetsByExchange };
