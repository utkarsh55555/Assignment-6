// src/middlewares/errorHandler.js

const errorHandler = (err, req, res, next) => {
  let status = err.statusCode || 500;
  let message = err.message || "Internal server error";

  if (err.name === "ValidationError") {
    status = 400;
    message = `Invalid value for ${Object.keys(err.errors).join(", ")}`;
  }

  if (err.code === 11000) {
    status = 409;
    message = "Duplicate key error";
  }

  if (err.name === "JsonWebTokenError") {
    status = 401;
    message = "Invalid token";
  }
  if (err.name === "TokenExpiredError") {
    status = 401;
    message = "Token expired";
  }

  res.status(status).json({
    success: false,
    message,
    errors: err.errors || []
  });
};

const notFound = (req, res, next) => {
  res.status(404).json({
    success: false,
    message: "Route not found",
    errors: []
  });
};

module.exports = { errorHandler, notFound };
