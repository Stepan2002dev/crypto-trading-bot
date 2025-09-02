const Order = require('../models/orderModel');
const Portfolio = require('../models/portfolioModel');
const PDFDocument = require('pdfkit');
const fs = require('fs');
const path = require('path');

const generateReport = async (userId, reportType) => {
    const reportsDir = path.join(__dirname, '../reports');

    // Ensure the reports directory exists
    if (!fs.existsSync(reportsDir)) {
        fs.mkdirSync(reportsDir, { recursive: true });
    }

    const doc = new PDFDocument();
    const reportPath = path.join(reportsDir, `report-${userId}.pdf`);
    const writeStream = fs.createWriteStream(reportPath);

    doc.pipe(writeStream);

    if (reportType === 'trade') {
        const orders = await Order.find({ userId, status: 'executed' });
        doc.fontSize(20).text('Trade Activity Report', { align: 'center' });
        doc.moveDown();
        orders.forEach(order => {
            doc.fontSize(12).text(`Asset: ${order.asset}, Amount: ${order.amount}, Type: ${order.orderType}, Date: ${order.createdAt}`);
            doc.moveDown();
        });
    } else if (reportType === 'portfolio') {
        const portfolio = await Portfolio.find({ userId });
        doc.fontSize(20).text('Portfolio Analysis Report', { align: 'center' });
        doc.moveDown();
        portfolio.forEach(asset => {
            doc.fontSize(12).text(`Asset: ${asset.asset}, Balance: ${asset.balance}`);
            doc.moveDown();
        });
    }

    doc.end();

    // Return the path after the file has been fully written
    return new Promise((resolve, reject) => {
        writeStream.on('finish', () => {
            resolve(reportPath);
        });
        writeStream.on('error', (err) => {
            reject(err);
        });
    });
};

module.exports = { generateReport };
