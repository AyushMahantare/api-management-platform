import { useEffect, useState } from "react";
import { Plus } from "lucide-react";

import {
  requestSeries,
  topEndpoints,
  recentApiKeys,
  recentActivity,
} from "../data/mock";

import { getAnalyticsOverview } from "../services/analyticsService";

import StatCard from "../components/StatCard";
import GaugeCard from "../components/GaugeCard";
import RingCard from "../components/RingCard";
import SecurityPanel from "../components/SecurityPanel";
import AreaChartCard from "../components/AreaChartCard";
import BarChartCard from "../components/BarChartCard";
import MetricTile from "../components/MetricTile";
import DataTable from "../components/DataTable";
import ActivityFeed from "../components/ActivityFeed";
import { getUserProfile } from "../services/authService";
export default function Dashboard() {
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [overview, setOverview] = useState(null);
  const [userName, setUserName] = useState("");
  // Read compact dashboard preference
  const [compactMode, setCompactMode] = useState(() => {
    try {
      const savedPreferences = JSON.parse(
        localStorage.getItem("apipilot-preferences") || "{}",
      );

      return savedPreferences.compactDashboard ?? false;
    } catch {
      return false;
    }
  });

  // Fetch dashboard analytics
  useEffect(() => {
    const fetchOverview = async () => {
      try {
        setLoading(true);
        setError("");

        const data = await getAnalyticsOverview();
        setOverview(data);
      } catch (err) {
        console.error("Dashboard analytics error:", err);
        setError("Unable to load dashboard analytics.");
      } finally {
        setLoading(false);
      }
    };

    fetchOverview();
  }, []);

  useEffect(() => {
    const fetchUserProfile = async () => {
      try {
        const response = await getUserProfile();
        setUserName(response.data.name);
      } catch (error) {
        console.error("Failed to fetch user profile:", error);
      }
    };

    fetchUserProfile();
  }, []);

  // Listen for preference changes
  useEffect(() => {
    const updateCompactMode = () => {
      try {
        const savedPreferences = JSON.parse(
          localStorage.getItem("apipilot-preferences") || "{}",
        );

        setCompactMode(savedPreferences.compactDashboard ?? false);
      } catch {
        setCompactMode(false);
      }
    };

    window.addEventListener("storage", updateCompactMode);
    window.addEventListener("preferencesUpdated", updateCompactMode);

    return () => {
      window.removeEventListener("storage", updateCompactMode);
      window.removeEventListener("preferencesUpdated", updateCompactMode);
    };
  }, []);

  const totalRequests = overview?.totalRequests ?? 0;
  const successfulRequests = overview?.successfulRequests ?? 0;
  const failedRequests = overview?.failedRequests ?? 0;
  const averageResponseTime = overview?.averageResponseTimeMs ?? 0;

  const errorRate =
    totalRequests > 0
      ? ((failedRequests / totalRequests) * 100).toFixed(1)
      : "0.0";

  const successRate =
    totalRequests > 0
      ? ((successfulRequests / totalRequests) * 100).toFixed(1)
      : "0.0";

  const stats = [
    {
      title: "Total API Calls",
      value: totalRequests.toLocaleString(),
      delta: "",
      trend: "up",
      label: "All recorded requests",
      icon: "activity",
    },
    {
      title: "Successful Requests",
      value: successfulRequests.toLocaleString(),
      delta: "",
      trend: "up",
      label: "Successful API calls",
      icon: "key",
    },
    {
      title: "Avg. Latency",
      value: `${averageResponseTime.toFixed(2)} ms`,
      delta: "",
      trend: "down-good",
      label: "Average response time",
      icon: "gauge",
    },
    {
      title: "Error Rate",
      value: `${errorRate}%`,
      delta: "",
      trend: "up-bad",
      label: `${failedRequests} failed requests`,
      icon: "alert",
    },
  ];

  const quota = {
    used: totalRequests,
    total: "—",
    remaining: "—",
  };

  const rateLimit = {
    withinLimit: 0,
    throttled: 0,
    blocked: 0,
  };

  const sectionGap = compactMode ? "gap-2" : "gap-4";

  return (
    <div
      className={`@container flex w-full min-w-0 flex-col ${
        compactMode ? "gap-3" : "gap-6"
      }`}
    >
      <div className="flex flex-col gap-4 @2xl:flex-row @2xl:items-end @2xl:justify-between">
        <div>
          <h2 className="text-xl font-semibold tracking-tight text-white">
            Welcome back, {userName || "there"}!
          </h2>

          <p className="mt-1 text-sm text-text-secondary">
            Your APIs handled{" "}
            <span className="font-medium text-white">
              {successRate}% successful requests
            </span>
            .
          </p>
        </div>

        <div className="flex items-center gap-3">
          <span className="inline-flex items-center gap-2 rounded-lg border border-emerald-400/20 bg-emerald-400/10 px-3 py-2 text-xs font-medium text-emerald-300">
            <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
            Analytics connected
          </span>

          <button className="inline-flex shrink-0 items-center gap-2 rounded-lg bg-primary px-3.5 py-2 text-xs font-medium text-white transition hover:bg-violet-500">
            <Plus size={14} />
            Create API key
          </button>
        </div>
      </div>

      {error && (
        <div className="rounded-lg border border-red-500/20 bg-red-500/10 px-4 py-3 text-sm text-red-300">
          {error}
        </div>
      )}

      <section
        className={`grid ${sectionGap} @md:grid-cols-2 @4xl:grid-cols-4`}
      >
        {stats.map((stat) => (
          <StatCard key={stat.title} {...stat} loading={loading} />
        ))}
      </section>

      <section className={`grid ${sectionGap} @3xl:grid-cols-3`}>
        <GaugeCard
          used={quota.used}
          total={quota.total}
          remaining={quota.remaining}
          loading={loading}
        />

        <RingCard stats={rateLimit} loading={loading} />

        <SecurityPanel />
      </section>

      <section className={`grid ${sectionGap} @5xl:grid-cols-3`}>
        <AreaChartCard series={requestSeries} loading={loading} />
        <BarChartCard endpoints={topEndpoints.data} loading={loading} />
      </section>

      <section className={`grid grid-cols-2 ${sectionGap} @4xl:grid-cols-4`}>
        <MetricTile
          metric={{
            label: "Successful Requests",
            value: successfulRequests.toLocaleString(),
          }}
        />

        <MetricTile
          metric={{
            label: "Failed Requests",
            value: failedRequests.toLocaleString(),
          }}
        />

        <MetricTile
          metric={{
            label: "Average Latency",
            value: `${averageResponseTime.toFixed(2)} ms`,
          }}
        />

        <MetricTile
          metric={{
            label: "Success Rate",
            value: `${successRate}%`,
          }}
        />
      </section>

      <section className={`grid ${sectionGap} @5xl:grid-cols-3`}>
        <DataTable keys={recentApiKeys.data} loading={loading} />
        <ActivityFeed activities={recentActivity.data} loading={loading} />
      </section>

      <footer className="border-t border-card-border pt-5 text-center">
        <p className="text-[11px] text-text-secondary">
          ApiPilot Dashboard · API Management & Usage Analytics
        </p>
      </footer>
    </div>
  );
}
