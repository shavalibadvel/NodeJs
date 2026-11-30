const mongoose = require('mongoose');
const dbConnection=()=> {
    const dbUrl = "mongodb://localhost:27017/";
    const dbName = "orders";
    mongoose.connect(dbUrl + dbName).then(() => {
        console.log("MongoDb connected successfully");
    }).catch((err) => {
        console.log("MongoDb connection failed", err);
    });
}
module.exports = dbConnection;