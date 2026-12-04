// Mock responses intentionally resemble REST API payloads.
// Replace these exports with Axios/fetch calls to your Spring Boot backend later.
export const dashboardOverview = {
  success: true,
  data: {
    totalApiCalls: {
      value: "1.24M",
      delta: "+12%",
      trend: "up",
      label: "vs. last month",
    },
    activeApiKeys: {
      value: "48",
      delta: "+3",
      trend: "up",
      label: "vs. last month",
    },
    averageLatency: {
      value: "142 ms",
      delta: "−8%",
      trend: "down-good",
      label: "vs. last month",
    },
    errorRate: {
      value: "0.8%",
      delta: "+0.2%",
      trend: "up-bad",
      label: "vs. last month",
    },
    quota: { used: 72, total: "2M", remaining: "560K" },
    rateLimit: { withinLimit: 92, throttled: 6, blocked: 2 },
    miniMetrics: [
      {
        label: "Total Requests",
        value: "1,248,902",
        change: "+12.8%",
        icon: "activity",
      },
      {
        label: "Unique Consumers",
        value: "8,492",
        change: "+4.2%",
        icon: "users",
      },
      {
        label: "Bandwidth Used",
        value: "284.6 GB",
        change: "+2.1%",
        icon: "database",
      },
      { label: "Keys Revoked", value: "12", change: "−2.4%", icon: "key" },
    ],
  },
};

export const requestSeries = {
  "7D": [
    { label: "Mon", successful: 32, failed: 2 },
    { label: "Tue", successful: 42, failed: 3 },
    { label: "Wed", successful: 38, failed: 2 },
    { label: "Thu", successful: 56, failed: 4 },
    { label: "Fri", successful: 49, failed: 3 },
    { label: "Sat", successful: 65, failed: 2 },
    { label: "Sun", successful: 59, failed: 3 },
  ],
  "30D": [
    { label: "1", successful: 22, failed: 2 },
    { label: "5", successful: 35, failed: 3 },
    { label: "10", successful: 31, failed: 2 },
    { label: "15", successful: 48, failed: 4 },
    { label: "20", successful: 42, failed: 3 },
    { label: "25", successful: 61, failed: 3 },
    { label: "30", successful: 56, failed: 2 },
  ],
  "12M": [
    { label: "Jan", successful: 22, failed: 2 },
    { label: "Feb", successful: 28, failed: 3 },
    { label: "Mar", successful: 35, failed: 2 },
    { label: "Apr", successful: 31, failed: 4 },
    { label: "May", successful: 43, failed: 3 },
    { label: "Jun", successful: 48, failed: 3 },
    { label: "Jul", successful: 42, failed: 2 },
    { label: "Aug", successful: 56, failed: 4 },
    { label: "Sep", successful: 51, failed: 3 },
    { label: "Oct", successful: 62, failed: 2 },
    { label: "Nov", successful: 57, failed: 3 },
    { label: "Dec", successful: 72, failed: 2 },
  ],
};

export const topEndpoints = {
  success: true,
  data: [
    { endpoint: "/api/payments", requests: 82 },
    { endpoint: "/api/users", requests: 69 },
    { endpoint: "/api/orders", requests: 58 },
    { endpoint: "/api/products", requests: 47 },
    { endpoint: "/api/auth", requests: 39 },
    { endpoint: "/api/reports", requests: 32 },
    { endpoint: "/api/search", requests: 25 },
    { endpoint: "/api/health", requests: 18 },
  ],
};

export const recentApiKeys = {
  success: true,
  data: [
    {
      id: 1,
      name: "Payments Service",
      prefix: "am_live_a1b2...",
      status: "Active",
      lastUsed: "2 min ago",
    },
    {
      id: 2,
      name: "Mobile Application",
      prefix: "am_live_c3d4...",
      status: "Active",
      lastUsed: "18 min ago",
    },
    {
      id: 3,
      name: "Analytics Worker",
      prefix: "am_live_e5f6...",
      status: "Active",
      lastUsed: "1 hour ago",
    },
    {
      id: 4,
      name: "Legacy Integration",
      prefix: "am_live_g7h8...",
      status: "Revoked",
      lastUsed: "3 days ago",
    },
    {
      id: 5,
      name: "Partner Sandbox",
      prefix: "am_test_i9j0...",
      status: "Expired",
      lastUsed: "Never",
    },
  ],
  pagination: { page: 1, pageSize: 5, total: 18 },
};

export const recentActivity = {
  success: true,
  data: [
    {
      id: 1,
      type: "key",
      title: "New key generated",
      detail: "Payments Service",
      time: "2 minutes ago",
    },
    {
      id: 2,
      type: "success",
      title: "API endpoint registered",
      detail: "/api/v2/invoices",
      time: "34 minutes ago",
    },
    {
      id: 3,
      type: "warning",
      title: "Rate limit threshold reached",
      detail: "Mobile Application",
      time: "1 hour ago",
    },
    {
      id: 4,
      type: "revoke",
      title: "API key revoked",
      detail: "Legacy Integration",
      time: "3 hours ago",
    },
    {
      id: 5,
      type: "user",
      title: "New team member joined",
      detail: "developer@company.com",
      time: "Yesterday",
    },
  ],
};
