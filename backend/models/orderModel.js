const mongoose = require('mongoose');

const OrderSchema = new mongoose.Schema({
    userId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
    asset: { type: String, required: true },
    amount: { type: Number, required: true },
    orderType: { type: String, enum: ['market', 'limit', 'stop-loss', 'take-profit', 'trailing-stop'], required: true },
    status: { type: String, enum: ['pending', 'executed', 'failed'], default: 'pending' },
    limitPrice: { type: Number },
    stopPrice: { type: Number },
    trailingStopDistance: { type: Number },
    createdAt: { type: Date, default: Date.now },
});

const Order = mongoose.model('Order', OrderSchema);
module.exports = Order;
