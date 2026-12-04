import { useId } from "react";
import Card, { CardHeader } from "./Card";
import LoadingSkeleton from "./LoadingSkeleton";

const ARC = "M 20 100 A 80 80 0 0 1 180 100";
const ARC_LENGTH = Math.PI * 80;

export default function GaugeCard({
  used = 0,
  total = "—",
  remaining = "—",
  loading,
}) {
  const gradientId = `quota-${useId().replace(/:/g, "")}`;

  if (loading) {
    return (
      <Card>
        <LoadingSkeleton className="h-4 w-28" />
        <LoadingSkeleton className="mx-auto mt-6 h-24 w-44" />
        <LoadingSkeleton className="mt-6 h-10 w-full" />
      </Card>
    );
  }

  const pct = Math.min(100, Math.max(0, used));

  return (
    <Card>
      <CardHeader
        title="Monthly Quota"
        description="Requests used this billing cycle"
        action={
          <span className="rounded-md bg-white/5 px-2 py-1 text-[10px] font-medium text-text-secondary">
            Monthly
          </span>
        }
      />

      <div className="relative mx-auto mt-6 w-full max-w-[220px]">
        <svg viewBox="0 0 200 110" className="w-full overflow-visible">
          <path
            d={ARC}
            fill="none"
            stroke="#2A2340"
            strokeWidth="12"
            strokeLinecap="round"
          />
          <path
            d={ARC}
            fill="none"
            stroke={`url(#${gradientId})`}
            strokeWidth="12"
            strokeLinecap="round"
            strokeDasharray={`${(ARC_LENGTH * pct) / 100} ${ARC_LENGTH}`}
            className="transition-[stroke-dasharray] duration-700"
          />
          <defs>
            <linearGradient id={gradientId}>
              <stop stopColor="#8B5CF6" />
              <stop offset="1" stopColor="#C084FC" />
            </linearGradient>
          </defs>
        </svg>

        <div className="absolute inset-x-0 bottom-0 text-center">
          <p className="text-3xl font-semibold tabular-nums text-white">
            {pct}%
          </p>
          <p className="text-[11px] text-text-secondary">of monthly quota</p>
        </div>
      </div>

      <dl className="mt-6 grid grid-cols-2 gap-4 border-t border-card-border pt-4">
        <div>
          <dt className="text-[11px] text-text-secondary">Monthly limit</dt>
          <dd className="mt-1 text-sm font-semibold tabular-nums text-white">
            {total}
          </dd>
        </div>
        <div className="text-right">
          <dt className="text-[11px] text-text-secondary">Remaining</dt>
          <dd className="mt-1 text-sm font-semibold tabular-nums text-white">
            {remaining}
          </dd>
        </div>
      </dl>
    </Card>
  );
}
