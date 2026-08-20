const mongoose = require("mongoose");
const dns = require("dns");
dns.setServers(["8.8.8.8", "8.8.4.4"]);
const url ="mongodb+srv://utkarshsuthar55_db_user:SauUxGLaK1iMqACX@cluster0.fedbqib.mongodb.net/Assignment";
const connectDB = async () => {
    await mongoose.connect(url);
    console.log("Database connection established");
};

module.exports = connectDB;