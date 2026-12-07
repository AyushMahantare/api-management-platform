import { useLocation, useNavigate } from "react-router-dom";
import {
  Bell,
  ChevronRight,
  Menu,
  Search,
  Settings,
  Network,
} from "lucide-react";

const titles = {
  "/": "Dashboard",
  "/api-keys": "API Keys",
  "/endpoints": "Endpoints",
  "/analytics": "Usage Analytics",
  "/rate-limits": "Rate Limits",
  "/billing": "Billing",
  "/profile": "Profile",
  "/settings": "Settings",
  "/sign-in": "Sign In",
  "/sign-up": "Sign Up",
};

const iconButton =
  "grid h-9 w-9 shrink-0 place-items-center rounded-xl border border-card-border bg-card text-[#B8B3C9] transition hover:border-purple-500/40 hover:text-purple-300";

export default function Topbar({ onMenu }) {
  const { pathname } = useLocation();
  const navigate = useNavigate();
  const title = titles[pathname] || "Dashboard";

  return (
    <header className="sticky top-0 z-20 flex h-16 w-full min-w-0 items-center justify-between gap-4 border-b border-card-border bg-background/90 px-4 backdrop-blur-xl sm:px-6 lg:px-8">
      <div className="flex min-w-0 items-center gap-3">
        <button
          onClick={onMenu}
          aria-label="Open navigation"
          className="grid h-9 w-9 shrink-0 place-items-center rounded-xl border border-card-border bg-card text-purple-300 lg:hidden"
        >
          <Menu size={18} />
        </button>

        <div className="min-w-0">
          <div className="flex items-center gap-1.5 text-[10px] text-[#9693A5]">
            <span>Pages</span>
            <ChevronRight size={11} className="text-purple-400" />
            <span className="truncate text-purple-300">{title}</span>
          </div>
          <h1 className="truncate text-base font-bold text-white sm:text-lg">
            {title}
          </h1>
        </div>
      </div>

      <div className="flex shrink-0 items-center gap-2">
        <label className="hidden h-9 w-48 items-center gap-2 rounded-xl border border-card-border bg-card px-3 transition focus-within:border-purple-500/60 md:flex xl:w-64">
          <Search size={15} className="shrink-0 text-purple-400" />
          <input
            type="text"
            placeholder="Search endpoints or keys..."
            className="w-full min-w-0 bg-transparent text-xs text-white outline-none placeholder:text-[#777386]"
          />
        </label>

        <button aria-label="Notifications" className={`relative ${iconButton}`}>
          <Bell size={17} />
          <span className="absolute right-2 top-2 h-2 w-2 rounded-full border-2 border-card bg-purple-400" />
        </button>

        <button
          onClick={() => navigate("/settings")}
          aria-label="Settings"
          className={`hidden sm:grid ${iconButton}`}
        >
          <Settings size={17} />
        </button>

        <button
          onClick={() => navigate("/profile")}
          aria-label="Open profile"
          title="Open profile"
          className="grid h-9 w-9 shrink-0 place-items-center rounded-xl border border-purple-400/40 bg-gradient-to-br from-purple-600 to-violet-500 text-white shadow-lg shadow-purple-900/30 transition hover:scale-105 hover:shadow-purple-500/30"
        >
          <Network size={19} strokeWidth={2.2} />
        </button>
      </div>
    </header>
  );
}
