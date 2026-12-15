const express = require('express');
const OrdersRouter = require('./Routers/OrdersRouter.js');
const server = express();
const PORT=8036;
const connectToDb = require('./DBConnection.js');
const UserRouter=require('./Routers/UserRouter.js');
const AuthRouter=require('./Routers/Auth.Router.js');
connectToDb();
server.use(express.json());
server.use("/api/v1/orders", OrdersRouter);
// authentication register and login routes
server.use("/api/v1/auth", AuthRouter);
server.use("/api/users", UserRouter);
server.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
});