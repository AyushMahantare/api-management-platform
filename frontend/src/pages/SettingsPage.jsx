import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  Settings,
  User,
  ShieldCheck,
  Palette,
  LayoutDashboard,
  LogOut,
  RefreshCw,
  CheckCircle2,
  AlertCircle,
  Moon,
  Sun,
  Bell,
  X,
} from "lucide-react";

import { getUserProfile } from "../services/profileService";
import { logoutUser } from "../services/authService";

export default function SettingsPage() {
  const navigate = useNavigate();

  const [profile, setProfile] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  const [showLogoutConfirm, setShowLogoutConfirm] = useState(false);

  const [preferences, setPreferences] = useState(() => {
    try {
      const saved = localStorage.getItem("apipilot-preferences");

      return saved
        ? {
            theme: "dark",
            compactDashboard: false,
            notifications: true,
            ...JSON.parse(saved),
          }
        : {
            theme: "dark",
            compactDashboard: false,
            notifications: true,
          };
    } catch {
      return {
        theme: "dark",
        compactDashboard: false,
        notifications: true,
      };
    }
  });

  useEffect(() => {
    fetchProfile();
  }, []);
  // Apply selected theme to the entire application
  useEffect(() => {
    document.documentElement.classList.toggle(
      "light-theme",
      preferences.theme === "light",
    );
  }, [preferences.theme]);

  const fetchProfile = async () => {
    try {
      setLoading(true);
      setError("");

      const response = await getUserProfile();

      if (!response?.success) {
        throw new Error(response?.message || "Unable to load account.");
      }

      setProfile(response.data);
    } catch (err) {
      setError(
        err.response?.data?.message ||
          err.message ||
          "Failed to load account information.",
      );
    } finally {
      setLoading(false);
    }
  };

  const savePreferences = (updatedPreferences) => {
    setPreferences(updatedPreferences);

    localStorage.setItem(
      "apipilot-preferences",
      JSON.stringify(updatedPreferences),
    );

    window.dispatchEvent(new Event("preferencesUpdated"));

    setSuccess("Your preferences have been saved.");
    setError("");
  };

  const handleLogout = () => {
    logoutUser();
    navigate("/sign-in", { replace: true });
  };

  return (
    <div className="space-y-7 text-white">
      {/* Header */}
      <div>
        <div className="mb-2 flex items-center gap-2 text-sm text-purple-400">
          <Settings size={17} />
          Account Configuration
        </div>

        <h1 className="text-2xl font-bold sm:text-3xl">Settings</h1>

        <p className="mt-2 text-sm text-[#9693A5]">
          Manage your account, appearance, security and dashboard preferences.
        </p>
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

      {/* Account Information */}
      <section className="rounded-2xl border border-[#29213A] bg-[#15121F] p-6">
        <div className="mb-5 flex items-center gap-3">
          <div className="rounded-xl bg-purple-500/10 p-3">
            <User className="text-purple-400" size={21} />
          </div>

          <div>
            <h2 className="font-semibold">Account Information</h2>
            <p className="text-xs text-gray-500">
              Your registered account details.
            </p>
          </div>
        </div>

        {loading ? (
          <div className="flex items-center gap-2 py-5 text-sm text-purple-400">
            <RefreshCw size={17} className="animate-spin" />
            Loading account...
          </div>
        ) : profile ? (
          <div className="grid gap-4 sm:grid-cols-2">
            <div className="rounded-xl border border-[#29213A] bg-[#0D0B14] p-4">
              <p className="text-xs text-gray-500">Full Name</p>
              <p className="mt-2 font-medium">{profile.name}</p>
            </div>

            <div className="rounded-xl border border-[#29213A] bg-[#0D0B14] p-4">
              <p className="text-xs text-gray-500">Email Address</p>
              <p className="mt-2 break-all font-medium">{profile.email}</p>
            </div>

            <div className="rounded-xl border border-[#29213A] bg-[#0D0B14] p-4">
              <p className="text-xs text-gray-500">Account Role</p>
              <p className="mt-2 font-medium">{profile.role}</p>
            </div>

            <div className="rounded-xl border border-[#29213A] bg-[#0D0B14] p-4">
              <p className="text-xs text-gray-500">Account Status</p>
              <p className="mt-2 font-medium text-emerald-400">
                {profile.status}
              </p>
            </div>
          </div>
        ) : (
          <button
            onClick={fetchProfile}
            className="flex items-center gap-2 rounded-lg border border-[#393047] px-4 py-2 text-sm hover:border-purple-500"
          >
            <RefreshCw size={16} />
            Retry
          </button>
        )}
      </section>

      {/* Appearance */}
      <section className="rounded-2xl border border-[#29213A] bg-[#15121F] p-6">
        <div className="mb-5 flex items-center gap-3">
          <div className="rounded-xl bg-purple-500/10 p-3">
            <Palette className="text-purple-400" size={21} />
          </div>

          <div>
            <h2 className="font-semibold">Appearance</h2>
            <p className="text-xs text-gray-500">
              Choose your preferred interface appearance.
            </p>
          </div>
        </div>

        <div className="flex flex-col justify-between gap-4 rounded-xl border border-[#29213A] bg-[#0D0B14] p-4 sm:flex-row sm:items-center">
          <div className="flex items-center gap-3">
            {preferences.theme === "dark" ? (
              <Moon size={20} className="text-purple-400" />
            ) : (
              <Sun size={20} className="text-purple-400" />
            )}

            <div>
              <p className="text-sm font-medium">Dark Appearance</p>
              <p className="mt-1 text-xs text-gray-500">
                Select your preferred theme.
              </p>
            </div>
          </div>

          <button
            onClick={() =>
              savePreferences({
                ...preferences,
                theme: preferences.theme === "dark" ? "light" : "dark",
              })
            }
            className={`relative h-7 w-14 rounded-full transition ${
              preferences.theme === "dark" ? "bg-purple-600" : "bg-gray-600"
            }`}
            aria-label="Toggle appearance preference"
          >
            <span
              className={`absolute top-1 h-5 w-5 rounded-full bg-white transition ${
                preferences.theme === "dark" ? "left-8" : "left-1"
              }`}
            />
          </button>
        </div>

        <p className="mt-3 text-xs text-gray-500">
          Your appearance preference is saved automatically.
        </p>
      </section>

      {/* Dashboard Preferences */}
      <section className="rounded-2xl border border-[#29213A] bg-[#15121F] p-6">
        <div className="mb-5 flex items-center gap-3">
          <div className="rounded-xl bg-purple-500/10 p-3">
            <LayoutDashboard className="text-purple-400" size={21} />
          </div>

          <div>
            <h2 className="font-semibold">Dashboard Preferences</h2>
            <p className="text-xs text-gray-500">
              Customize your dashboard experience.
            </p>
          </div>
        </div>

        <div className="space-y-4">
          <label className="flex cursor-pointer items-center justify-between gap-4 rounded-xl border border-[#29213A] bg-[#0D0B14] p-4">
            <div>
              <p className="text-sm font-medium">Compact Dashboard</p>
              <p className="mt-1 text-xs text-gray-500">
                Save your preference for a compact dashboard layout.
              </p>
            </div>

            <input
              type="checkbox"
              checked={preferences.compactDashboard}
              onChange={(e) =>
                savePreferences({
                  ...preferences,
                  compactDashboard: e.target.checked,
                })
              }
              className="h-5 w-5 accent-purple-500"
            />
          </label>

          <label className="flex cursor-pointer items-center justify-between gap-4 rounded-xl border border-[#29213A] bg-[#0D0B14] p-4">
            <div className="flex items-center gap-3">
              <Bell size={19} className="text-purple-400" />

              <div>
                <p className="text-sm font-medium">Notifications</p>
                <p className="mt-1 text-xs text-gray-500">
                  Save your notification preference.
                </p>
              </div>
            </div>

            <input
              type="checkbox"
              checked={preferences.notifications}
              onChange={(e) =>
                savePreferences({
                  ...preferences,
                  notifications: e.target.checked,
                })
              }
              className="h-5 w-5 accent-purple-500"
            />
          </label>
        </div>
      </section>

      {/* Security */}
      <section className="rounded-2xl border border-[#29213A] bg-[#15121F] p-6">
        <div className="mb-5 flex items-center gap-3">
          <div className="rounded-xl bg-purple-500/10 p-3">
            <ShieldCheck className="text-purple-400" size={21} />
          </div>

          <div>
            <h2 className="font-semibold">Security</h2>
            <p className="text-xs text-gray-500">
              Information about your account protection.
            </p>
          </div>
        </div>

        <div className="rounded-xl border border-emerald-500/20 bg-emerald-500/5 p-4">
          <div className="flex items-center gap-2 text-sm font-medium text-emerald-400">
            <ShieldCheck size={18} />
            JWT Authentication Enabled
          </div>

          <p className="mt-2 text-xs leading-6 text-gray-400">
            ApiPilot uses JSON Web Tokens (JWT) to authenticate users and
            protect dashboard endpoints. Your password is not displayed or
            stored in browser localStorage.
          </p>
        </div>
      </section>

      {/* Session Management */}
      <section className="rounded-2xl border border-red-500/20 bg-[#15121F] p-6">
        <div className="mb-5 flex items-center gap-3">
          <div className="rounded-xl bg-red-500/10 p-3">
            <LogOut className="text-red-400" size={21} />
          </div>

          <div>
            <h2 className="font-semibold">Session Management</h2>
            <p className="text-xs text-gray-500">
              Manage your current login session.
            </p>
          </div>
        </div>

        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
          <div>
            <p className="text-sm font-medium">Sign out of ApiPilot</p>
            <p className="mt-1 text-xs text-gray-500">
              You will need to sign in again to access your dashboard.
            </p>
          </div>

          <button
            onClick={() => setShowLogoutConfirm(true)}
            className="flex items-center justify-center gap-2 rounded-xl border border-red-500/30 bg-red-500/10 px-5 py-3 text-sm font-semibold text-red-400 transition hover:bg-red-500/20"
          >
            <LogOut size={17} />
            Logout
          </button>
        </div>
      </section>

      {/* Logout Confirmation */}
      {showLogoutConfirm && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 p-4 backdrop-blur-sm">
          <div className="w-full max-w-sm rounded-2xl border border-[#393047] bg-[#15121F] p-6">
            <h2 className="text-lg font-semibold">Confirm Logout</h2>

            <p className="mt-2 text-sm leading-6 text-gray-400">
              Are you sure you want to log out of your ApiPilot account?
            </p>

            <div className="mt-6 flex gap-3">
              <button
                onClick={() => setShowLogoutConfirm(false)}
                className="flex-1 rounded-xl border border-[#393047] px-4 py-3 text-sm text-gray-300 hover:bg-white/5"
              >
                Cancel
              </button>

              <button
                onClick={handleLogout}
                className="flex-1 rounded-xl bg-red-600 px-4 py-3 text-sm font-semibold text-white hover:bg-red-500"
              >
                Yes, Logout
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
