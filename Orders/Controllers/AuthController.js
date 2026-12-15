const UserService = require('../Services/UserService');
async function register(req, res) {
    try {
        const user = await UserService.registerUser(req.body);
        
        return res.status(201).json({ message: "User registered successfully", data: user });
    } catch (error) {
        return res.status(500).json({ message: "User registration failed", error: error });
    }
}

async function login(req, res) {
    try {
        const user = await UserService.loginUser(req.body);
        return res.status(200).json({ message: "User logged in successfully", data: user });
    } catch (error) {
        return res.status(500).json({ message: "Login failed", error: error });
    }
}

module.exports = {
    register,
    login
};
