const express = require("express");

const router = express.Router();

const {
  addComment,
  getComments,
  updateComment,
  deleteComment,
} = require("../controllers/commentController");

const { protect } = require("../middleware/authMiddleware");

router.post("/:postId", protect, addComment);

router.get("/:postId", getComments);

router.put("/:id", protect, updateComment);

router.delete("/:id", protect, deleteComment);

module.exports = router;