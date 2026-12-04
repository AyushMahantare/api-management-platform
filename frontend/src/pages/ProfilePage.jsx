import { useEffect, useState } from "react";
import {
  User,
  Mail,
  ShieldCheck,
  CalendarDays,
  Edit3,
  Save,
  X,
  RefreshCw,
  AlertCircle,
  CheckCircle2,
  Clock,
} from "lucide-react";

import { getUserProfile, updateUserProfile } from "../services/profileService";

export default function ProfilePage() {
  const [profile, setProfile] = useState(null);
  const [loading, setLoading] = useState(true);
  const [updating, setUpdating] = useState(false);

  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  const [editMode, setEditMode] = useState(false);
  const [name, setName] = useState("");

  const fetchProfile = async () => {
    try {
      setLoading(true);
      setError("");

      const response = await getUserProfile();

      if (!response?.success) {
        throw new Error(response?.message || "Failed to load profile.");
      }

      setProfile(response.data);
      setName(response.data.name || "");
    } catch (err) {
      setError(
        err.response?.data?.message || err.message || "Failed to load profile.",
      );
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchProfile();
  }, []);

  const handleUpdate = async (e) => {
    e.preventDefault();

    const trimmedName = name.trim();

    if (!trimmedName) {
      setError("Name cannot be empty.");
      return;
    }

    if (trimmedName.length > 100) {
      setError("Name cannot exceed 100 characters.");
      return;
    }

    try {
      setUpdating(true);
      setError("");
      setSuccess("");

      const response = await updateUserProfile(trimmedName);

      if (!response?.success) {
        throw new Error(response?.message || "Profile update failed.");
      }

      setProfile(response.data);
      setName(response.data.name);
      setEditMode(false);

      setSuccess("Your profile has been updated successfully.");
    } catch (err) {
      setError(
        err.response?.data?.message ||
          err.message ||
          "Failed to update profile.",
      );
    } finally {
      setUpdating(false);
    }
  };

  const getInitials = (name = "") => {
    return name
      .trim()
      .split(/\s+/)
      .filter(Boolean)
      .slice(0, 2)
      .map((word) => word[0].toUpperCase())
      .join("");
  };

  const formatDate = (date) => {
    if (!date) return "-";

    return new Date(date).toLocaleDateString("en-IN", {
      day: "2-digit",
      month: "long",
      year: "numeric",
    });
  };

  if (loading) {
    return (
      <div className="flex min-h-[400px] items-center justify-center text-purple-400">
        <RefreshCw className="mr-3 animate-spin" size={22} />
        Loading profile...
      </div>
    );
  }

  if (!profile) {
    return (
      <div className="space-y-4">
        <div className="rounded-xl border border-red-500/20 bg-red-500/10 p-4 text-sm text-red-400">
          <AlertCircle className="mr-2 inline" size={18} />
          {error || "Unable to load your profile."}
        </div>

        <button
          onClick={fetchProfile}
          className="rounded-xl bg-purple-600 px-4 py-2 text-sm font-medium hover:bg-purple-500"
        >
          Try Again
        </button>
      </div>
    );
  }

  return (
    <div className="space-y-7 text-white">
      {/* Header */}
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <div className="mb-2 flex items-center gap-2 text-sm text-purple-400">
            <User size={17} />
            Account Management
          </div>

          <h1 className="text-2xl font-bold sm:text-3xl">My Profile</h1>

          <p className="mt-2 text-sm text-[#9693A5]">
            View and manage your personal account information.
          </p>
        </div>

        <button
          onClick={fetchProfile}
          className="flex items-center justify-center gap-2 rounded-xl border border-[#393047] bg-[#15121F] px-4 py-3 text-sm text-gray-300 transition hover:border-purple-500 hover:text-purple-300"
        >
          <RefreshCw size={17} />
          Refresh Profile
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

      {/* Profile Overview */}
      <div className="rounded-2xl border border-[#29213A] bg-[#15121F] p-6 sm:p-8">
        <div className="flex flex-col items-center gap-5 sm:flex-row">
          {/* Avatar */}
          <div className="flex h-24 w-24 shrink-0 items-center justify-center rounded-full border-4 border-purple-500/20 bg-gradient-to-br from-purple-600 to-purple-900 text-3xl font-bold text-white shadow-lg shadow-purple-900/20">
            {getInitials(profile.name)}
          </div>

          {/* User Information */}
          <div className="flex-1 text-center sm:text-left">
            <h2 className="text-2xl font-bold">{profile.name}</h2>

            <p className="mt-1 text-sm text-gray-400">{profile.email}</p>

            <div className="mt-3 flex flex-wrap items-center justify-center gap-2 sm:justify-start">
              <span className="rounded-lg border border-purple-500/20 bg-purple-500/10 px-3 py-1 text-xs font-medium text-purple-300">
                {profile.role}
              </span>

              <span className="rounded-lg border border-emerald-500/20 bg-emerald-500/10 px-3 py-1 text-xs font-medium text-emerald-400">
                {profile.status}
              </span>
            </div>
          </div>

          {/* Edit Button */}
          <button
            onClick={() => {
              setName(profile.name);
              setEditMode(true);
              setError("");
              setSuccess("");
            }}
            className="flex items-center gap-2 rounded-xl bg-purple-600 px-5 py-3 text-sm font-semibold text-white transition hover:bg-purple-500"
          >
            <Edit3 size={16} />
            Edit Profile
          </button>
        </div>
      </div>

      {/* Account Information */}
      <div className="rounded-2xl border border-[#29213A] bg-[#15121F] p-6">
        <div className="mb-6">
          <h2 className="font-semibold">Account Information</h2>

          <p className="mt-1 text-xs text-gray-500">
            Your registered account details.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
          {/* Full Name */}
          <div className="rounded-xl border border-[#29213A] bg-[#0D0B14] p-5">
            <div className="flex items-center gap-3">
              <User size={19} className="text-purple-400" />

              <span className="text-sm text-gray-400">Full Name</span>
            </div>

            <p className="mt-3 font-medium">{profile.name}</p>
          </div>

          {/* Email */}
          <div className="rounded-xl border border-[#29213A] bg-[#0D0B14] p-5">
            <div className="flex items-center gap-3">
              <Mail size={19} className="text-purple-400" />

              <span className="text-sm text-gray-400">Email Address</span>
            </div>

            <p className="mt-3 break-all font-medium">{profile.email}</p>

            <p className="mt-1 text-xs text-gray-500">
              Email cannot be changed here.
            </p>
          </div>

          {/* Role */}
          <div className="rounded-xl border border-[#29213A] bg-[#0D0B14] p-5">
            <div className="flex items-center gap-3">
              <ShieldCheck size={19} className="text-purple-400" />

              <span className="text-sm text-gray-400">Account Role</span>
            </div>

            <p className="mt-3 font-medium">{profile.role}</p>
          </div>

          {/* Registration Date */}
          <div className="rounded-xl border border-[#29213A] bg-[#0D0B14] p-5">
            <div className="flex items-center gap-3">
              <CalendarDays size={19} className="text-purple-400" />

              <span className="text-sm text-gray-400">Registration Date</span>
            </div>

            <p className="mt-3 font-medium">{formatDate(profile.createdAt)}</p>
          </div>
        </div>
      </div>

      {/* Account Security */}
      <div className="flex gap-4 rounded-2xl border border-purple-500/20 bg-purple-500/[0.06] p-5">
        <ShieldCheck size={24} className="shrink-0 text-purple-400" />

        <div>
          <h3 className="text-sm font-semibold text-purple-300">
            Account Security
          </h3>

          <p className="mt-1 text-sm leading-6 text-gray-400">
            Your account is protected using JWT authentication. Sensitive
            information such as your password is never displayed on this page.
          </p>
        </div>
      </div>

      {/* Edit Profile Modal */}
      {editMode && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 p-4 backdrop-blur-sm">
          <div className="w-full max-w-md rounded-2xl border border-[#393047] bg-[#15121F] p-6 shadow-2xl">
            <div className="mb-6 flex items-center justify-between">
              <div>
                <h2 className="text-lg font-semibold">Edit Profile</h2>

                <p className="mt-1 text-xs text-gray-500">
                  Update your personal information.
                </p>
              </div>

              <button
                onClick={() => setEditMode(false)}
                className="rounded-lg p-2 text-gray-400 transition hover:bg-white/5 hover:text-white"
              >
                <X size={19} />
              </button>
            </div>

            <form onSubmit={handleUpdate}>
              <label className="mb-2 block text-sm text-gray-300">
                Full Name
              </label>

              <input
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                maxLength={100}
                placeholder="Enter your full name"
                className="w-full rounded-xl border border-[#393047] bg-[#0D0B14] px-4 py-3 text-white outline-none transition focus:border-purple-500"
                required
              />

              <p className="mt-2 text-xs text-gray-500">
                Maximum 100 characters.
              </p>

              <div className="mt-7 flex gap-3">
                <button
                  type="button"
                  onClick={() => setEditMode(false)}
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
                      Saving...
                    </>
                  ) : (
                    <>
                      <Save size={16} />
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
