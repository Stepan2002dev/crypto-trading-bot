const mongoose = require('mongoose');

const KycSchema = new mongoose.Schema({
    userId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
    status: { type: String, enum: ['pending', 'verified', 'rejected'], default: 'pending' },
    kycProvider: { type: String, required: true },
    providerId: { type: String, required: true }, // ID provided by the KYC provider
    createdAt: { type: Date, default: Date.now },
    updatedAt: { type: Date, default: Date.now },
});

KycSchema.pre('save', function(next) {
    this.updatedAt = Date.now();
    next();
});

const Kyc = mongoose.model('Kyc', KycSchema);
module.exports = Kyc;
