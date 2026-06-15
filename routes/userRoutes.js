const express = require("express");
const router = express.Router();

const User = require("../models/User");
const authMiddleware = require("../middleware/authMiddleware");
const userController = require("../controllers/userController");

// Follow User
router.put("/follow/:id", authMiddleware, userController.followUser);

// Unfollow User
router.put("/unfollow/:id", authMiddleware, userController.unfollowUser);

// Get User Profile
router.get("/profile/:id", userController.getProfile);

// Get All Users (temporary testing route)
router.get("/all", async (req, res) => {
  try {
    const users = await User.find().select("_id username email");
    res.json(users);
  } catch (error) {
    res.status(500).json({
      message: error.message
    });
  }
});

module.exports = router;