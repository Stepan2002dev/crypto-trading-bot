const mongoose = require('mongoose');

const RiskManagementSchema = new mongoose.Schema({
    userId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
    maxLossLimit: { type: Number, required: true },
    positionSizing: { type: Number, required: true },
    rebalanceFrequency: { type: String, enum: ['daily', 'weekly', 'monthly'], required: true },
    createdAt: { type: Date, default: Date.now },
});

const RiskManagement = mongoose.model('RiskManagement', RiskManagementSchema);
module.exports = RiskManagement;
