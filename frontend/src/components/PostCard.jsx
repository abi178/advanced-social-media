import { useState } from "react";
import {
  FaHeart,
  FaTrash,
  FaEdit,
  FaSave,
  FaTimes,
} from "react-icons/fa";
import toast from "react-hot-toast";

import {
  likePost,
  deletePost,
  updatePost,
} from "../services/postService";

import { useAuth } from "../context/AuthContext";

import CommentSection from "./CommentSection";

function PostCard({ post, refreshPosts }) {
  const { user } = useAuth();

  const [editing, setEditing] = useState(false);
  const [caption, setCaption] = useState(post.caption || "");

  const isOwner =
    user &&
    post.author &&
    (user.id === post.author._id ||
      user._id === post.author._id);

  // ==========================
  // Like
  // ==========================
  const handleLike = async () => {
    try {
      await likePost(post._id);
      refreshPosts();
    } catch (error) {
      toast.error(
        error.response?.data?.message ||
          "Unable to like post"
      );
    }
  };

  // ==========================
  // Delete
  // ==========================
  const handleDelete = async () => {
    if (
      !window.confirm(
        "Are you sure you want to delete this post?"
      )
    )
      return;

    try {
      await deletePost(post._id);

      toast.success("Post deleted");

      refreshPosts();
    } catch (error) {
      toast.error(
        error.response?.data?.message ||
          "Unable to delete post"
      );
    }
  };

  // ==========================
  // Update
  // ==========================
  const handleUpdate = async () => {
    if (!caption.trim()) {
      return toast.error(
        "Caption cannot be empty"
      );
    }

    try {
      await updatePost(post._id, {
        caption,
      });

      toast.success("Post updated");

      setEditing(false);

      refreshPosts();
    } catch (error) {
      toast.error(
        error.response?.data?.message ||
          "Unable to update post"
      );
    }
  };

  return (
    <div className="post-card">
      {/* ================= Header ================= */}

      <div className="post-header">
        <div className="post-user">
          <div>
            <h3>{post.author?.username}</h3>

            <span className="post-time">
              {new Date(post.createdAt).toLocaleString()}
            </span>
          </div>
        </div>

        {isOwner && (
          <div className="post-actions">
            {!editing ? (
              <>
                <button
                  className="edit-btn"
                  onClick={() =>
                    setEditing(true)
                  }
                  title="Edit Post"
                >
                  <FaEdit />
                </button>

                <button
                  className="delete-btn"
                  onClick={handleDelete}
                  title="Delete Post"
                >
                  <FaTrash />
                </button>
              </>
            ) : (
              <>
                <button
                  className="save-btn"
                  onClick={handleUpdate}
                  title="Save"
                >
                  <FaSave />
                </button>

                <button
                  className="cancel-btn"
                  onClick={() => {
                    setCaption(post.caption);
                    setEditing(false);
                  }}
                  title="Cancel"
                >
                  <FaTimes />
                </button>
              </>
            )}
          </div>
        )}
      </div>

      {/* ================= Caption ================= */}

      {editing ? (
        <textarea
          rows={4}
          className="edit-caption"
          value={caption}
          onChange={(e) =>
            setCaption(e.target.value)
          }
        />
      ) : (
        post.caption && (
          <p className="post-caption">
            {post.caption}
          </p>
        )
      )}

      {/* ================= Image ================= */}

      {post.image && (
        <img
          src={post.image}
          alt="Post"
          className="post-image"
        />
      )}

      {/* ================= Footer ================= */}

      <div className="post-footer">
        <button
          className="like-btn"
          onClick={handleLike}
        >
          <FaHeart />

          <span>
            {post.likes?.length || 0} Likes
          </span>
        </button>
      </div>

      {/* ================= Comments ================= */}

      <CommentSection postId={post._id} />
    </div>
  );
}

export default PostCard;