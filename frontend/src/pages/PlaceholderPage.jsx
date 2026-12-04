import { useLocation } from "react-router-dom";
import { Construction, ArrowUpRight } from "lucide-react";

const descriptions = {
  "/api-keys":
    "Create, rotate, deactivate, and revoke keys used by your applications.",
  "/endpoints": "Register and manage the API endpoints protected by ApiPilot.",
  "/analytics":
    "Explore request volume, latency, response codes, and usage trends.",
  "/rate-limits":
    "Review request limits and monitor throttled or blocked traffic.",
  "/billing":
    "Review your plan, monthly quota, and usage-based billing details.",
  "/profile": "Manage your personal information and workspace identity.",
  "/settings": "Configure security, notifications, and workspace preferences.",
  "/sign-in":
    "The authentication screen will be connected to your Spring Boot login API.",
  "/sign-up":
    "The registration screen will be connected to your Spring Boot registration API.",
};
export default function PlaceholderPage() {
  const { pathname } = useLocation();
  const title =
    pathname
      .split("/")
      .filter(Boolean)
      .join(" ")
      .replace(/-/g, " ")
      .replace(/\b\w/g, (c) => c.toUpperCase()) || "Dashboard";
  return (
    <section className="panel flex min-h-[380px] flex-col items-center justify-center px-6 py-14 text-center">
      <div className="grid h-16 w-16 place-items-center rounded-2xl border border-blue-400/15 bg-blue-500/10 text-blue-300">
        <Construction size={27} />
      </div>
      <h2 className="mt-5 text-xl font-bold">{title}</h2>
      <p className="muted mt-2 max-w-md text-sm leading-6">
        {descriptions[pathname] ||
          "This workspace page is ready for implementation."}
      </p>
      <span className="mt-5 inline-flex items-center gap-2 rounded-lg border border-blue-400/15 bg-blue-500/10 px-3 py-2 text-[10px] font-semibold text-blue-300">
        Coming in the next milestone <ArrowUpRight size={13} />
      </span>
    </section>
  );
}
