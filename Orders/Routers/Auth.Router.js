const express = require('express');
const router = express.Router();
const validateUserInput = require('../Middlewares/UserInputValidationMiddleware');
const { register, login } = require('../Controllers/AuthController');
router.post('/register',validateUserInput,register);
router.post('/login',login);
module.exports = router;