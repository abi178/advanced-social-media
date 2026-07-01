import { useEffect, useState } from "react";
import toast from "react-hot-toast";
import {
  getComments,
  addComment,
  deleteComment,
  updateComment,
} from "../services/commentService";
import { useAuth } from "../context/AuthContext";
import {
  FaTrash,
  FaEdit,
  FaSave,
  FaTimes,
} from "react-icons/fa";

function CommentSection({ postId }) {
  const { user } = useAuth();

  const [comments, setComments] = useState([]);
  const [text, setText] = useState("");

  const [editingId, setEditingId] = useState(null);
  const [editText, setEditText] = useState("");

  const loadComments = async () => {
    try {
      const data = await getComments(postId);
      setComments(data.comments);
    } catch (err) {
      console.log(err);
    }
  };

  useEffect(() => {
    loadComments();
  }, [postId]);

  const handleAdd = async () => {
    if (!text.trim()) {
      return toast.error("Comment cannot be empty");
    }

    try {
      await addComment(postId, text);

      setText("");

      loadComments();
    } catch (err) {
      toast.error("Unable to add comment");
    }
  };

  const handleDelete = async (id) => {
    try {
      await deleteComment(id);

      toast.success("Comment deleted");

      loadComments();
    } catch (err) {
      toast.error("Delete failed");
    }
  };

  const handleUpdate = async (id) => {

    if (!editText.trim()) {
      return toast.error("Comment cannot be empty");
    }
    
    try {
      await updateComment(id, editText);

      toast.success("Comment updated");

      setEditingId(null);

      loadComments();
    } catch (err) {
      toast.error("Update failed");
    }
  };

  return (
    <div className="comment-section">

      <h4>Comments</h4>

      {comments.map((comment) => (
        <div
          className="comment-card"
          key={comment._id}
        >
          <strong>{comment.author.username}</strong>

          {editingId === comment._id ? (
            <>
              <textarea
                value={editText}
                onChange={(e) =>
                  setEditText(e.target.value)
                }
              />

              <div className="comment-buttons">
                <button
                  className="save-btn"
                  onClick={() =>
                    handleUpdate(comment._id)
                  }
                >
                  <FaSave />
                </button>

                <button
                  className="cancel-btn"
                  onClick={() =>
                    setEditingId(null)
                  }
                >
                  <FaTimes />
                </button>
              </div>
            </>
          ) : (
            <>
              <p>{comment.text}</p>

              {(user?._id === comment.author._id ||
                user?.id === comment.author._id) && (
                <div className="comment-buttons">

                  <button
                    className="edit-btn"
                    onClick={() => {
                      setEditingId(comment._id);
                      setEditText(comment.text);
                    }}
                  >
                    <FaEdit />
                  </button>

                  <button
                    className="delete-btn"
                    onClick={() =>
                      handleDelete(comment._id)
                    }
                  >
                    <FaTrash />
                  </button>

                </div>
              )}
            </>
          )}
        </div>
      ))}

      <div className="add-comment">

        <input
          type="text"
          placeholder="Write a comment..."
          value={text}
          onChange={(e) =>
            setText(e.target.value)
          }
        />

        <button onClick={handleAdd}>
          Post
        </button>

      </div>

    </div>
  );
}

export default CommentSection;