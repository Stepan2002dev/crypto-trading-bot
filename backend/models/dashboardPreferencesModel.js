const mongoose = require('mongoose');

const DashboardPreferencesSchema = new mongoose.Schema({
    userId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
    layout: { type: Object, default: {} }, // Stores the layout configuration (e.g., widget positions)
});

const DashboardPreferences = mongoose.model('DashboardPreferences', DashboardPreferencesSchema);
module.exports = DashboardPreferences;
