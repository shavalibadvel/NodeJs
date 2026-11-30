const express = require('express');
const OrdersRouter = require('./Routers/OrdersRouter.js');
const server = express();
const PORT=8036;
const connectToDb = require('./DBConnection.js');

connectToDb();
server.use(express.json());
server.use("/api/v1/orders", OrdersRouter);
server.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
});