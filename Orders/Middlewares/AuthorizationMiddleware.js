function authorizeUser(req, res, next) {
    const token = req.headers['Authorization'];
    const password = process.env.AUTH_PASSWORD;
    if (token === password) {
        next();
    } else {
        return res.status(403).json({ message: 'Unauthorized' });
    }
}
module.exports = authorizeUser;
