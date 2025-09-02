const Alert = require('../models/alertModel');

const createAlert = async (req, res) => {
    try {
        const { alertType, asset, threshold, notificationMethod } = req.body;
        const alert = new Alert({ userId: req.user.id, alertType, asset, threshold, notificationMethod });
        await alert.save();
        res.json(alert);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};

module.exports = { createAlert };
