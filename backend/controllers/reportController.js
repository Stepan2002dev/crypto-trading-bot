const { generateReport } = require('../services/reportService');

const createReport = async (req, res) => {
    try {
        const reportPath = await generateReport(req.user.id, req.body.reportType);

        res.download(reportPath, err => {
            if (err) {
                res.status(500).json({ error: 'Failed to download report' });
            }
        });
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};

module.exports = { createReport };
