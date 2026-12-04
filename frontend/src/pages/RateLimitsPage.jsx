import { useEffect, useState } from "react";
import {
  Activity,
  AlertCircle,
  CheckCircle2,
  Clock,
  Gauge,
  RefreshCw,
  ShieldCheck,
  SlidersHorizontal,
  X,
} from "lucide-react";

import { getRateLimits, updateRateLimit } from "../services/rateLimitService";

export default function RateLimitsPage() {
  const [apis, setApis] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  const [selectedApi, setSelectedApi] = useState(null);
  const [newLimit, setNewLimit] = useState("");
  const [updating, setUpdating] = useState(false);

  const fetchRateLimits = async () => {
    try {
      setLoading(true);
      setError("");

      const response = await getRateLimits();

      setApis(Array.isArray(response?.data) ? response.data : []);
    } catch (err) {
      setError(
        err.response?.data?.message ||
          err.message ||
          "Failed to load rate limits.",
      );
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchRateLimits();
  }, []);

  const handleEdit = (api) => {
    setSelectedApi(api);
    setNewLimit(String(api.rateLimit));
    setError("");
    setSuccess("");
  };

  const handleUpdate = async (e) => {
    e.preventDefault();

    const limit = Number(newLimit);

    if (!Number.isInteger(limit) || limit < 1 || limit > 10000) {
      setError("Enter a valid limit between 1 and 10,000.");
      return;
    }

    try {
      setUpdating(true);
      setError("");
      setSuccess("");

      const response = await updateRateLimit(selectedApi.apiId, limit);

      if (!response?.success) {
        throw new Error(response?.message || "Failed to update rate limit.");
      }

      setSuccess(
        `${selectedApi.apiName} rate limit updated to ${limit} requests/minute.`,
      );

      setSelectedApi(null);
      await fetchRateLimits();
    } catch (err) {
      setError(
        err.response?.data?.message ||
          err.message ||
          "Unable to update rate limit.",
      );
    } finally {
      setUpdating(false);
    }
  };

  const totalApis = apis.length;

  const totalConfiguredLimit = apis.reduce(
    (total, api) => total + Number(api.rateLimit || 0),
    0,
  );

  const averageLimit =
    totalApis > 0 ? Math.round(totalConfiguredLimit / totalApis) : 0;

  if (loading) {
    return (
      <div className="flex min-h-[400px] items-center justify-center text-purple-400">
        <RefreshCw className="mr-3 animate-spin" size={22} />
        Loading rate limits...
      </div>
    );
  }

  return (
    <div className="space-y-7 text-white">
      {/* Header */}
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <div className="mb-2 flex items-center gap-2 text-sm text-purple-400">
            <Gauge size={17} />
            API Traffic Control
          </div>

          <h1 className="text-2xl font-bold sm:text-3xl">Rate Limits</h1>

          <p className="mt-2 text-sm text-[#9693A5]">
            Configure request limits to control API traffic and prevent
            excessive usage.
          </p>
        </div>

        <button
          onClick={fetchRateLimits}
          className="flex items-center justify-center gap-2 rounded-xl border border-[#393047] bg-[#15121F] px-4 py-3 text-sm text-gray-300 transition hover:border-purple-500 hover:text-purple-300"
        >
          <RefreshCw size={17} />
          Refresh Data
        </button>
      </div>

      {/* Notifications */}
      {error && (
        <div className="flex items-center gap-3 rounded-xl border border-red-500/20 bg-red-500/10 p-4 text-sm text-red-400">
          <AlertCircle size={19} />
          <span>{error}</span>

          <button onClick={() => setError("")} className="ml-auto">
            <X size={17} />
          </button>
        </div>
      )}

      {success && (
        <div className="flex items-center gap-3 rounded-xl border border-emerald-500/20 bg-emerald-500/10 p-4 text-sm text-emerald-400">
          <CheckCircle2 size={19} />
          <span>{success}</span>

          <button onClick={() => setSuccess("")} className="ml-auto">
            <X size={17} />
          </button>
        </div>
      )}

      {/* Summary Cards */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
        <div className="rounded-2xl border border-[#29213A] bg-[#15121F] p-5 transition hover:border-purple-500/40">
          <div className="flex items-center justify-between">
            <span className="text-sm text-gray-400">Active APIs</span>
            <Activity size={21} className="text-purple-400" />
          </div>

          <p className="mt-4 text-3xl font-bold">{totalApis}</p>

          <p className="mt-1 text-xs text-gray-500">
            APIs with configured rate limits
          </p>
        </div>

        <div className="rounded-2xl border border-[#29213A] bg-[#15121F] p-5 transition hover:border-purple-500/40">
          <div className="flex items-center justify-between">
            <span className="text-sm text-gray-400">
              Combined Configured Limit
            </span>
            <Gauge size={21} className="text-emerald-400" />
          </div>

          <p className="mt-4 text-3xl font-bold">
            {totalConfiguredLimit.toLocaleString("en-IN")}
          </p>

          <p className="mt-1 text-xs text-gray-500">
            Sum of configured API limits per minute
          </p>
        </div>

        <div className="rounded-2xl border border-[#29213A] bg-[#15121F] p-5 transition hover:border-purple-500/40">
          <div className="flex items-center justify-between">
            <span className="text-sm text-gray-400">Average Rate Limit</span>
            <Clock size={21} className="text-amber-400" />
          </div>

          <p className="mt-4 text-3xl font-bold">
            {averageLimit.toLocaleString("en-IN")}
          </p>

          <p className="mt-1 text-xs text-gray-500">
            Average requests per API per minute
          </p>
        </div>
      </div>

      {/* API Rate Limits Table */}
      <div className="overflow-hidden rounded-2xl border border-[#29213A] bg-[#15121F]">
        <div className="flex flex-col justify-between gap-3 border-b border-[#29213A] p-5 sm:flex-row sm:items-center">
          <div>
            <h2 className="font-semibold">API Rate Limit Configuration</h2>

            <p className="mt-1 text-xs text-gray-500">
              Manage request limits for your registered APIs.
            </p>
          </div>

          <span className="w-fit rounded-lg border border-purple-500/20 bg-purple-500/10 px-3 py-2 text-xs font-medium text-purple-300">
            {totalApis} APIs Found
          </span>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full min-w-[750px] text-left">
            <thead className="bg-[#0D0B14] text-xs uppercase text-gray-500">
              <tr>
                <th className="px-5 py-4">API Details</th>
                <th className="px-5 py-4">Method</th>
                <th className="px-5 py-4">Rate Limit</th>
                <th className="px-5 py-4">Status</th>
                <th className="px-5 py-4">Action</th>
              </tr>
            </thead>

            <tbody className="divide-y divide-[#29213A]">
              {apis.length === 0 ? (
                <tr>
                  <td colSpan="5" className="py-12 text-center text-gray-500">
                    No active APIs found.
                  </td>
                </tr>
              ) : (
                apis.map((api) => (
                  <tr
                    key={api.apiId}
                    className="transition hover:bg-white/[0.02]"
                  >
                    <td className="px-5 py-4">
                      <div className="font-medium text-gray-200">
                        {api.apiName}
                      </div>

                      <div className="mt-1 text-xs text-gray-500">
                        {api.endpoint}
                      </div>

                      <div className="mt-1 text-xs text-gray-600">
                        API ID: {api.apiId}
                      </div>
                    </td>

                    <td className="px-5 py-4">
                      <span className="rounded-md bg-purple-500/10 px-2.5 py-1 text-xs font-medium text-purple-300">
                        {api.httpMethod}
                      </span>
                    </td>

                    <td className="px-5 py-4">
                      <div className="font-semibold text-white">
                        {Number(api.rateLimit).toLocaleString("en-IN")}
                      </div>

                      <div className="mt-1 text-xs text-gray-500">
                        requests / minute
                      </div>
                    </td>

                    <td className="px-5 py-4">
                      <span className="inline-flex items-center gap-1.5 rounded-md bg-emerald-500/10 px-2.5 py-1 text-xs font-medium text-emerald-400">
                        <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
                        {api.status}
                      </span>
                    </td>

                    <td className="px-5 py-4">
                      <button
                        onClick={() => handleEdit(api)}
                        className="inline-flex items-center gap-2 rounded-lg border border-[#393047] bg-[#0D0B14] px-3 py-2 text-xs font-medium text-purple-300 transition hover:border-purple-500 hover:bg-purple-500/10"
                      >
                        <SlidersHorizontal size={14} />
                        Configure
                      </button>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>

        <div className="border-t border-[#29213A] px-5 py-4 text-xs text-gray-500">
          Showing {apis.length} active APIs.
        </div>
      </div>

      {/* Information Card */}
      <div className="flex gap-4 rounded-2xl border border-purple-500/20 bg-purple-500/[0.06] p-5">
        <ShieldCheck size={23} className="shrink-0 text-purple-400" />

        <div>
          <h3 className="text-sm font-semibold text-purple-300">
            About API Rate Limiting
          </h3>

          <p className="mt-1 text-sm leading-6 text-gray-400">
            Rate limiting controls how many requests an API key can make within
            a one-minute window. When the configured limit is exceeded, the
            server returns HTTP 429 (Too Many Requests).
          </p>
        </div>
      </div>

      {/* Edit Rate Limit Modal */}
      {selectedApi && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 p-4 backdrop-blur-sm">
          <div className="w-full max-w-md rounded-2xl border border-[#393047] bg-[#15121F] p-6 shadow-2xl">
            <div className="mb-6 flex items-center justify-between">
              <div>
                <h2 className="text-lg font-semibold">Configure Rate Limit</h2>

                <p className="mt-1 text-xs text-gray-500">
                  Update request limit for {selectedApi.apiName}.
                </p>
              </div>

              <button
                onClick={() => setSelectedApi(null)}
                className="rounded-lg p-2 text-gray-400 transition hover:bg-white/5 hover:text-white"
              >
                <X size={19} />
              </button>
            </div>

            <form onSubmit={handleUpdate}>
              <label className="mb-2 block text-sm text-gray-300">
                Maximum Requests Per Minute
              </label>

              <input
                type="number"
                min="1"
                max="10000"
                value={newLimit}
                onChange={(e) => setNewLimit(e.target.value)}
                placeholder="Enter rate limit"
                className="w-full rounded-xl border border-[#393047] bg-[#0D0B14] px-4 py-3 text-white outline-none transition focus:border-purple-500"
                required
              />

              <p className="mt-2 text-xs text-gray-500">
                Allowed range: 1 to 10,000 requests per minute.
              </p>

              <div className="mt-7 flex gap-3">
                <button
                  type="button"
                  onClick={() => setSelectedApi(null)}
                  disabled={updating}
                  className="flex-1 rounded-xl border border-[#393047] px-4 py-3 text-sm text-gray-300 transition hover:bg-white/5 disabled:opacity-50"
                >
                  Cancel
                </button>

                <button
                  type="submit"
                  disabled={updating}
                  className="flex flex-1 items-center justify-center gap-2 rounded-xl bg-purple-600 px-4 py-3 text-sm font-semibold text-white transition hover:bg-purple-500 disabled:cursor-not-allowed disabled:opacity-60"
                >
                  {updating ? (
                    <>
                      <RefreshCw size={16} className="animate-spin" />
                      Updating...
                    </>
                  ) : (
                    <>
                      <CheckCircle2 size={16} />
                      Save Changes
                    </>
                  )}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
