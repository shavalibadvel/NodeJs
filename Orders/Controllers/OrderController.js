const OrderService = require('../Services/OrderService');
async function createOrder(req, res) {
    //res.send('Order creation endpoint is under construction');
    const orderData = req.body;
    try {
        const order = await OrderService.createOrder(orderData);
        return res.status(201).json({ message: 'Order created successfully', order });
    } catch (error) {
        if (error.name === 'ValidationError' || error.code === 11000) {
            return res.status(400).json({ message: 'Validation error', error: error.message });
        } else {
            return res.status(500).json({ message: 'Failed to create order', error: error.message });
        }
    }   
}
module.exports = { createOrder };
