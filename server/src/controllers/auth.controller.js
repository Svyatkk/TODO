const authService = require('../services/auth.service');

exports.register = async (req, res) => {
    try {
        const result = await authService.register(req.body);
        return res.json(result);

    } catch (err) {
        return res.status(err.status).json({ message: err.message });
    }
};


exports.login = async (req, res) => {
    try {
        const result = await authService.login(req.body);
        res.json(result);
    } catch (err) {
        res.status(err.status || 500).json({ message: err.message });
    }
};

exports.getProfile = async (req, res) => {
    try {
        const user = await authService.getMe(req.userId);
        res.json(user);
    } catch (err) {
        res.status(err.status || 500).json({ message: err.message });
    }
};