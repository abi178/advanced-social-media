const express = require("express");

const router = express.Router();

const {
  register,
  login,
  getMe,
  logout,
  refreshAccessToken,
} = require("../controllers/authController");

const { protect } = require("../middleware/authMiddleware");

router.post("/register", register);

router.post("/login", login);

router.get("/me", protect, getMe);

router.post("/logout", logout);

router.post("/refresh", refreshAccessToken);

module.exports = router;