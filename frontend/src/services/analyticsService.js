import api from "./api";

// Get overall analytics
export const getAnalyticsOverview = async () => {
  const response = await api.get("/api/analytics/overview");
  return response.data;
};

// Get analytics for a particular API
export const getApiAnalytics = async (apiId) => {
  const response = await api.get(`/api/analytics/${apiId}`);
  return response.data;
};

// Get recent request logs
export const getAnalyticsLogs = async () => {
  const response = await api.get("/api/analytics/logs");
  return response.data;
};

// Get logs for a particular API
export const getApiLogs = async (apiId) => {
  const response = await api.get(`/api/analytics/${apiId}/logs`);
  return response.data;
};

// Get daily request analytics
export const getDailyAnalytics = async () => {
  const response = await api.get("/api/analytics/daily");
  return response.data;
};

// Get top 5 most-used APIs
export const getTopApis = async () => {
  const response = await api.get("/api/analytics/top-apis");
  return response.data;
};
