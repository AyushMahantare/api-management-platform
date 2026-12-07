import api from "./api";

export const registerUser = async (userData) => {
  const response = await api.post("/api/users/register", userData);
  return response.data;
};

export const loginUser = async (credentials) => {
  const response = await api.post("/api/users/login", credentials);

  const token = response.data?.data?.token;

  if (!token) {
    throw new Error("Login response does not contain an authentication token.");
  }

  localStorage.setItem("token", token);

  return response.data;
};

export const logoutUser = () => {
  localStorage.removeItem("token");
};
// Get logged-in user's profile
export const getUserProfile = async () => {
  const response = await api.get("/api/users/profile");
  return response.data;
};
