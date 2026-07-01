const Post = require("../models/Post");
const uploadToCloudinary = require("../utils/uploadToCloudinary");
const { getIO } = require("../sockets");


// Create Post

const createPost = async (req, res, next) => {
  try {
    const { caption } = req.body;

    let imageUrl = "";

    // Upload image if provided
    if (req.file) {
      const result = await uploadToCloudinary(req.file.buffer);
      imageUrl = result.secure_url;
    }

    const post = await Post.create({
      author: req.user._id,
      caption,
      image: imageUrl,
    });

    await post.populate(
      "author",
      "_id username fullName profilePicture"
    );

    // Broadcast newly created post
    const io = getIO();

    if (io) {
      io.emit("post-created", post);
    }

    return res.status(201).json({
      success: true,
      message: "Post created successfully",
      post,
    });
  } catch (error) {
    next(error);
  }
};


// Get All Posts

const getPosts = async (req, res, next) => {
  try {
    const posts = await Post.find()
      .populate(
        "author",
        "_id username fullName profilePicture"
      )
      .sort({ createdAt: -1 });

    return res.status(200).json({
      success: true,
      count: posts.length,
      posts,
    });
  } catch (error) {
    next(error);
  }
};


// Get Single Post

const getPost = async (req, res, next) => {
  try {
    const post = await Post.findById(req.params.id).populate(
      "author",
      "_id username fullName profilePicture"
    );

    if (!post) {
      return res.status(404).json({
        success: false,
        message: "Post not found",
      });
    }

    return res.status(200).json({
      success: true,
      post,
    });
  } catch (error) {
    next(error);
  }
};


// Update Post

const updatePost = async (req, res, next) => {
  try {
    const { caption } = req.body;

    const post = await Post.findById(req.params.id);

    if (!post) {
      return res.status(404).json({
        success: false,
        message: "Post not found",
      });
    }

    if (
      post.author.toString() !== req.user._id.toString()
    ) {
      return res.status(403).json({
        success: false,
        message: "Unauthorized",
      });
    }

    if (caption !== undefined) {
      post.caption = caption;
    }

    await post.save();

    await post.populate(
      "author",
      "_id username fullName profilePicture"
    );

    return res.status(200).json({
      success: true,
      message: "Post updated successfully",
      post,
    });
  } catch (error) {
    next(error);
  }
};


// Delete Post

const deletePost = async (req, res, next) => {
  try {
    const post = await Post.findById(req.params.id);

    if (!post) {
      return res.status(404).json({
        success: false,
        message: "Post not found",
      });
    }

    if (
      post.author.toString() !== req.user._id.toString()
    ) {
      return res.status(403).json({
        success: false,
        message: "Unauthorized",
      });
    }

    await post.deleteOne();

    return res.status(200).json({
      success: true,
      message: "Post deleted successfully",
    });
  } catch (error) {
    next(error);
  }
};


// Like / Unlike Post

const toggleLike = async (req, res, next) => {
  try {
    const post = await Post.findById(req.params.id).populate(
      "author",
      "_id username fullName profilePicture"
    );

    if (!post) {
      return res.status(404).json({
        success: false,
        message: "Post not found",
      });
    }

    const userId = req.user._id.toString();

    const alreadyLiked = post.likes.some(
      (id) => id.toString() === userId
    );

    const io = getIO();

    if (alreadyLiked) {
      post.likes = post.likes.filter(
        (id) => id.toString() !== userId
      );

      await post.save();

      if (io) {
        io.to(`post-${post._id}`).emit("post-liked", {
          postId: post._id,
          likes: post.likes.length,
        });
      }

      return res.status(200).json({
        success: true,
        message: "Post unliked",
        likes: post.likes.length,
      });
    }

    post.likes.push(req.user._id);

    await post.save();

    if (io) {
      // Update users currently viewing the post
      io.to(`post-${post._id}`).emit("post-liked", {
        postId: post._id,
        likes: post.likes.length,
      });

      // Notify the post owner (don't notify yourself)
      if (
        post.author &&
        post.author._id.toString() !== userId
      ) {
        io.to(`user-${post.author._id}`).emit(
          "notification",
          {
            type: "like",
            message: `${req.user.username} liked your post`,
            postId: post._id,
          }
        );
      }
    }

    return res.status(200).json({
      success: true,
      message: "Post liked",
      likes: post.likes.length,
    });
  } catch (error) {
    next(error);
  }
};

module.exports = {
  createPost,
  getPosts,
  getPost,
  updatePost,
  deletePost,
  toggleLike,
};