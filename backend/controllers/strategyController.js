const { createStrategy, getStrategies, backtestStrategy } = require('../services/strategyService');

const createCustomStrategy = async (req, res) => {
    try {
        const { name, description, parameters } = req.body;
        const strategy = await createStrategy(req.user.id, name, description, parameters);
        res.json(strategy);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};

const getAllStrategies = async (req, res) => {
    try {
        const strategies = await getStrategies(req.user.id);
        res.json(strategies);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};

const backtestUserStrategy = async (req, res) => {
    try {
        const { parameters } = req.body;
        const results = await backtestStrategy(parameters);
        res.json(results);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};

module.exports = { createCustomStrategy, getAllStrategies, backtestUserStrategy };
