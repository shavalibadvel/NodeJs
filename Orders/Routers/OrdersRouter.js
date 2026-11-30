const express=require('express');
const router=express.Router();
const { createOrder } = require('../Controllers/OrderController.js');
const orderInputValidator = require('../Middlewares/OrderValidationMiddleware.js');
const authorizeUser = require('../Middlewares/AuthorizationMiddleware.js');

// Create a new order
router.post('/createOrder', authorizeUser, orderInputValidator, createOrder);

// Get all orders
// router.get('/', authorizeUser, getAllOrders);

// // Get an order by ID
// router.get('/order/:id', authorizeUser, getOrderById);

// // Update an order by ID
// router.put('/order/:id', authorizeUser, orderInputValidator, updateOrderById);

// // Delete an order by ID
// router.delete('/order/:id', authorizeUser, deleteOrderById);

module.exports = router;
