const AuditLog = require('../models/auditLogModel');

const logAction = (action) => {
    return async (req, res, next) => {
        console.log(`Logging action: ${action} for user: ${req.user.id}`);
        
        try {
            const log = new AuditLog({
                userId: req.user.id,
                action,
                details: req.body,
            });
            await log.save();
            console.log('Log saved successfully:', log);
        } catch (err) {
            console.error('Failed to save log:', err);
        }

        next();
    };
};




module.exports = { logAction };
