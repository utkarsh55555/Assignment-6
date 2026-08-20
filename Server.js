require("dotenv").config();
const express = require("express");
const app = express();
app.use(express.json());
const connectDB = require("./src/config/db");
connectDB();
const reviewRoutes = require("./src/routes/reviewRoutes");
app.use("/reviews", reviewRoutes);
const port = process.env.PORT || 3000;
app.listen(port, () => {
    console.log(`Server running on port ${port}`);
});
const { notFound, errorHandler } = require("./src/middlewares/errorHandler");

app.use(notFound);       
app.use(errorHandler);  