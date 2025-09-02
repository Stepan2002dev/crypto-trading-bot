const { createWebhook, deleteWebhook } = require('../services/webhookService');

const registerWebhook = async (req, res) => {
    try {
        const { url, event } = req.body;
        const webhook = await createWebhook(req.user.id, url, event);
        res.json(webhook);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};

const removeWebhook = async (req, res) => {
    try {
        const { id } = req.params;
        await deleteWebhook(req.user.id, id);
        res.json({ message: 'Webhook deleted' });
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};

module.exports = { registerWebhook, removeWebhook };
