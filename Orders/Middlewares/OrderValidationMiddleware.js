const orderValidator = require('../Validators/OrderValidator');

function validateOrderMiddleware(req, res, next) {
    const { error } = orderValidator.validate(req.body);
    if (error) {
        return res.status(400).json({ message: error.details[0].message });
    }
    next();
}

module.exports = validateOrderMiddleware;