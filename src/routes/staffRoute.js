const express = require("express");
const router = express.Router();
const { register, login } = require("../controllers/staffController");
const authMiddleware = require("../middleware/authMiddleware");

router.post("/staff/register", register);
router.post("/staff/login", login);
router.get("/staff/me", authMiddleware, (req, res) => {
  res.json({ success: true, user: req.user });
});

module.exports = router;