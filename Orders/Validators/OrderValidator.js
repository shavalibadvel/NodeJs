const joi=require('joi');
const orderSchema=joi.object({
    orderId:joi.number().integer().required(),
    product_name:joi.string().required().pattern(/^[a-zA-Z0-9\s]+$/),
    quantity:joi.number().integer().min(1).max(100).required(),
    price:joi.number().min(0).required()
});

module.exports = orderSchema;
