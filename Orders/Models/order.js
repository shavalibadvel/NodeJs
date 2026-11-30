const mongoose = require('mongoose');
const validator = require('validator');
const OrderSchema = mongoose.Schema({
    orderId: {
        type: Number,
        required: true,
        unique: true,
        validate: {
            validator: function (data) {
                return validator.isInt(data.toString());
            },
        message: 'Invalid order ID'
        },
    },
    product_name: {
        type: String,
        required: true,
        trim: true,
        validate: {
            validator: (data) => {
                return validator.isAlphanumeric(data.replace(/\s/g, ''));
            },
            message: 'Product name must be alphanumeric'
        }
    },
    quantity: {
        type: Number,
        required: true,
        min: 1,
        max: 100,
        validate: {
            validator: (data) => {
                return validator.isInt(data.toString(), { min: 1, max: 100 });
            },
            message: 'Quantity must be between 1 and 100'
        }
    },
    price: {
        type: Number,
        required: true,
        min: 0,
        validate: {
            validator: (data) => {
                return validator.isFloat(data.toString(), { min: 0 });
            },
            message: 'Price must be a positive number'
        }
    }
}, { timestamps: true });

const OrderModel = mongoose.model('Order', OrderSchema);
module.exports = OrderModel;