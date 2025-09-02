const Alert = require('../models/alertModel');
const axios = require('axios');
const nodemailer = require('nodemailer');

const checkAlerts = async () => {
    const activeAlerts = await Alert.find({ status: 'active' });

    for (const alert of activeAlerts) {
        let shouldTrigger = false;

        if (alert.alertType === 'price') {
            // Fetch current price from the API
            const response = await axios.get(`${process.env.PRICE_API_URL}/${alert.asset}`);
            const currentPrice = response.data.price;

            if (currentPrice >= alert.threshold) {
                shouldTrigger = true;
            }
        }

        if (shouldTrigger) {
            alert.status = 'triggered';
            await alert.save();

            if (alert.notificationMethod === 'email') {
                sendEmailNotification(alert.userId, `Alert triggered for ${alert.asset}`);
            } else if (alert.notificationMethod === 'sms') {
                sendSMSNotification(alert.userId, `Alert triggered for ${alert.asset}`);
            }
            // Implement in-app notification logic as needed
        }
    }
};

const sendEmailNotification = async (userId, message) => {
    const user = await User.findById(userId);
    const transporter = nodemailer.createTransport({
        service: process.env.EMAIL_SERVICE,
        auth: {
            user: process.env.EMAIL_USERNAME,
            pass: process.env.EMAIL_PASSWORD,
        },
    });

    const mailOptions = {
        from: process.env.EMAIL_USERNAME,
        to: user.email,
        subject: 'Alert Notification',
        text: message,
    };

    await transporter.sendMail(mailOptions);
};

const sendSMSNotification = async (userId, message) => {
    // Implement SMS sending logic using the SMS API key
    const smsApiKey = process.env.SMS_API_KEY;
    // Your SMS sending logic here
};

module.exports = { checkAlerts };
