const UserModel = require("../Models/user");

const bcrypt=require('bcrypt');
class UserService {
    static async AddUser(userData) {
        const { email, password, first_name, last_name, age, gender } = userData;
        const newUser = new UserModel({ email, password, first_name, last_name, age, gender });
        return await newUser.save();
    }
    static async registerUser(userData) {
        const { email, password, first_name, last_name, age, gender } = userData;
        const hashedPassword = await this.encryptPassword(password);
        const newUser = new UserModel({ email, password: hashedPassword, first_name, last_name, age, gender });
        return await newUser.save();
    }
    //encrypt method for password
    static async encryptPassword(password) {
        const salt=10;
        const hashedPassword=await bcrypt.hash(password,salt);
        return hashedPassword;
    }
    static async loginUser(loginData) {
        const { email, password } = loginData;
        try{
            const user = await UserModel.findOne({ email: email });

            if (!user) {
                throw new Error("User not found");
            }
            const isMatch = await bcrypt.compare(password, user.password);
            if (!isMatch) {
                throw new Error("Invalid password");
            }
            return user;
        } catch (error) {
            throw new Error("Login failed");
        }
    }
}
module.exports = UserService;
