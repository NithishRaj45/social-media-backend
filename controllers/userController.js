const User = require("../models/User");

// Follow User
exports.followUser = async (req, res) => {
  try {
    const userToFollow = await User.findById(req.params.id);

    if (!userToFollow) {
      return res.status(404).json({
        message: "User not found"
      });
    }

    if (req.user.id === req.params.id) {
      return res.status(400).json({
        message: "You cannot follow yourself"
      });
    }

    const currentUser = await User.findById(req.user.id);

    if (!currentUser.following.includes(req.params.id)) {
      currentUser.following.push(req.params.id);
      userToFollow.followers.push(req.user.id);

      await currentUser.save();
      await userToFollow.save();
    }

    res.status(200).json({
      message: "User followed successfully"
    });

  } catch (error) {
    res.status(500).json({
      message: error.message
    });
  }
};

// Get User Profile
exports.getProfile = async (req, res) => {
  try {
    const user = await User.findById(req.params.id)
      .select("-password")
      .populate("followers", "username email")
      .populate("following", "username email");

    if (!user) {
      return res.status(404).json({
        message: "User not found"
      });
    }

    res.status(200).json({
      username: user.username,
      email: user.email,
      followersCount: user.followers.length,
      followingCount: user.following.length,
      followers: user.followers,
      following: user.following,
      createdAt: user.createdAt
    });

  } catch (error) {
    res.status(500).json({
      message: error.message
    });
  }
};

// Unfollow User
exports.unfollowUser = async (req, res) => {
  try {
    const userToUnfollow = await User.findById(req.params.id);

    if (!userToUnfollow) {
      return res.status(404).json({
        message: "User not found"
      });
    }

    const currentUser = await User.findById(req.user.id);

    currentUser.following = currentUser.following.filter(
      (id) => id.toString() !== req.params.id
    );

    userToUnfollow.followers = userToUnfollow.followers.filter(
      (id) => id.toString() !== req.user.id
    );

    await currentUser.save();
    await userToUnfollow.save();

    res.status(200).json({
      message: "User unfollowed successfully"
    });

  } catch (error) {
    res.status(500).json({
      message: error.message
    });
  }
};