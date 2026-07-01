import api from "./api";


// Register

export const register = async (userData) => {
  const response = await api.post("/auth/register", userData);

  return response.data;
};


// Login

export const login = async (credentials) => {
  const response = await api.post("/auth/login", credentials);

  // Save token
  if (response.data.accessToken) {
    localStorage.setItem("token", response.data.accessToken);
  }

  return response.data;
};


// Get Logged-in User

export const getCurrentUser = async () => {
  const response = await api.get("/auth/me");

  return response.data;
};


// Logout

export const logout = () => {
  localStorage.removeItem("token");
};