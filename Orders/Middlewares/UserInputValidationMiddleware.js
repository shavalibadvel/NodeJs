const UserValidator = require('../Validators/UserValidator');
function validateUserInput(req, res, next) {
    const { error } = UserValidator.validate(req.body);
    if (error) {
        return res.status(400).json({ error: error.details[0].message });
    }
    next();
}
module.exports = validateUserInput;