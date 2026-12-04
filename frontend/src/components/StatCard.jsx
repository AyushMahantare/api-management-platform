import {
  Activity,
  AlertTriangle,
  ArrowDownRight,
  ArrowUpRight,
  Gauge,
  KeyRound,
} from "lucide-react";
import Card from "./Card";
import LoadingSkeleton from "./LoadingSkeleton";

const icons = {
  activity: Activity,
  key: KeyRound,
  gauge: Gauge,
  alert: AlertTriangle,
};

export default function StatCard({ title, value, delta, trend, label, icon, loading }) {
  if (loading) {
    return (
      <Card>
        <LoadingSkeleton className="h-3 w-24" />
        <LoadingSkeleton className="mt-5 h-7 w-20" />
        <LoadingSkeleton className="mt-3 h-3 w-32" />
      </Card>
    );
  }

  const Icon = icons[icon] ?? Activity;
  const positive = trend === "up" || trend === "down-good";
  const DeltaIcon = trend?.startsWith("down") ? ArrowDownRight : ArrowUpRight;

  return (
    <Card>
      <div className="flex items-center justify-between">
        <p className="text-xs font-medium text-text-secondary">{title}</p>
        <Icon size={16} className="text-text-secondary" />
      </div>

      <p className="mt-4 text-2xl font-semibold tabular-nums tracking-tight text-white">
        {value}
      </p>

      <div className="mt-2 flex items-center gap-2 text-xs">
        <span
          className={`inline-flex items-center gap-0.5 font-medium ${
            positive ? "text-emerald-400" : "text-rose-400"
          }`}
        >
          <DeltaIcon size={13} />
          {delta}
        </span>
        <span className="text-text-secondary">{label}</span>
      </div>
    </Card>
  );
}