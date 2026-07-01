const express = require("express");

const router = express.Router();

const {
  createPost,
  getPosts,
  getPost,
  updatePost,
  deletePost,
  toggleLike,
} = require("../controllers/postController");

const { protect } = require("../middleware/authMiddleware");

const upload = require("../middleware/upload");
router.post("/", protect,upload.single("image"), createPost);

router.get("/", getPosts);

router.get("/:id", getPost);

router.put("/:id", protect, updatePost);

router.put("/:id/like", protect, toggleLike);

router.delete("/:id", protect, deletePost);

module.exports = router;