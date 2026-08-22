require("dotenv").config();
const express = require("express");
const app = express();
app.use(express.json());
const connectDB = require("./src/config/db");
connectDB();
const staffRoutes = require("./src/routes/staffRoute");
app.use("/", staffRoutes);
const port = process.env.PORT || 3000;
app.listen(port, () => {
    console.log(`Server running on port ${port}`);
});
console.log("Staff register page is on http://localhost:3000/staff/register");
console.log("Staff login page is on http://localhost:3000/staff/login");
console.log("Staff profile page is on http://localhost:3000/staff/me");
