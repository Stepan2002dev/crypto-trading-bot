const mongoose = require('mongoose');

const StrategySchema = new mongoose.Schema({
    userId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
    name: { type: String, required: true },
    description: { type: String },
    isPredefined: { type: Boolean, default: false },
    parameters: { type: Object, required: true },
    createdAt: { type: Date, default: Date.now },
});

const Strategy = mongoose.model('Strategy', StrategySchema);
module.exports = Strategy;
