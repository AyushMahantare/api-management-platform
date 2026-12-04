import api from "./api";

// Get all APIs belonging to the logged-in user
export const getMyApis = async () => {
  const response = await api.get("/api/apis/my-apis");
  return response.data;
};

// Register a new API
export const registerApi = async (apiData) => {
  const response = await api.post("/api/apis/register", apiData);
  return response.data;
};

// Get API details
export const getApiById = async (apiId) => {
  const response = await api.get(`/api/apis/${apiId}`);
  return response.data;
};

// Update an existing API
export const updateApi = async (apiId, apiData) => {
  const response = await api.put(`/api/apis/${apiId}`, apiData);
  return response.data;
};

// Delete an API
export const deleteApi = async (apiId) => {
  const response = await api.delete(`/api/apis/${apiId}`);
  return response.data;
};
