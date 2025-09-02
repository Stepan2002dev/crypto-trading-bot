const AuditLog = require('../models/auditLogModel');

const getAuditLogs = async (req, res) => {
    try {
        const logs = await AuditLog.find({ userId: req.user.id }).sort({ timestamp: -1 });
        console.log('Logs to be returned:', logs); // Check if logs are fetched correctly
        res.json(logs);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};


module.exports = { getAuditLogs };
