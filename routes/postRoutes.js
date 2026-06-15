const express = require("express");
const router = express.Router();

const authMiddleware = require("../middleware/authMiddleware");
const postController = require("../controllers/postController");

// Create Post
router.post("/", authMiddleware, postController.createPost);

// Get All Posts
router.get("/", postController.getPosts);

// Like Post
router.put("/like/:id", authMiddleware, postController.likePost);

// Unlike Post
router.put("/unlike/:id", authMiddleware, postController.unlikePost);

// Comment on Post
router.post("/comment/:id", authMiddleware, postController.commentPost);

router.put("/:id", authMiddleware, postController.updatePost);

router.delete("/:id", authMiddleware, postController.deletePost);

router.delete(
  "/comment/:postId/:commentId",
  authMiddleware,
  postController.deleteComment
);

const upload = require("../middleware/upload");

router.post(
  "/upload/:id",
  authMiddleware,
  upload.single("image"),
  postController.uploadPostImage
);

module.exports = router;