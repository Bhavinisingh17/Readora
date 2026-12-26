const express = require("express");
const router = express.Router();

const {
  registerUser,
  loginUser,
  getProfile,
} = require("../controller/authController");

const authMiddleware = require("../middleware/middleware");

// Register API - Public
router.post("/register", registerUser);

// Login API - Public
router.post("/login", loginUser);

// Profile API - Protected
router.get("/me", authMiddleware, getProfile);

module.exports = router;