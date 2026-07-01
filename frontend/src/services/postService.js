import api from "./api";


// Create Post

export const createPost = async (postData) => {
  const formData = new FormData();

  formData.append("caption", postData.caption);

  if (postData.image) {
    formData.append("image", postData.image);
  }

  const response = await api.post("/posts", formData, {
    headers: {
      "Content-Type": "multipart/form-data",
    },
  });

  return response.data;
};


// Get All Posts

export const getAllPosts = async () => {
  const response = await api.get("/posts");

  return response.data;
};


// Get Single Post

export const getPost = async (id) => {
  const response = await api.get(`/posts/${id}`);

  return response.data;
};


// Like / Unlike Post

export const likePost = async (id) => {
  const response = await api.put(`/posts/${id}/like`);

  return response.data;
};


// Delete Post

export const deletePost = async (id) => {
  const response = await api.delete(`/posts/${id}`);

  return response.data;
};


// Update Post

export const updatePost = async (id, formData) => {
  const response = await api.put(`/posts/${id}`, formData);

  return response.data;
};