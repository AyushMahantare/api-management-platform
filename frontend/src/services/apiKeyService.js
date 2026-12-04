import api from "./api";

// Generate a new API key
export const generateApiKey = async (apiId, keyData) => {
  const response = await api.post(`/api/apis/${apiId}/keys`, keyData);

  return response.data;
};

// Get all keys belonging to an API
export const getApiKeys = async (apiId) => {
  const response = await api.get(`/api/apis/${apiId}/keys`);

  return response.data;
};

// Deactivate an API key
export const deactivateApiKey = async (apiId, keyId) => {
  const response = await api.put(`/api/apis/${apiId}/keys/${keyId}/deactivate`);

  return response.data;
};

// Activate an API key
export const activateApiKey = async (apiId, keyId) => {
  const response = await api.put(`/api/apis/${apiId}/keys/${keyId}/activate`);

  return response.data;
};

// Permanently revoke an API key
export const revokeApiKey = async (apiId, keyId) => {
  const response = await api.put(`/api/apis/${apiId}/keys/${keyId}/revoke`);

  return response.data;
};
