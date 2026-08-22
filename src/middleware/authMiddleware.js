const jwt = require("jsonwebtoken");
const Staff = require("../models/staffModel");
const authMiddleware = async (req,res,next) => {
  const token = req.cookies.token;
  if (!token) {
    return res.status(401).json({success: false, message: "unauthorized" });
  }
  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    const staff = await Staff.findById(decoded.id);
    if (!staff) {
      return res.status(401).json({success: false, message: "unauthorized" });
    }
    req.user = staff;
    next();
  } catch (error) {
    return res.status(401).json({success: false, message: "unauthorized" });
  }
};
    
module.exports = authMiddleware;