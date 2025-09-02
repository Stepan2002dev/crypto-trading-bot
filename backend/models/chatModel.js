const mongoose = require('mongoose');

const chatSchema = new mongoose.Schema({
    username: { type: String, required: true },
    content: { type: String, required: true },
    timestamp: { type: Date, default: Date.now } // Ensures a timestamp is created automatically
});

const Chat = mongoose.model('Chat', chatSchema);
module.exports = Chat;
