const mongoose = require('mongoose');

const WebhookSchema = new mongoose.Schema({
    userId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
    url: { type: String, required: true },
    event: { type: String, required: true },
    createdAt: { type: Date, default: Date.now },
    lastTriggeredAt: { type: Date },
    isActive: { type: Boolean, default: true },
});

const Webhook = mongoose.model('Webhook', WebhookSchema);
module.exports = Webhook;
