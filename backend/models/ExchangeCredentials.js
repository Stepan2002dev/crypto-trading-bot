const mongoose = require('mongoose');

const ExchangeCredentialsSchema = new mongoose.Schema({
    user: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
    exchangeId: { type: String, required: true },
    apiKey: { type: String, required: true },
    secret: { type: String, required: true },
    password: { type: String },
});

const ExchangeCredentials = mongoose.model('ExchangeCredentials', ExchangeCredentialsSchema);

module.exports = ExchangeCredentials;
