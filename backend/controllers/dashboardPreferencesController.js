const DashboardPreferences = require('../models/dashboardPreferencesModel');

const savePreferences = async (req, res) => {
    try {
        const { layout } = req.body;
        const preferences = await DashboardPreferences.findOneAndUpdate(
            { userId: req.user.id },
            { layout },
            { new: true, upsert: true }
        );
        res.json(preferences);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};

const getPreferences = async (req, res) => {
    try {
        const preferences = await DashboardPreferences.findOne({ userId: req.user.id });
        res.json(preferences);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};

module.exports = { savePreferences, getPreferences };
