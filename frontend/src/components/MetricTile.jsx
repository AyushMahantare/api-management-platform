export default function MetricTile({ metric }) {
  return (
    <div className="flex min-w-0 flex-col rounded-xl border border-card-border bg-card p-4">
      <p className="truncate text-xs text-text-secondary">{metric.label}</p>
      <p className="mt-2 truncate text-lg font-semibold tabular-nums text-white">
        {metric.value}
      </p>
      <p className="mt-1 text-[11px] font-medium text-emerald-400">
        {metric.change}
      </p>
    </div>
  );
}
