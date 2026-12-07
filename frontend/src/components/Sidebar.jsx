import { useEffect, useState } from "react";
import { NavLink, useNavigate } from "react-router-dom";
import {
  Activity,
  Boxes,
  ChartNoAxesCombined,
  CreditCard,
  KeyRound,
  LifeBuoy,
  LogOut,
  PanelLeftClose,
  PanelLeftOpen,
  Settings,
  Shield,
  ShieldCheck,
  UserRound,
  X,
} from "lucide-react";

import { logoutUser, getUserProfile } from "../services/authService";

const sections = [
  {
    title: "Workspace",
    links: [
      { label: "Dashboard", to: "/", icon: Activity },
      { label: "API Keys", to: "/api-keys", icon: KeyRound },
      { label: "Endpoints", to: "/endpoints", icon: Boxes },
      { label: "Usage Analytics", to: "/analytics", icon: ChartNoAxesCombined },
      { label: "Rate Limits", to: "/rate-limits", icon: ShieldCheck },
      { label: "Billing", to: "/billing", icon: CreditCard },
    ],
  },
  {
    title: "Account",
    links: [
      { label: "Profile", to: "/profile", icon: UserRound },
      { label: "Settings", to: "/settings", icon: Settings },
    ],
  },
];

export default function Sidebar({
  open,
  collapsed,
  onClose,
  onToggleCollapse,
}) {
  const navigate = useNavigate();

  // Logged-in user information
  const [user, setUser] = useState(null);

  useEffect(() => {
    const fetchProfile = async () => {
      try {
        const response = await getUserProfile();
        setUser(response.data);
      } catch (error) {
        console.error("Failed to load sidebar profile:", error);
      }
    };

    fetchProfile();
  }, []);

  // Dynamic user name, initials and role
  const userName = user?.name || "User";

  const userInitials = userName
    .split(" ")
    .filter(Boolean)
    .map((part) => part[0])
    .join("")
    .slice(0, 2)
    .toUpperCase();

  const userRole = user?.role || "USER";

  const hideWhenCollapsed = collapsed ? "lg:hidden" : "";

  const linkClass = ({ isActive }) =>
    `group flex h-10 items-center gap-3 rounded-xl px-3 text-[13px] font-medium transition-colors ${
      collapsed ? "lg:justify-center lg:px-0" : ""
    } ${
      isActive
        ? "bg-purple-500/15 text-white ring-1 ring-inset ring-purple-400/20"
        : "text-[#A6A2B5] hover:bg-purple-500/10 hover:text-purple-300"
    }`;

  const handleLogout = () => {
    logoutUser();
    onClose?.();
    navigate("/sign-in", { replace: true });
  };

  return (
    <>
      {open && (
        <button
          aria-label="Close navigation"
          onClick={onClose}
          className="fixed inset-0 z-40 bg-black/60 backdrop-blur-sm lg:hidden"
        />
      )}

      <aside
        className={`fixed inset-y-0 left-0 z-50 flex h-screen w-[260px] flex-col overflow-hidden border-r border-card-border bg-sidebar transition-[width,transform] duration-300 ease-in-out lg:sticky lg:top-0 lg:z-30 lg:translate-x-0 ${
          collapsed ? "lg:w-[76px]" : "lg:w-[248px]"
        } ${open ? "translate-x-0" : "-translate-x-full"}`}
      >
        {/* Brand */}
        <div className="flex h-16 shrink-0 items-center justify-between border-b border-card-border px-4">
          <div className="flex min-w-0 items-center gap-3">
            <div className="grid h-9 w-9 shrink-0 place-items-center rounded-xl bg-gradient-to-br from-purple-600 to-violet-400 text-white shadow-lg shadow-purple-500/20">
              <Shield size={18} />
            </div>

            <div className={`min-w-0 ${hideWhenCollapsed}`}>
              <p className="truncate text-base font-extrabold tracking-tight text-white">
                ApiPilot
              </p>
              <p className="truncate text-[9px] font-semibold uppercase tracking-[0.16em] text-[#777386]">
                Developer platform
              </p>
            </div>
          </div>

          <button
            onClick={onClose}
            aria-label="Close menu"
            className="rounded-lg p-1.5 text-[#9693A5] hover:bg-purple-500/10 lg:hidden"
          >
            <X size={18} />
          </button>
        </div>

        {/* Navigation */}
        <nav className="flex-1 overflow-x-hidden overflow-y-auto px-3 py-5">
          {sections.map((section) => (
            <div key={section.title} className="mb-6 last:mb-0">
              <p
                className={`mb-2 px-3 text-[10px] font-bold uppercase tracking-[0.17em] text-[#777386] ${hideWhenCollapsed}`}
              >
                {section.title}
              </p>

              {collapsed && (
                <div className="mx-auto mb-2 hidden h-px w-8 bg-card-border lg:block" />
              )}

              <div className="space-y-1">
                {section.links.map(({ label, to, icon: Icon }) => (
                  <NavLink
                    key={to}
                    to={to}
                    end={to === "/"}
                    onClick={onClose}
                    title={collapsed ? label : undefined}
                    className={linkClass}
                  >
                    <Icon size={18} className="shrink-0" strokeWidth={1.8} />
                    <span className={`truncate ${hideWhenCollapsed}`}>
                      {label}
                    </span>
                  </NavLink>
                ))}
              </div>
            </div>
          ))}
        </nav>

        {/* Footer */}
        <div className="shrink-0 space-y-3 border-t border-card-border p-3">
          <div
            className={`rounded-xl border border-purple-500/20 bg-purple-500/[0.07] p-3.5 ${hideWhenCollapsed}`}
          >
            <LifeBuoy size={18} className="mb-2.5 text-purple-300" />

            <p className="text-xs font-semibold text-white">Need help?</p>

            <p className="mt-1 text-[11px] leading-relaxed text-[#9693A5]">
              Guides and API documentation.
            </p>

            <a
              href="https://api-management-platform-production-f53e575b.up.railway.app/swagger-ui/index.html"
              target="_blank"
              rel="noreferrer"
              className="mt-3 block rounded-lg bg-purple-600 px-3 py-2 text-center text-[11px] font-semibold text-white transition hover:bg-purple-500"
            >
              Documentation ↗
            </a>
          </div>

          {/* Dynamic User Profile */}
          <div
            className={`flex items-center gap-3 rounded-xl p-2 ${
              collapsed ? "lg:justify-center" : ""
            }`}
          >
            <div
              title={userName}
              className="grid h-9 w-9 shrink-0 place-items-center rounded-full bg-gradient-to-br from-purple-600 to-violet-400 text-xs font-bold text-white"
            >
              {userInitials || "U"}
            </div>

            <div className={`min-w-0 flex-1 ${hideWhenCollapsed}`}>
              <p className="truncate text-xs font-semibold text-white">
                {userName}
              </p>

              <p className="truncate text-[11px] text-[#9693A5]">{userRole}</p>
            </div>
          </div>

          {/* Logout */}
          <button
            onClick={handleLogout}
            title="Logout"
            className={`flex h-10 w-full items-center gap-3 rounded-xl px-3 text-[13px] font-medium text-red-400 transition hover:bg-red-500/10 hover:text-red-300 ${
              collapsed ? "lg:justify-center lg:px-0" : ""
            }`}
          >
            <LogOut size={18} className="shrink-0" />
            <span className={hideWhenCollapsed}>Logout</span>
          </button>

          {/* Collapse Sidebar */}
          <button
            onClick={onToggleCollapse}
            aria-label={collapsed ? "Expand sidebar" : "Collapse sidebar"}
            title={collapsed ? "Expand sidebar" : "Collapse sidebar"}
            className="hidden h-9 w-full items-center justify-center gap-2 rounded-xl text-xs font-medium text-[#9693A5] transition hover:bg-purple-500/10 hover:text-purple-300 lg:flex"
          >
            {collapsed ? (
              <PanelLeftOpen size={17} />
            ) : (
              <>
                <PanelLeftClose size={17} />
                <span>Collapse</span>
              </>
            )}
          </button>
        </div>
      </aside>
    </>
  );
}
