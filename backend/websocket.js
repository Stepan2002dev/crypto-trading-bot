const WebSocket = require('ws');
const Chat = require('./models/chatModel');

const startWebSocketServer = (server) => {
    const wss = new WebSocket.Server({ server });

    wss.on('connection', async (ws) => {
        console.log('New client connected');

        try {
            // Retrieve the last 50 messages from the database and send them to the new client
            const messages = await Chat.find().sort({ timestamp: -1 }).limit(50).exec();
            const formattedMessages = messages.reverse().map(message => ({
                username: message.username,
                content: message.content,
                timestamp: message.timestamp.toLocaleString() // Format the timestamp
            }));
            ws.send(JSON.stringify({ type: 'history', data: formattedMessages }));
        } catch (error) {
            console.error('Error retrieving chat history:', error.message);
        }

        ws.on('message', async (message) => {
            try {
                const parsedMessage = JSON.parse(message);
                const { username, content } = parsedMessage;

                // Save the message to the database
                const chatMessage = new Chat({ username, content });
                await chatMessage.save();

                // Broadcast the message to all clients
                const broadcastMessage = {
                    type: 'newMessage',
                    data: {
                        username: chatMessage.username,
                        content: chatMessage.content,
                        timestamp: chatMessage.timestamp.toLocaleString(), // Format the timestamp
                    },
                };

                wss.clients.forEach((client) => {
                    if (client.readyState === WebSocket.OPEN) {
                        client.send(JSON.stringify(broadcastMessage));
                    }
                });
            } catch (error) {
                console.error('Error processing message:', error.message);
            }
        });

        ws.on('close', () => {
            console.log('Client disconnected');
        });
    });
};

module.exports = { startWebSocketServer };
