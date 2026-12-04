import api from "./api";

export const getUserProfile = async () => {
  const response = await api.get("/api/users/profile");
  return response.data;
};

export const updateUserProfile = async (name) => {
  const response = await api.put("/api/users/profile", {
    name,
  });

  return response.data;
};
