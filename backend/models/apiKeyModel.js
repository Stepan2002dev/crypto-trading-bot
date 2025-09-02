const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');

const ApiKeySchema = new mongoose.Schema({
    userId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
    apiKey: { type: String, required: true },
    createdAt: { type: Date, default: Date.now },
});

ApiKeySchema.pre('save', async function(next) {
    if (!this.isModified('apiKey')) {
        return next();
    }
    this.apiKey = await bcrypt.hash(this.apiKey, 10);
    next();
});

ApiKeySchema.methods.compareApiKey = async function(plainApiKey) {
    return await bcrypt.compare(plainApiKey, this.apiKey);
};

const ApiKey = mongoose.model('ApiKey', ApiKeySchema);
module.exports = ApiKey;
