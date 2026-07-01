import { useState } from "react";
import toast from "react-hot-toast";

import { createPost } from "../services/postService";

function CreatePost({ onPostCreated }) {
  const [caption, setCaption] = useState("");
  const [image, setImage] = useState(null);
  const [preview, setPreview] = useState("");
  const [loading, setLoading] = useState(false);

  const handleImageChange = (e) => {
    const file = e.target.files[0];

    if (!file) return;

    setImage(file);
    setPreview(URL.createObjectURL(file));
  };

  const submitHandler = async (e) => {
    e.preventDefault();

    if (!caption.trim() && !image) {
      return toast.error("Please add a caption or select an image.");
    }

    try {
      setLoading(true);

      await createPost({
        caption,
        image,
      });

      toast.success("Post created successfully!");

      setCaption("");
      setImage(null);
      setPreview("");

      // Reset the file input
      e.target.reset();

      if (onPostCreated) {
        onPostCreated();
      }
    } catch (error) {
      toast.error(
        error.response?.data?.message || "Failed to create post."
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <form className="create-post" onSubmit={submitHandler}>
      <textarea
        rows="4"
        placeholder="What's on your mind?"
        value={caption}
        onChange={(e) => setCaption(e.target.value)}
      />

      <input
        type="file"
        accept="image/*"
        onChange={handleImageChange}
      />

      {preview && (
        <img
          src={preview}
          alt="Preview"
          className="preview-image"
        />
      )}

      <button type="submit" disabled={loading}>
        {loading ? "Posting..." : "Create Post"}
      </button>
    </form>
  );
}

export default CreatePost;