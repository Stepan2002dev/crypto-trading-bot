const express = require('express');
const cors = require('cors');

// Route imports
const ipWhitelistRoutes = require('./routes/ipWhitelistRoutes');
const authRoutes = require('./routes/authRoutes');
const tradingRoutes = require('./routes/tradingRoutes');
const portfolioRoutes = require('./routes/portfolioRoutes');
const marketRoutes = require('./routes/marketRoutes');
const performanceRoutes = require('./routes/performanceRoutes');
const strategyRoutes = require('./routes/strategyRoutes');
const orderRoutes = require('./routes/orderRoutes');
const alertRoutes = require('./routes/alertRoutes');
const riskManagementRoutes = require('./routes/riskManagementRoutes');
const analyticsRoutes = require('./routes/analyticsRoutes');
const copyTradeRoutes = require('./routes/copyTradeRoutes');
const marketplaceRoutes = require('./routes/marketplaceRoutes');
const assetRoutes = require('./routes/assetRoutes');
const dashboardPreferencesRoutes = require('./routes/dashboardPreferencesRoutes');
const kycRoutes = require('./routes/kycRoutes');
const apiKeyRoutes = require('./routes/apiKeyRoutes');
const developerApiRoutes = require('./routes/developerApiRoutes');
const webhookRoutes = require('./routes/webhookRoutes');
const reportRoutes = require('./routes/reportRoutes');
const exchangeRoutes = require('./routes/exchangeRoutes');
const auditRoutes = require('./routes/auditRoutes');

const app = express();

app.use(express.json());

// Use the CORS middleware
app.use(cors({
    origin: process.env.CORS_ORIGIN, // Make sure this is set in your .env file
    methods: 'GET,POST,PUT,DELETE',
    credentials: true // if your requests include cookies or authentication headers
}));

// Routes
app.use('/api/ip-whitelist', ipWhitelistRoutes);
app.use('/api/auth', authRoutes);
app.use('/api/trading', tradingRoutes);
app.use('/api/portfolio', portfolioRoutes);
app.use('/api/market', marketRoutes);
app.use('/api/performance', performanceRoutes);
app.use('/api/strategies', strategyRoutes);
app.use('/api/orders', orderRoutes);
app.use('/api/alerts', alertRoutes);
app.use('/api/risk-management', riskManagementRoutes);
app.use('/api/analytics', analyticsRoutes);
app.use('/api/copy-trade', copyTradeRoutes);
app.use('/api/marketplace', marketplaceRoutes);
app.use('/api/assets', assetRoutes);
app.use('/api/dashboard-preferences', dashboardPreferencesRoutes);
app.use('/api/kyc', kycRoutes);
app.use('/api/api-key', apiKeyRoutes);
app.use('/api/developer', developerApiRoutes);
app.use('/api/webhook', webhookRoutes);
app.use('/api/reports', reportRoutes);
app.use('/api/exchange', exchangeRoutes);
app.use('/api/audit-logs', auditRoutes);

module.exports = app;
