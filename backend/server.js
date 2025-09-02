const express = require('express');
const dotenv = require('dotenv');
const mongoose = require('mongoose');
const http = require('http');
const app = require('./app');
const { startWebSocketServer } = require('./websocket');

// Load environment variables
dotenv.config();

const server = http.createServer(app);

// Start WebSocket server if needed
startWebSocketServer(server);

const PORT = process.env.PORT || 5000;

// Connect to MongoDB
mongoose.connect(process.env.MONGO_URI, {
    useNewUrlParser: true,
    useUnifiedTopology: true,
})
.then(() => console.log('Connected to MongoDB'))
.catch(err => {
    console.error('Failed to connect to MongoDB:', err);
    process.exit(1); // Exit the process if DB connection fails
});

// Start the Express server
server.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});
