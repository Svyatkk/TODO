const jwt = require('jsonwebtoken');
const JWT_SECRET = process.env.JWT_SECRET || 'super_secret_key';

module.exports = function authMiddleware(req, res, next) {
    const header = req.headers.authorization;
    console.log('Auth header received:', header);
    if (!header || !header.startsWith('Bearer ')) {
        return res.status(401).json({ message: 'Токен відсутній' });
    }
    try {
        const token = header.split(' ')[1];
        const decoded = jwt.verify(token, JWT_SECRET);
        req.userId = decoded.userId;
        next();
    } catch (err) {
        return res.status(401).json({ message: 'Недійсний токен' });
    }
};
