const mongoose = require('mongoose');

const AlertSchema = new mongoose.Schema({
    userId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
    alertType: { type: String, enum: ['price', 'order', 'strategy'], required: true },
    asset: { type: String },
    threshold: { type: Number },
    notificationMethod: { type: String, enum: ['email', 'sms', 'in-app'], required: true },
    status: { type: String, enum: ['active', 'triggered'], default: 'active' },
    createdAt: { type: Date, default: Date.now },
});

const Alert = mongoose.model('Alert', AlertSchema);
module.exports = Alert;
