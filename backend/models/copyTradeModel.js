const mongoose = require('mongoose');

const CopyTradeSchema = new mongoose.Schema({
    followerId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
    leaderId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
    createdAt: { type: Date, default: Date.now },
});

const CopyTrade = mongoose.model('CopyTrade', CopyTradeSchema);
module.exports = CopyTrade;
