const mongoose = require('mongoose');

const assetSchema = new mongoose.Schema({
    symbol: { type: String, required: true, unique: true },
    name: { type: String, required: true },
    type: { type: String, enum: ['crypto', 'token', 'stock', 'commodity'], required: true },
    market: { type: String },
    exchanges: [{ type: String }],
}, { timestamps: true });

const Asset = mongoose.model('Asset', assetSchema);
module.exports = Asset;
