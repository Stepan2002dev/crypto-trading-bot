const User = require('../models/userModel');

const addIPToWhitelist = async (req, res) => {
    const { ip } = req.body;
    const user = await User.findById(req.user.id);

    if (!user.allowedIPs.includes(ip)) {
        user.allowedIPs.push(ip);
        await user.save();
    }

    res.json({ allowedIPs: user.allowedIPs });
};

const removeIPFromWhitelist = async (req, res) => {
    const { ip } = req.body;
    const user = await User.findById(req.user.id);

    user.allowedIPs = user.allowedIPs.filter(allowedIP => allowedIP !== ip);
    await user.save();

    res.json({ allowedIPs: user.allowedIPs });
};

module.exports = { addIPToWhitelist, removeIPFromWhitelist };
