const mongoose = require('mongoose');

const TradeSchema = new mongoose.Schema({
    userId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
    asset: { type: String, required: true },
    amount: { type: Number, required: true },
    type: { type: String, enum: ['buy', 'sell'], required: true },
    status: { type: String, enum: ['pending', 'completed', 'failed'], default: 'pending' },
    createdAt: { type: Date, default: Date.now },
});

const Trade = mongoose.model('Trade', TradeSchema);
module.exports = Trade;
