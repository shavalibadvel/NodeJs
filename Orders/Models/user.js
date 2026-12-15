
const mongoose = require('mongoose');
const validator = require('validator');
const userSchema = new mongoose.Schema({
    
    email: {
        type: String,
        required: true,
        unique: true,
        lowercase: true,
        trim: true,
        validate: {
            validator: function (v) {
                return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v);
            },
            message: props => `${props.value} is not a valid email!`
        }
    },
    password: {
        type: String,
        required: true,
        minLength: 8
        
    },
    first_name: {
        type: String,
        required: true
    },
    last_name: {
        type: String,
        required: true

    },
    age: {
        type: Number,
        required: true,
        min: [18, 'Age must be at least 18'],
        max: [100, 'Age must be less than or equal to 100']
    },

    gender: {
        type: String,
        enum: ['male', 'female', 'other'],
        required: true
    }
    
}, { timestamps: true });
const UserModel=mongoose.model('user',userSchema);
module.exports=UserModel;