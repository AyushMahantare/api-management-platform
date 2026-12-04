import api from "./api";

export const getRateLimits = async () => {
  const response = await api.get("/api/rate-limits");
  return response.data;
};

export const updateRateLimit = async (apiId, rateLimit) => {
  const response = await api.put(`/api/rate-limits/${apiId}`, {
    rateLimit,
  });

  return response.data;
};
