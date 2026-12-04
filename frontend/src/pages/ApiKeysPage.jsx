import { useEffect, useMemo, useState } from "react";
import {
  Activity,
  AlertCircle,
  Check,
  CheckCircle2,
  ChevronDown,
  Copy,
  KeyRound,
  LoaderCircle,
  Plus,
  RefreshCw,
  Search,
  ShieldCheck,
  Trash2,
  X,
  XCircle,
} from "lucide-react";

import { getMyApis } from "../services/apiService";

import {
  generateApiKey,
  getApiKeys,
  activateApiKey,
  deactivateApiKey,
  revokeApiKey,
} from "../services/apiKeyService";

const formatDate = (date) => {
  if (!date) return "Never";

  return new Date(date).toLocaleString("en-IN", {
    day: "2-digit",
    month: "short",
    year: "numeric",
  });
};

const getStatusStyle = (status) => {
  switch (status?.toUpperCase()) {
    case "ACTIVE":
      return "border-emerald-500/20 bg-emerald-500/10 text-emerald-400";

    case "INACTIVE":
      return "border-amber-500/20 bg-amber-500/10 text-amber-400";

    case "REVOKED":
      return "border-red-500/20 bg-red-500/10 text-red-400";

    default:
      return "border-white/10 bg-white/5 text-gray-400";
  }
};

export default function ApiKeysPage() {
  const [apis, setApis] = useState([]);
  const [selectedApiId, setSelectedApiId] = useState("");
  const [keys, setKeys] = useState([]);

  const [loadingApis, setLoadingApis] = useState(true);
  const [loadingKeys, setLoadingKeys] = useState(false);
  const [submitting, setSubmitting] = useState(false);

  const [search, setSearch] = useState("");

  const [showGenerateModal, setShowGenerateModal] = useState(false);
  const [showGeneratedKey, setShowGeneratedKey] = useState(false);
  const [generatedKey, setGeneratedKey] = useState(null);

  const [keyName, setKeyName] = useState("");
  const [expiresAt, setExpiresAt] = useState("");

  const [copied, setCopied] = useState(false);
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");

  // Fetch registered APIs
  const fetchApis = async () => {
    try {
      setLoadingApis(true);
      setError("");

      const response = await getMyApis();

      const apiList = Array.isArray(response?.data) ? response.data : [];

      setApis(apiList);

      if (apiList.length > 0) {
        setSelectedApiId((current) => {
          const stillExists = apiList.some(
            (item) => String(item.apiId) === String(current),
          );

          return stillExists ? current : String(apiList[0].apiId);
        });
      } else {
        setSelectedApiId("");
        setKeys([]);
      }
    } catch (err) {
      setError(
        err.response?.data?.message || err.message || "Failed to load APIs.",
      );
    } finally {
      setLoadingApis(false);
    }
  };

  // Fetch keys for selected API
  const fetchKeys = async (apiId = selectedApiId) => {
    if (!apiId) {
      setKeys([]);
      return;
    }

    try {
      setLoadingKeys(true);
      setError("");

      const response = await getApiKeys(apiId);

      setKeys(Array.isArray(response) ? response : []);
    } catch (err) {
      setError(
        err.response?.data?.message ||
          err.message ||
          "Failed to load API keys.",
      );
    } finally {
      setLoadingKeys(false);
    }
  };

  useEffect(() => {
    fetchApis();
  }, []);

  useEffect(() => {
    if (selectedApiId) {
      fetchKeys(selectedApiId);
    } else {
      setKeys([]);
    }
  }, [selectedApiId]);

  // Search API keys
  const filteredKeys = useMemo(() => {
    return keys.filter((key) => {
      const searchText = search.toLowerCase();

      return (
        key.keyName?.toLowerCase().includes(searchText) ||
        key.keyPrefix?.toLowerCase().includes(searchText) ||
        key.status?.toLowerCase().includes(searchText)
      );
    });
  }, [keys, search]);

  // Key statistics
  const activeKeys = keys.filter((key) => key.status === "ACTIVE").length;

  const inactiveKeys = keys.filter((key) => key.status === "INACTIVE").length;

  const revokedKeys = keys.filter((key) => key.status === "REVOKED").length;

  // Generate API key
  const handleGenerateKey = async (e) => {
    e.preventDefault();

    if (!selectedApiId) {
      setError("Please select an API first.");
      return;
    }

    try {
      setSubmitting(true);
      setError("");
      setMessage("");

      const payload = {
        keyName: keyName.trim(),
        expiresAt: expiresAt
          ? new Date(expiresAt).toISOString().slice(0, 19)
          : null,
      };

      const response = await generateApiKey(selectedApiId, payload);

      setGeneratedKey(response);
      setShowGenerateModal(false);
      setShowGeneratedKey(true);

      setKeyName("");
      setExpiresAt("");

      await fetchKeys(selectedApiId);
    } catch (err) {
      setError(
        err.response?.data?.message ||
          err.response?.data ||
          err.message ||
          "Failed to generate API key.",
      );
    } finally {
      setSubmitting(false);
    }
  };

  // Copy generated key
  const handleCopy = async () => {
    if (!generatedKey?.apiKey) return;

    try {
      await navigator.clipboard.writeText(generatedKey.apiKey);

      setCopied(true);

      setTimeout(() => {
        setCopied(false);
      }, 2000);
    } catch {
      setError("Unable to copy the API key.");
    }
  };

  // Activate or deactivate key
  const handleToggleStatus = async (key) => {
    try {
      setError("");
      setMessage("");

      if (key.status === "ACTIVE") {
        await deactivateApiKey(selectedApiId, key.keyId);
        setMessage("API key deactivated successfully!");
      } else {
        await activateApiKey(selectedApiId, key.keyId);
        setMessage("API key activated successfully!");
      }

      await fetchKeys(selectedApiId);
    } catch (err) {
      setError(
        err.response?.data?.message ||
          err.response?.data ||
          err.message ||
          "Unable to update API key.",
      );
    }
  };

  // Revoke key permanently
  const handleRevoke = async (key) => {
    const confirmed = window.confirm(
      `Are you sure you want to permanently revoke "${key.keyName}"? This action cannot be undone.`,
    );

    if (!confirmed) return;

    try {
      setError("");
      setMessage("");

      await revokeApiKey(selectedApiId, key.keyId);

      setMessage("API key revoked permanently!");

      await fetchKeys(selectedApiId);
    } catch (err) {
      setError(
        err.response?.data?.message ||
          err.response?.data ||
          err.message ||
          "Unable to revoke API key.",
      );
    }
  };

  const selectedApi = apis.find(
    (item) => String(item.apiId) === String(selectedApiId),
  );

  return (
    <div className="space-y-7 text-white">
      {/* Header */}
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <div className="mb-2 flex items-center gap-2 text-sm text-purple-400">
            <KeyRound size={16} />
            Security Management
          </div>

          <h1 className="text-2xl font-bold sm:text-3xl">API Keys</h1>

          <p className="mt-2 text-sm text-[#9693A5]">
            Generate, manage and secure your API credentials.
          </p>
        </div>

        <button
          onClick={() => {
            setError("");
            setShowGenerateModal(true);
          }}
          disabled={!selectedApiId}
          className="flex items-center justify-center gap-2 rounded-xl bg-purple-600 px-5 py-3 text-sm font-semibold transition hover:bg-purple-500 disabled:cursor-not-allowed disabled:opacity-50"
        >
          <Plus size={18} />
          Generate New Key
        </button>
      </div>

      {/* Messages */}
      {error && (
        <div className="flex items-center gap-2 rounded-xl border border-red-500/20 bg-red-500/10 p-4 text-sm text-red-400">
          <AlertCircle size={18} />
          {String(error)}
          <button onClick={() => setError("")} className="ml-auto">
            <X size={17} />
          </button>
        </div>
      )}

      {message && (
        <div className="flex items-center gap-2 rounded-xl border border-emerald-500/20 bg-emerald-500/10 p-4 text-sm text-emerald-400">
          <CheckCircle2 size={18} />
          {message}
          <button onClick={() => setMessage("")} className="ml-auto">
            <X size={17} />
          </button>
        </div>
      )}

      {/* API Selection */}
      <div className="rounded-2xl border border-[#29213A] bg-[#15121F] p-5">
        <label className="mb-3 block text-sm font-medium text-gray-300">
          Select Registered API
        </label>

        {loadingApis ? (
          <div className="flex items-center gap-2 text-sm text-gray-400">
            <LoaderCircle className="animate-spin" size={17} />
            Loading APIs...
          </div>
        ) : apis.length === 0 ? (
          <p className="text-sm text-gray-400">
            No registered APIs found. Register an API first from the Endpoints
            page.
          </p>
        ) : (
          <div className="relative">
            <select
              value={selectedApiId}
              onChange={(e) => setSelectedApiId(e.target.value)}
              className="w-full appearance-none rounded-xl border border-[#393047] bg-[#0D0B14] px-4 py-3 pr-10 text-sm text-white outline-none transition focus:border-purple-500"
            >
              {apis.map((apiItem) => (
                <option key={apiItem.apiId} value={apiItem.apiId}>
                  {apiItem.apiName} — {apiItem.httpMethod}
                </option>
              ))}
            </select>

            <ChevronDown
              size={18}
              className="pointer-events-none absolute right-4 top-1/2 -translate-y-1/2 text-gray-400"
            />
          </div>
        )}

        {selectedApi && (
          <div className="mt-4 flex flex-wrap items-center gap-3 text-xs text-gray-400">
            <span className="rounded-md bg-purple-500/10 px-2.5 py-1.5 text-purple-300">
              {selectedApi.httpMethod}
            </span>

            <span>{selectedApi.endpoint}</span>
          </div>
        )}
      </div>

      {/* Statistics */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
        <div className="rounded-2xl border border-[#29213A] bg-[#15121F] p-5">
          <div className="flex items-center justify-between">
            <span className="text-sm text-gray-400">Active Keys</span>
            <ShieldCheck className="text-emerald-400" size={20} />
          </div>

          <p className="mt-4 text-3xl font-bold">{activeKeys}</p>
          <p className="mt-1 text-xs text-gray-500">Currently operational</p>
        </div>

        <div className="rounded-2xl border border-[#29213A] bg-[#15121F] p-5">
          <div className="flex items-center justify-between">
            <span className="text-sm text-gray-400">Inactive Keys</span>
            <Activity className="text-amber-400" size={20} />
          </div>

          <p className="mt-4 text-3xl font-bold">{inactiveKeys}</p>
          <p className="mt-1 text-xs text-gray-500">Temporarily disabled</p>
        </div>

        <div className="rounded-2xl border border-[#29213A] bg-[#15121F] p-5">
          <div className="flex items-center justify-between">
            <span className="text-sm text-gray-400">Revoked Keys</span>
            <XCircle className="text-red-400" size={20} />
          </div>

          <p className="mt-4 text-3xl font-bold">{revokedKeys}</p>
          <p className="mt-1 text-xs text-gray-500">Permanently disabled</p>
        </div>
      </div>

      {/* Keys Table */}
      <div className="overflow-hidden rounded-2xl border border-[#29213A] bg-[#15121F]">
        <div className="flex flex-col justify-between gap-4 border-b border-[#29213A] p-5 sm:flex-row sm:items-center">
          <div>
            <h2 className="font-semibold">Your API Keys</h2>
            <p className="mt-1 text-xs text-gray-500">
              Manage credentials for the selected API.
            </p>
          </div>

          <div className="flex gap-2">
            <div className="relative">
              <Search
                size={16}
                className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-500"
              />

              <input
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Search keys..."
                className="w-full rounded-lg border border-[#393047] bg-[#0D0B14] py-2 pl-9 pr-3 text-sm outline-none focus:border-purple-500 sm:w-52"
              />
            </div>

            <button
              onClick={() => fetchKeys()}
              disabled={loadingKeys}
              className="rounded-lg border border-[#393047] p-2 text-gray-400 transition hover:bg-purple-500/10 hover:text-purple-300"
              title="Refresh keys"
            >
              <RefreshCw
                size={18}
                className={loadingKeys ? "animate-spin" : ""}
              />
            </button>
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full min-w-[750px] text-left">
            <thead className="bg-[#0D0B14] text-xs uppercase text-gray-500">
              <tr>
                <th className="px-5 py-4">Key Name</th>
                <th className="px-5 py-4">Key Prefix</th>
                <th className="px-5 py-4">Status</th>
                <th className="px-5 py-4">Created</th>
                <th className="px-5 py-4">Expires</th>
                <th className="px-5 py-4">Actions</th>
              </tr>
            </thead>

            <tbody className="divide-y divide-[#29213A]">
              {loadingKeys ? (
                <tr>
                  <td colSpan="6" className="py-12 text-center text-gray-400">
                    <LoaderCircle
                      className="mx-auto mb-2 animate-spin"
                      size={22}
                    />
                    Loading API keys...
                  </td>
                </tr>
              ) : filteredKeys.length === 0 ? (
                <tr>
                  <td colSpan="6" className="py-12 text-center">
                    <KeyRound
                      className="mx-auto mb-3 text-gray-600"
                      size={30}
                    />

                    <p className="text-sm text-gray-300">No API keys found.</p>

                    <p className="mt-1 text-xs text-gray-500">
                      Generate your first key to get started.
                    </p>
                  </td>
                </tr>
              ) : (
                filteredKeys.map((key) => (
                  <tr
                    key={key.keyId}
                    className="transition hover:bg-white/[0.02]"
                  >
                    <td className="px-5 py-4">
                      <div className="font-medium text-gray-200">
                        {key.keyName}
                      </div>

                      <div className="mt-1 text-xs text-gray-500">
                        ID: #{key.keyId}
                      </div>
                    </td>

                    <td className="px-5 py-4 font-mono text-sm text-purple-300">
                      {key.keyPrefix}••••••
                    </td>

                    <td className="px-5 py-4">
                      <span
                        className={`rounded-full border px-2.5 py-1 text-xs font-medium ${getStatusStyle(key.status)}`}
                      >
                        {key.status}
                      </span>
                    </td>

                    <td className="px-5 py-4 text-sm text-gray-400">
                      {formatDate(key.createdAt)}
                    </td>

                    <td className="px-5 py-4 text-sm text-gray-400">
                      {formatDate(key.expiresAt)}
                    </td>

                    <td className="px-5 py-4">
                      <div className="flex items-center gap-2">
                        {key.status !== "REVOKED" && (
                          <>
                            <button
                              onClick={() => handleToggleStatus(key)}
                              title={
                                key.status === "ACTIVE"
                                  ? "Deactivate key"
                                  : "Activate key"
                              }
                              className="rounded-lg border border-[#393047] p-2 text-gray-400 transition hover:border-purple-500/40 hover:text-purple-300"
                            >
                              {key.status === "ACTIVE" ? (
                                <XCircle size={16} />
                              ) : (
                                <Check size={16} />
                              )}
                            </button>

                            <button
                              onClick={() => handleRevoke(key)}
                              title="Revoke key permanently"
                              className="rounded-lg border border-[#393047] p-2 text-gray-400 transition hover:border-red-500/40 hover:text-red-400"
                            >
                              <Trash2 size={16} />
                            </button>
                          </>
                        )}

                        {key.status === "REVOKED" && (
                          <span className="text-xs text-red-400">
                            Permanently revoked
                          </span>
                        )}
                      </div>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>

        <div className="border-t border-[#29213A] px-5 py-4 text-xs text-gray-500">
          Showing {filteredKeys.length} of {keys.length} API keys
        </div>
      </div>

      {/* Generate Modal */}
      {showGenerateModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 p-4 backdrop-blur-sm">
          <div className="w-full max-w-md rounded-2xl border border-[#393047] bg-[#15121F] p-6 shadow-2xl">
            <div className="mb-5 flex items-center justify-between">
              <div>
                <h2 className="text-xl font-bold">Generate API Key</h2>

                <p className="mt-1 text-xs text-gray-400">
                  Create a secure credential for your API.
                </p>
              </div>

              <button
                onClick={() => setShowGenerateModal(false)}
                className="rounded-lg p-2 text-gray-400 hover:bg-white/5 hover:text-white"
              >
                <X size={19} />
              </button>
            </div>

            <form onSubmit={handleGenerateKey} className="space-y-5">
              <div>
                <label className="mb-2 block text-sm text-gray-300">
                  API Key Name
                </label>

                <input
                  type="text"
                  required
                  maxLength={100}
                  value={keyName}
                  onChange={(e) => setKeyName(e.target.value)}
                  placeholder="e.g. Production API Key"
                  className="w-full rounded-xl border border-[#393047] bg-[#0D0B14] px-4 py-3 text-sm outline-none focus:border-purple-500"
                />
              </div>

              <div>
                <label className="mb-2 block text-sm text-gray-300">
                  Expiration Date (Optional)
                </label>

                <input
                  type="datetime-local"
                  min={new Date(
                    Date.now() - new Date().getTimezoneOffset() * 60000,
                  )
                    .toISOString()
                    .slice(0, 16)}
                  value={expiresAt}
                  onChange={(e) => setExpiresAt(e.target.value)}
                  className="w-full rounded-xl border border-[#393047] bg-[#0D0B14] px-4 py-3 text-sm text-gray-300 outline-none focus:border-purple-500"
                />

                <p className="mt-2 text-xs text-gray-500">
                  Leave empty if the key should never expire.
                </p>
              </div>

              <div className="flex gap-3 pt-2">
                <button
                  type="button"
                  onClick={() => setShowGenerateModal(false)}
                  className="flex-1 rounded-xl border border-[#393047] px-4 py-3 text-sm text-gray-300 hover:bg-white/5"
                >
                  Cancel
                </button>

                <button
                  type="submit"
                  disabled={submitting || !keyName.trim()}
                  className="flex flex-1 items-center justify-center gap-2 rounded-xl bg-purple-600 px-4 py-3 text-sm font-semibold hover:bg-purple-500 disabled:opacity-50"
                >
                  {submitting ? (
                    <>
                      <LoaderCircle size={17} className="animate-spin" />
                      Generating...
                    </>
                  ) : (
                    <>
                      <Plus size={17} />
                      Generate Key
                    </>
                  )}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Newly Generated Key Modal */}
      {showGeneratedKey && generatedKey && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4 backdrop-blur-sm">
          <div className="w-full max-w-lg rounded-2xl border border-purple-500/30 bg-[#15121F] p-6 shadow-2xl">
            <div className="mb-5 flex items-center gap-3">
              <div className="rounded-xl bg-emerald-500/10 p-3 text-emerald-400">
                <CheckCircle2 size={25} />
              </div>

              <div>
                <h2 className="text-xl font-bold">API Key Generated!</h2>

                <p className="mt-1 text-xs text-gray-400">
                  Your new API key is ready.
                </p>
              </div>
            </div>

            <div className="mb-5 rounded-xl border border-amber-500/20 bg-amber-500/10 p-4">
              <p className="text-sm font-semibold text-amber-300">
                Important: Copy your API key now!
              </p>

              <p className="mt-1 text-xs leading-relaxed text-amber-200/70">
                For security reasons, the complete key will not be displayed
                again. Store it somewhere safe.
              </p>
            </div>

            <div className="mb-5">
              <label className="mb-2 block text-xs text-gray-400">
                Your API Key
              </label>

              <div className="flex gap-2">
                <input
                  readOnly
                  value={generatedKey.apiKey || ""}
                  className="min-w-0 flex-1 rounded-xl border border-[#393047] bg-[#0D0B14] px-3 py-3 font-mono text-xs text-purple-300 outline-none"
                />

                <button
                  onClick={handleCopy}
                  className="flex items-center gap-2 rounded-xl bg-purple-600 px-4 text-sm font-semibold hover:bg-purple-500"
                >
                  {copied ? <Check size={17} /> : <Copy size={17} />}

                  {copied ? "Copied" : "Copy"}
                </button>
              </div>
            </div>

            <div className="mb-6 space-y-2 rounded-xl border border-[#29213A] bg-[#0D0B14] p-4 text-sm">
              <div className="flex justify-between gap-3">
                <span className="text-gray-500">Key Name</span>
                <span className="text-gray-200">{generatedKey.keyName}</span>
              </div>

              <div className="flex justify-between gap-3">
                <span className="text-gray-500">Key Prefix</span>
                <span className="font-mono text-purple-300">
                  {generatedKey.keyPrefix}
                </span>
              </div>

              <div className="flex justify-between gap-3">
                <span className="text-gray-500">Status</span>
                <span className="text-emerald-400">{generatedKey.status}</span>
              </div>
            </div>

            <button
              onClick={() => {
                setShowGeneratedKey(false);
                setGeneratedKey(null);
              }}
              className="w-full rounded-xl bg-purple-600 py-3 text-sm font-semibold hover:bg-purple-500"
            >
              I've Saved My API Key
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
