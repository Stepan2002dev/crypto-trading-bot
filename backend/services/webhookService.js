const Webhook = require('../models/webhookModel');
const axios = require('axios');
const validator = require('validator');

const triggerWebhook = async (event, data) => {
    const webhooks = await Webhook.find({ event });

    for (const webhook of webhooks) {
        try {
            await axios.post(webhook.url, { event, data });
        } catch (error) {
            console.error(`Failed to trigger webhook for ${webhook.url}: ${error.message}`);
        }
    }
};

const createWebhook = async (userId, url, event) => {
    if (!validator.isURL(url)) {
        throw new Error('Invalid URL');
    }

    const allowedEvents = ['trade_executed', 'order_placed', 'price_alert'];
    if (!allowedEvents.includes(event)) {
        throw new Error('Invalid event type');
    }

    const webhook = new Webhook({ userId, url, event });
    await webhook.save();
    return webhook;
};

const deleteWebhook = async (userId, id) => {
    const result = await Webhook.findOneAndDelete({ _id: id, userId });
    if (!result) {
        throw new Error('Webhook not found');
    }
};

module.exports = { triggerWebhook, createWebhook, deleteWebhook };
