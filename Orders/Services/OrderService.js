const Order=require('../Models/order');
class OrderService {
    static async createOrder(orderData) {
        const { orderId, product_name, quantity, price } = orderData;
        const order = new Order({ orderId, product_name, quantity, price });
        return await order.save();
    }
}
module.exports = OrderService;
