import { useEffect, useMemo, useState } from "react";
import {
  Activity,
  AlertCircle,
  BarChart3,
  CheckCircle2,
  Clock,
  RefreshCw,
  TrendingUp,
  XCircle,
} from "lucide-react";

import {
  ResponsiveContainer,
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  BarChart,
  Bar,
} from "recharts";

import { getMyApis } from "../services/apiService";

import {
  getAnalyticsOverview,
  getAnalyticsLogs,
  getApiLogs,
  getDailyAnalytics,
  getTopApis,
} from "../services/analyticsService";

const formatNumber = (value) => Number(value || 0).toLocaleString("en-IN");

const formatDate = (date) => {
  if (!date) return "-";

  return new Date(date).toLocaleDateString("en-IN", {
    day: "2-digit",
    month: "short",
  });
};

const formatDateTime = (date) => {
  if (!date) return "-";

  return new Date(date).toLocaleString("en-IN", {
    day: "2-digit",
    month: "short",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  });
};

const getStatusColor = (status) => {
  if (status >= 200 && status < 300) {
    return "text-emerald-400 bg-emerald-500/10";
  }

  if (status === 429) {
    return "text-amber-400 bg-amber-500/10";
  }

  return "text-red-400 bg-red-500/10";
};

export default function AnalyticsPage() {
  const [overview, setOverview] = useState(null);
  const [dailyData, setDailyData] = useState([]);
  const [topApis, setTopApis] = useState([]);
  const [logs, setLogs] = useState([]);
  const [apis, setApis] = useState([]);

  const [selectedApiId, setSelectedApiId] = useState("all");

  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const fetchAnalytics = async () => {
    try {
      setLoading(true);
      setError("");

      const [
        overviewResponse,
        dailyResponse,
        topApisResponse,
        logsResponse,
        apisResponse,
      ] = await Promise.all([
        getAnalyticsOverview(),
        getDailyAnalytics(),
        getTopApis(),
        getAnalyticsLogs(),
        getMyApis(),
      ]);

      setOverview(overviewResponse);
      setDailyData(Array.isArray(dailyResponse) ? dailyResponse : []);
      setTopApis(Array.isArray(topApisResponse) ? topApisResponse : []);
      setLogs(Array.isArray(logsResponse) ? logsResponse : []);
      setApis(Array.isArray(apisResponse?.data) ? apisResponse.data : []);
    } catch (err) {
      setError(
        err.response?.data?.message ||
          err.message ||
          "Failed to load analytics.",
      );
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchAnalytics();
  }, []);

  const fetchFilteredLogs = async (apiId) => {
    try {
      setError("");

      if (apiId === "all") {
        const response = await getAnalyticsLogs();
        setLogs(Array.isArray(response) ? response : []);
      } else {
        const response = await getApiLogs(apiId);
        setLogs(Array.isArray(response) ? response : []);
      }
    } catch (err) {
      setError(
        err.response?.data?.message ||
          err.message ||
          "Failed to filter request logs.",
      );
    }
  };

  const handleApiFilter = (e) => {
    const apiId = e.target.value;
    setSelectedApiId(apiId);
    fetchFilteredLogs(apiId);
  };

  const errorRate =
    overview?.totalRequests > 0
      ? ((overview.failedRequests / overview.totalRequests) * 100).toFixed(2)
      : "0.00";

  const stats = [
    {
      title: "Total Requests",
      value: formatNumber(overview?.totalRequests),
      icon: Activity,
      color: "text-purple-400",
      description: "Total API requests",
    },
    {
      title: "Successful Requests",
      value: formatNumber(overview?.successfulRequests),
      icon: CheckCircle2,
      color: "text-emerald-400",
      description: "2xx responses",
    },
    {
      title: "Failed Requests",
      value: formatNumber(overview?.failedRequests),
      icon: XCircle,
      color: "text-red-400",
      description: "4xx and 5xx responses",
    },
    {
      title: "Avg Response Time",
      value: `${Number(overview?.averageResponseTimeMs || 0).toFixed(2)} ms`,
      icon: Clock,
      color: "text-amber-400",
      description: "Average API response",
    },
    {
      title: "Error Rate",
      value: `${errorRate}%`,
      icon: TrendingUp,
      color: "text-pink-400",
      description: "Failed request percentage",
    },
  ];

  const selectedApiName = useMemo(() => {
    if (selectedApiId === "all") return "All APIs";

    return (
      apis.find((item) => String(item.apiId) === selectedApiId)?.apiName ||
      "Selected API"
    );
  }, [apis, selectedApiId]);

  if (loading) {
    return (
      <div className="flex min-h-[400px] items-center justify-center text-purple-400">
        <RefreshCw className="mr-3 animate-spin" size={22} />
        Loading analytics...
      </div>
    );
  }

  return (
    <div className="space-y-7 text-white">
      {/* Header */}
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <div className="mb-2 flex items-center gap-2 text-sm text-purple-400">
            <BarChart3 size={17} />
            Performance Insights
          </div>

          <h1 className="text-2xl font-bold sm:text-3xl">Usage Analytics</h1>

          <p className="mt-2 text-sm text-[#9693A5]">
            Monitor API traffic, performance and request activity.
          </p>
        </div>

        <button
          onClick={fetchAnalytics}
          disabled={loading}
          className="flex items-center justify-center gap-2 rounded-xl border border-[#393047] bg-[#15121F] px-4 py-3 text-sm text-gray-300 transition hover:border-purple-500 hover:text-purple-300"
        >
          <RefreshCw size={17} />
          Refresh Data
        </button>
      </div>

      {/* Error */}
      {error && (
        <div className="flex items-center gap-3 rounded-xl border border-red-500/20 bg-red-500/10 p-4 text-sm text-red-400">
          <AlertCircle size={19} />
          {error}
        </div>
      )}

      {/* Overview Cards */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-5">
        {stats.map((stat) => {
          const Icon = stat.icon;

          return (
            <div
              key={stat.title}
              className="rounded-2xl border border-[#29213A] bg-[#15121F] p-5 transition hover:border-purple-500/40"
            >
              <div className="flex items-center justify-between">
                <span className="text-sm text-gray-400">{stat.title}</span>

                <Icon size={21} className={stat.color} />
              </div>

              <p className="mt-4 text-2xl font-bold">{stat.value}</p>

              <p className="mt-1 text-xs text-gray-500">{stat.description}</p>
            </div>
          );
        })}
      </div>

      {/* Charts */}
      <div className="grid grid-cols-1 gap-5 xl:grid-cols-3">
        {/* Daily Traffic */}
        <div className="rounded-2xl border border-[#29213A] bg-[#15121F] p-5 xl:col-span-2">
          <div className="mb-6">
            <h2 className="font-semibold">Daily API Traffic</h2>
            <p className="mt-1 text-xs text-gray-500">
              Number of requests received each day.
            </p>
          </div>

          {dailyData.length === 0 ? (
            <div className="flex h-[280px] items-center justify-center text-sm text-gray-500">
              No traffic data available.
            </div>
          ) : (
            <ResponsiveContainer width="100%" height={280}>
              <AreaChart data={dailyData}>
                <defs>
                  <linearGradient
                    id="trafficGradient"
                    x1="0"
                    y1="0"
                    x2="0"
                    y2="1"
                  >
                    <stop offset="5%" stopColor="#8B5CF6" stopOpacity={0.35} />
                    <stop offset="95%" stopColor="#8B5CF6" stopOpacity={0} />
                  </linearGradient>
                </defs>

                <CartesianGrid stroke="#29213A" strokeDasharray="3 3" />

                <XAxis
                  dataKey="date"
                  tickFormatter={formatDate}
                  stroke="#9693A5"
                  fontSize={11}
                />

                <YAxis stroke="#9693A5" fontSize={11} />

                <Tooltip
                  contentStyle={{
                    background: "#15121F",
                    border: "1px solid #393047",
                    borderRadius: "10px",
                    color: "#fff",
                  }}
                />

                <Area
                  type="monotone"
                  dataKey="totalRequests"
                  stroke="#8B5CF6"
                  strokeWidth={3}
                  fill="url(#trafficGradient)"
                />
              </AreaChart>
            </ResponsiveContainer>
          )}
        </div>

        {/* Top APIs */}
        <div className="rounded-2xl border border-[#29213A] bg-[#15121F] p-5">
          <h2 className="font-semibold">Top APIs</h2>

          <p className="mt-1 text-xs text-gray-500">
            Most frequently used APIs.
          </p>

          {topApis.length === 0 ? (
            <div className="flex h-[280px] items-center justify-center text-sm text-gray-500">
              No API data available.
            </div>
          ) : (
            <ResponsiveContainer width="100%" height={280}>
              <BarChart
                data={topApis}
                layout="vertical"
                margin={{ left: 0, right: 15 }}
              >
                <CartesianGrid stroke="#29213A" strokeDasharray="3 3" />

                <XAxis type="number" stroke="#9693A5" fontSize={11} />

                <YAxis
                  type="category"
                  dataKey="apiName"
                  width={100}
                  stroke="#9693A5"
                  fontSize={10}
                />

                <Tooltip
                  contentStyle={{
                    background: "#15121F",
                    border: "1px solid #393047",
                    borderRadius: "10px",
                  }}
                />

                <Bar
                  dataKey="totalRequests"
                  fill="#8B5CF6"
                  radius={[0, 5, 5, 0]}
                />
              </BarChart>
            </ResponsiveContainer>
          )}
        </div>
      </div>

      {/* Recent Request Logs */}
      <div className="overflow-hidden rounded-2xl border border-[#29213A] bg-[#15121F]">
        <div className="flex flex-col justify-between gap-4 border-b border-[#29213A] p-5 sm:flex-row sm:items-center">
          <div>
            <h2 className="font-semibold">Recent Request Logs</h2>

            <p className="mt-1 text-xs text-gray-500">
              Showing activity for {selectedApiName}.
            </p>
          </div>

          <select
            value={selectedApiId}
            onChange={handleApiFilter}
            className="rounded-lg border border-[#393047] bg-[#0D0B14] px-4 py-2.5 text-sm text-gray-300 outline-none focus:border-purple-500"
          >
            <option value="all">All APIs</option>

            {apis.map((item) => (
              <option key={item.apiId} value={item.apiId}>
                {item.apiName}
              </option>
            ))}
          </select>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full min-w-[850px] text-left">
            <thead className="bg-[#0D0B14] text-xs uppercase text-gray-500">
              <tr>
                <th className="px-5 py-4">Request</th>
                <th className="px-5 py-4">Method</th>
                <th className="px-5 py-4">Status</th>
                <th className="px-5 py-4">Response Time</th>
                <th className="px-5 py-4">Request Time</th>
              </tr>
            </thead>

            <tbody className="divide-y divide-[#29213A]">
              {logs.length === 0 ? (
                <tr>
                  <td colSpan="5" className="py-12 text-center text-gray-500">
                    No request logs found.
                  </td>
                </tr>
              ) : (
                logs.map((log) => (
                  <tr
                    key={log.usageId}
                    className="transition hover:bg-white/[0.02]"
                  >
                    <td className="px-5 py-4">
                      <div className="font-medium text-gray-200">
                        {log.endpoint}
                      </div>

                      <div className="mt-1 text-xs text-gray-500">
                        API ID: {log.apiId}
                      </div>
                    </td>

                    <td className="px-5 py-4">
                      <span className="rounded-md bg-purple-500/10 px-2.5 py-1 text-xs font-medium text-purple-300">
                        {log.httpMethod}
                      </span>
                    </td>

                    <td className="px-5 py-4">
                      <span
                        className={`rounded-md px-2.5 py-1 text-xs font-semibold ${getStatusColor(log.statusCode)}`}
                      >
                        {log.statusCode}
                      </span>
                    </td>

                    <td className="px-5 py-4 text-sm text-gray-300">
                      {log.responseTimeMs} ms
                    </td>

                    <td className="px-5 py-4 text-sm text-gray-400">
                      {formatDateTime(log.requestTime)}
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>

        <div className="border-t border-[#29213A] px-5 py-4 text-xs text-gray-500">
          Showing {logs.length} request logs (maximum 100).
        </div>
      </div>
    </div>
  );
}
