const ccxt = require('ccxt');
const { getExchangeMarkets, placeOrderOnExchange } = require('../services/exchangeService');
const ExchangeCredentials = require('../models/ExchangeCredentials');

const getIntegratedExchanges = async (req, res) => {
    try {
        const exchanges = await ExchangeCredentials.find({ user: req.user.id });
        res.json(exchanges);
    } catch (error) {
        console.error('Error fetching integrated exchanges:', error.message);
        res.status(500).json({ error: 'Failed to load integrated exchanges' });
    }
};

const integrateExchange = async (req, res) => {
    const { exchangeId, apiKey, secret, password } = req.body;

    try {
        const exchange = new ccxt[exchangeId]({
            apiKey,
            secret,
            password,
            enableRateLimit: true,
        });

        // Validate the exchange credentials by loading markets
        await exchange.loadMarkets();

        // Save the credentials to the database
        const credentials = await ExchangeCredentials.findOneAndUpdate(
            { user: req.user.id, exchangeId },
            { apiKey, secret, password },
            { upsert: true, new: true }
        );

        res.json({ success: true, message: 'Exchange integrated successfully', credentials });
    } catch (error) {
        console.error('Failed to integrate exchange:', error.message);
        res.status(500).json({ error: `Failed to integrate exchange: ${error.message}` });
    }
};

const fetchMarkets = async (req, res) => {
    try {
        const markets = await getExchangeMarkets(req.body.exchangeId, req.user.id);
        res.json(markets);
    } catch (error) {
        console.error('Error fetching markets:', error.message);
        res.status(500).json({ error: 'Failed to load markets' });
    }
};

const createOrder = async (req, res) => {
    try {
        const order = await placeOrderOnExchange(
            req.body.exchangeId,
            req.user.id,
            req.body.symbol,
            req.body.type,
            req.body.side,
            req.body.amount,
            req.body.price
        );
        res.json(order);
    } catch (error) {
        console.error('Error placing order:', error.message);

        if (error.message.includes('Insufficient balance')) {
            return res.status(400).json({ error: 'Insufficient balance for this trade.' });
        }

        res.status(500).json({ error: 'Failed to place order: ' + error.message });
    }
};

module.exports = { fetchMarkets, createOrder, integrateExchange, getIntegratedExchanges };
