import { useEffect, useMemo, useState } from "react";
import {
  Plus,
  Search,
  RefreshCw,
  Boxes,
  X,
  LoaderCircle,
  AlertCircle,
  Code2,
  Eye,
  Pencil,
  Trash2,
  Calendar,
} from "lucide-react";

import {
  getMyApis,
  registerApi,
  getApiById,
  updateApi,
  deleteApi,
} from "../services/apiService";

const initialForm = {
  apiName: "",
  description: "",
  endpoint: "",
  httpMethod: "GET",
};

const methodStyles = {
  GET: "bg-emerald-500/10 text-emerald-400 border-emerald-500/20",
  POST: "bg-blue-500/10 text-blue-400 border-blue-500/20",
  PUT: "bg-amber-500/10 text-amber-400 border-amber-500/20",
  DELETE: "bg-red-500/10 text-red-400 border-red-500/20",
};

export default function EndpointsPage() {
  const [apis, setApis] = useState([]);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [search, setSearch] = useState("");

  const [showForm, setShowForm] = useState(false);
  const [formMode, setFormMode] = useState("create");
  const [form, setForm] = useState(initialForm);
  const [selectedApiId, setSelectedApiId] = useState(null);
  const [saving, setSaving] = useState(false);

  const [viewApi, setViewApi] = useState(null);
  const [loadingDetails, setLoadingDetails] = useState(false);
  const [deleteTarget, setDeleteTarget] = useState(null);
  const [deleting, setDeleting] = useState(false);

  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  const fetchApis = async (isRefresh = false) => {
    try {
      if (isRefresh) setRefreshing(true);
      else setLoading(true);

      setError("");

      const response = await getMyApis();

      if (response.success) {
        setApis(Array.isArray(response.data) ? response.data : []);
      } else {
        setError(response.message || "Unable to load APIs.");
      }
    } catch (err) {
      setError(
        err.response?.data?.message || "Unable to connect to the backend.",
      );
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  };

  useEffect(() => {
    fetchApis();
  }, []);

  const filteredApis = useMemo(() => {
    const query = search.toLowerCase().trim();

    if (!query) return apis;

    return apis.filter((item) =>
      [item.apiName, item.endpoint, item.httpMethod].some((value) =>
        value?.toLowerCase().includes(query),
      ),
    );
  }, [apis, search]);

  const handleChange = (event) => {
    const { name, value } = event.target;
    setForm((previous) => ({ ...previous, [name]: value }));
  };

  const openCreateForm = () => {
    setError("");
    setForm(initialForm);
    setSelectedApiId(null);
    setFormMode("create");
    setShowForm(true);
  };

  const openEditForm = (item) => {
    setError("");
    setForm({
      apiName: item.apiName || "",
      description: item.description || "",
      endpoint: item.endpoint || "",
      httpMethod: item.httpMethod || "GET",
    });
    setSelectedApiId(item.apiId);
    setFormMode("edit");
    setShowForm(true);
  };

  const handleSubmit = async (event) => {
    event.preventDefault();

    try {
      setSaving(true);
      setError("");
      setSuccess("");

      const response =
        formMode === "create"
          ? await registerApi(form)
          : await updateApi(selectedApiId, form);

      if (!response.success) {
        throw new Error(response.message || "Operation failed.");
      }

      setShowForm(false);
      setForm(initialForm);

      setSuccess(
        formMode === "create"
          ? "API registered successfully!"
          : "API updated successfully!",
      );

      await fetchApis();
    } catch (err) {
      setError(
        err.response?.data?.message || err.message || "Something went wrong.",
      );
    } finally {
      setSaving(false);
    }
  };

  const handleView = async (apiId) => {
    try {
      setLoadingDetails(true);
      setError("");
      setViewApi(null);

      const response = await getApiById(apiId);

      if (!response.success) {
        throw new Error(response.message || "Unable to retrieve API.");
      }

      setViewApi(response.data);
    } catch (err) {
      setError(
        err.response?.data?.message ||
          err.message ||
          "Unable to retrieve API details.",
      );
    } finally {
      setLoadingDetails(false);
    }
  };

  const handleDelete = async () => {
    if (!deleteTarget) return;

    try {
      setDeleting(true);
      setError("");

      const response = await deleteApi(deleteTarget.apiId);

      if (!response.success) {
        throw new Error(response.message || "Unable to delete API.");
      }

      setDeleteTarget(null);
      setSuccess("API deleted successfully!");

      await fetchApis();
    } catch (err) {
      setError(
        err.response?.data?.message || err.message || "Unable to delete API.",
      );
    } finally {
      setDeleting(false);
    }
  };

  const closeModals = () => {
    if (saving || deleting) return;
    setShowForm(false);
    setViewApi(null);
    setDeleteTarget(null);
  };

  return (
    <div className="flex w-full min-w-0 flex-col gap-6">
      {/* Header */}
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <div className="flex items-center gap-2">
            <Boxes size={22} className="text-purple-400" />
            <h1 className="text-2xl font-bold text-white">API Management</h1>
          </div>
          <p className="mt-1 text-sm text-[#9693A5]">
            Register, organize, and manage your API endpoints.
          </p>
        </div>

        <button
          onClick={openCreateForm}
          className="inline-flex items-center justify-center gap-2 rounded-xl bg-purple-600 px-4 py-2.5 text-sm font-semibold text-white hover:bg-purple-500"
        >
          <Plus size={17} />
          Register API
        </button>
      </div>

      {/* Notifications */}
      {success && (
        <div className="flex items-center justify-between rounded-xl border border-emerald-500/20 bg-emerald-500/10 px-4 py-3 text-sm text-emerald-300">
          {success}
          <button onClick={() => setSuccess("")}>
            <X size={16} />
          </button>
        </div>
      )}

      {error && (
        <div className="flex items-center justify-between gap-3 rounded-xl border border-red-500/20 bg-red-500/10 px-4 py-3 text-sm text-red-300">
          <span className="flex items-center gap-2">
            <AlertCircle size={17} /> {error}
          </span>
          <button onClick={() => setError("")}>
            <X size={16} />
          </button>
        </div>
      )}

      {/* Summary */}
      <div className="grid gap-4 sm:grid-cols-2">
        <div className="rounded-2xl border border-[#29213A] bg-[#15121F] p-5">
          <p className="text-sm text-[#9693A5]">Total Registered APIs</p>
          <p className="mt-2 text-3xl font-bold text-white">
            {loading ? "—" : apis.length}
          </p>
        </div>

        <div className="rounded-2xl border border-[#29213A] bg-[#15121F] p-5">
          <p className="text-sm text-[#9693A5]">Active APIs</p>
          <p className="mt-2 text-3xl font-bold text-emerald-400">
            {loading
              ? "—"
              : apis.filter((item) => item.status?.toUpperCase() === "ACTIVE")
                  .length}
          </p>
        </div>
      </div>

      {/* API Table */}
      <section className="overflow-hidden rounded-2xl border border-[#29213A] bg-[#15121F]">
        <div className="flex flex-col justify-between gap-3 border-b border-[#29213A] p-5 sm:flex-row sm:items-center">
          <div>
            <h2 className="font-semibold text-white">Your API Endpoints</h2>
            <p className="mt-1 text-xs text-[#9693A5]">
              Manage all registered endpoints.
            </p>
          </div>

          <div className="flex gap-2">
            <div className="flex items-center gap-2 rounded-lg border border-[#29213A] bg-[#09090F] px-3">
              <Search size={16} className="text-[#777386]" />
              <input
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Search APIs..."
                className="w-full bg-transparent py-2 text-sm text-white outline-none placeholder:text-[#777386] sm:w-48"
              />
            </div>

            <button
              onClick={() => fetchApis(true)}
              disabled={refreshing}
              className="rounded-lg border border-[#29213A] p-2.5 text-[#9693A5] hover:bg-purple-500/10"
              title="Refresh"
            >
              <RefreshCw
                size={16}
                className={refreshing ? "animate-spin" : ""}
              />
            </button>
          </div>
        </div>

        {loading ? (
          <div className="flex min-h-64 items-center justify-center gap-3 text-sm text-[#9693A5]">
            <LoaderCircle size={20} className="animate-spin text-purple-400" />
            Loading APIs...
          </div>
        ) : filteredApis.length === 0 ? (
          <div className="flex min-h-64 flex-col items-center justify-center px-5 text-center">
            <Code2 size={30} className="text-purple-400" />
            <h3 className="mt-4 font-semibold text-white">
              {search ? "No matching APIs found" : "No APIs registered yet"}
            </h3>
            <p className="mt-2 text-sm text-[#9693A5]">
              {search
                ? "Try another search term."
                : "Register your first API endpoint."}
            </p>
            {!search && (
              <button
                onClick={openCreateForm}
                className="mt-5 rounded-lg bg-purple-600 px-4 py-2 text-sm font-semibold text-white hover:bg-purple-500"
              >
                Register API
              </button>
            )}
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full min-w-[850px] text-left">
              <thead className="bg-[#0D0B14] text-[11px] uppercase tracking-wider text-[#777386]">
                <tr>
                  <th className="px-5 py-4">API Name</th>
                  <th className="px-5 py-4">Endpoint</th>
                  <th className="px-5 py-4">Method</th>
                  <th className="px-5 py-4">Status</th>
                  <th className="px-5 py-4">Created</th>
                  <th className="px-5 py-4">Actions</th>
                </tr>
              </thead>

              <tbody className="divide-y divide-[#29213A]">
                {filteredApis.map((item) => (
                  <tr key={item.apiId} className="hover:bg-purple-500/[0.04]">
                    <td className="px-5 py-4">
                      <p className="text-sm font-semibold text-white">
                        {item.apiName}
                      </p>
                      <p className="mt-1 max-w-52 truncate text-xs text-[#777386]">
                        {item.description || "No description"}
                      </p>
                    </td>

                    <td className="px-5 py-4">
                      <code className="rounded-md bg-[#09090F] px-2 py-1 text-xs text-purple-300">
                        {item.endpoint}
                      </code>
                    </td>

                    <td className="px-5 py-4">
                      <span
                        className={`rounded-md border px-2 py-1 text-[10px] font-bold ${
                          methodStyles[item.httpMethod] ||
                          "border-[#29213A] text-white"
                        }`}
                      >
                        {item.httpMethod}
                      </span>
                    </td>

                    <td className="px-5 py-4 text-xs text-emerald-400">
                      {item.status}
                    </td>

                    <td className="px-5 py-4 text-xs text-[#9693A5]">
                      {item.createdAt
                        ? new Date(item.createdAt).toLocaleDateString()
                        : "—"}
                    </td>

                    <td className="px-5 py-4">
                      <div className="flex items-center gap-1">
                        <button
                          onClick={() => handleView(item.apiId)}
                          title="View details"
                          className="rounded-lg p-2 text-[#9693A5] hover:bg-purple-500/10 hover:text-purple-300"
                        >
                          <Eye size={16} />
                        </button>

                        <button
                          onClick={() => openEditForm(item)}
                          title="Edit API"
                          className="rounded-lg p-2 text-[#9693A5] hover:bg-amber-500/10 hover:text-amber-300"
                        >
                          <Pencil size={16} />
                        </button>

                        <button
                          onClick={() => setDeleteTarget(item)}
                          title="Delete API"
                          className="rounded-lg p-2 text-[#9693A5] hover:bg-red-500/10 hover:text-red-400"
                        >
                          <Trash2 size={16} />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}

        {!loading && filteredApis.length > 0 && (
          <div className="border-t border-[#29213A] px-5 py-3 text-xs text-[#777386]">
            Showing {filteredApis.length} of {apis.length} APIs
          </div>
        )}
      </section>

      {/* Register / Edit Modal */}
      {showForm && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center overflow-y-auto bg-black/70 p-4 backdrop-blur-sm">
          <div className="my-auto w-full max-w-lg rounded-2xl border border-[#29213A] bg-[#15121F] shadow-2xl">
            <div className="flex items-center justify-between border-b border-[#29213A] p-5">
              <div>
                <h2 className="text-lg font-bold text-white">
                  {formMode === "create" ? "Register New API" : "Edit API"}
                </h2>
                <p className="mt-1 text-xs text-[#9693A5]">
                  Enter your API endpoint information.
                </p>
              </div>
              <button
                onClick={closeModals}
                className="text-[#9693A5] hover:text-white"
              >
                <X size={19} />
              </button>
            </div>

            <form onSubmit={handleSubmit} className="space-y-4 p-5">
              <div>
                <label className="mb-2 block text-xs font-semibold text-[#C5C1D2]">
                  API Name *
                </label>
                <input
                  name="apiName"
                  value={form.apiName}
                  onChange={handleChange}
                  maxLength={100}
                  required
                  placeholder="e.g. Weather API"
                  className="w-full rounded-xl border border-[#29213A] bg-[#09090F] px-4 py-3 text-sm text-white outline-none focus:border-purple-500"
                />
              </div>

              <div>
                <label className="mb-2 block text-xs font-semibold text-[#C5C1D2]">
                  Endpoint *
                </label>
                <input
                  name="endpoint"
                  value={form.endpoint}
                  onChange={handleChange}
                  required
                  placeholder="/api/weather"
                  className="w-full rounded-xl border border-[#29213A] bg-[#09090F] px-4 py-3 text-sm text-white outline-none focus:border-purple-500"
                />
              </div>

              <div>
                <label className="mb-2 block text-xs font-semibold text-[#C5C1D2]">
                  HTTP Method *
                </label>
                <select
                  name="httpMethod"
                  value={form.httpMethod}
                  onChange={handleChange}
                  required
                  className="w-full rounded-xl border border-[#29213A] bg-[#09090F] px-4 py-3 text-sm text-white outline-none focus:border-purple-500"
                >
                  {["GET", "POST", "PUT", "DELETE"].map((method) => (
                    <option key={method} value={method}>
                      {method}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="mb-2 block text-xs font-semibold text-[#C5C1D2]">
                  Description
                </label>
                <textarea
                  name="description"
                  value={form.description}
                  onChange={handleChange}
                  maxLength={500}
                  rows={3}
                  placeholder="Describe what this API does..."
                  className="w-full resize-none rounded-xl border border-[#29213A] bg-[#09090F] px-4 py-3 text-sm text-white outline-none focus:border-purple-500"
                />
                <p className="mt-1 text-right text-[10px] text-[#777386]">
                  {form.description.length}/500
                </p>
              </div>

              <div className="flex flex-col-reverse gap-3 border-t border-[#29213A] pt-4 sm:flex-row sm:justify-end">
                <button
                  type="button"
                  onClick={closeModals}
                  disabled={saving}
                  className="rounded-xl border border-[#29213A] px-4 py-2.5 text-sm font-semibold text-[#C5C1D2] hover:bg-white/5"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={saving}
                  className="inline-flex items-center justify-center gap-2 rounded-xl bg-purple-600 px-5 py-2.5 text-sm font-semibold text-white hover:bg-purple-500 disabled:opacity-60"
                >
                  {saving && (
                    <LoaderCircle size={16} className="animate-spin" />
                  )}
                  {saving
                    ? "Saving..."
                    : formMode === "create"
                      ? "Register API"
                      : "Save Changes"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* View Details Modal */}
      {(viewApi || loadingDetails) && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center bg-black/70 p-4 backdrop-blur-sm">
          <div className="w-full max-w-lg rounded-2xl border border-[#29213A] bg-[#15121F] p-5">
            <div className="mb-5 flex items-center justify-between">
              <h2 className="text-lg font-bold text-white">API Details</h2>
              <button
                onClick={() => setViewApi(null)}
                className="text-[#9693A5] hover:text-white"
              >
                <X size={19} />
              </button>
            </div>

            {loadingDetails ? (
              <div className="flex justify-center py-10">
                <LoaderCircle className="animate-spin text-purple-400" />
              </div>
            ) : (
              <div className="space-y-4">
                {[
                  ["API Name", viewApi.apiName],
                  ["Description", viewApi.description || "No description"],
                  ["Endpoint", viewApi.endpoint],
                  ["HTTP Method", viewApi.httpMethod],
                  ["Status", viewApi.status],
                  ["API ID", viewApi.apiId],
                  [
                    "Created At",
                    viewApi.createdAt
                      ? new Date(viewApi.createdAt).toLocaleString()
                      : "—",
                  ],
                ].map(([label, value]) => (
                  <div key={label} className="border-b border-[#29213A] pb-3">
                    <p className="text-xs text-[#777386]">{label}</p>
                    <p className="mt-1 break-all text-sm font-medium text-white">
                      {value}
                    </p>
                  </div>
                ))}

                <button
                  onClick={() => setViewApi(null)}
                  className="w-full rounded-xl bg-purple-600 py-2.5 text-sm font-semibold text-white hover:bg-purple-500"
                >
                  Close
                </button>
              </div>
            )}
          </div>
        </div>
      )}

      {/* Delete Confirmation */}
      {deleteTarget && (
        <div className="fixed inset-0 z-[110] flex items-center justify-center bg-black/70 p-4 backdrop-blur-sm">
          <div className="w-full max-w-md rounded-2xl border border-[#29213A] bg-[#15121F] p-6">
            <div className="mb-4 grid h-12 w-12 place-items-center rounded-xl bg-red-500/10 text-red-400">
              <Trash2 size={22} />
            </div>

            <h2 className="text-lg font-bold text-white">Delete API?</h2>
            <p className="mt-2 text-sm leading-6 text-[#9693A5]">
              Are you sure you want to delete{" "}
              <span className="font-semibold text-white">
                {deleteTarget.apiName}
              </span>
              ? This action cannot be undone from this page.
            </p>

            <div className="mt-6 flex justify-end gap-3">
              <button
                onClick={() => setDeleteTarget(null)}
                disabled={deleting}
                className="rounded-xl border border-[#29213A] px-4 py-2.5 text-sm text-[#C5C1D2] hover:bg-white/5"
              >
                Cancel
              </button>
              <button
                onClick={handleDelete}
                disabled={deleting}
                className="inline-flex items-center gap-2 rounded-xl bg-red-600 px-4 py-2.5 text-sm font-semibold text-white hover:bg-red-500 disabled:opacity-60"
              >
                {deleting && (
                  <LoaderCircle size={15} className="animate-spin" />
                )}
                {deleting ? "Deleting..." : "Delete API"}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
