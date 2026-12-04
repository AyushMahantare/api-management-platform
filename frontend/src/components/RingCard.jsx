import Card, { CardHeader } from "./Card";
import LoadingSkeleton from "./LoadingSkeleton";

export default function RingCard({ stats, loading }) {
  if (loading) {
    return (
      <Card>
        <LoadingSkeleton className="h-4 w-32" />
        <LoadingSkeleton className="mx-auto mt-6 h-32 w-32 rounded-full" />
        <LoadingSkeleton className="mt-6 h-16 w-full" />
      </Card>
    );
  }

  const segments = [
    { label: "Within limit", value: stats.withinLimit, color: "#10B981" },
    { label: "Throttled", value: stats.throttled, color: "#F59E0B" },
    { label: "Blocked", value: stats.blocked, color: "#F43F5E" },
  ];

  const total = segments.reduce((sum, s) => sum + s.value, 0) || 1;
  const healthy = Math.round((stats.withinLimit / total) * 100);

  let cursor = 0;
  const gradient = segments
    .map(({ value, color }) => {
      const start = cursor;
      cursor += (value / total) * 100;
      return `${color} ${start}% ${cursor}%`;
    })
    .join(", ");

  return (
    <Card>
      <CardHeader
        title="Rate Limit Health"
        description="Request outcomes this period"
      />

      <div className="my-6 flex justify-center">
        <div
          className="grid aspect-square w-32 place-items-center rounded-full"
          style={{ background: `conic-gradient(${gradient})` }}
        >
          <div className="grid aspect-square w-[104px] place-items-center rounded-full bg-card">
            <div className="text-center">
              <p className="text-2xl font-semibold tabular-nums text-white">
                {healthy}%
              </p>
              <p className="text-[10px] text-text-secondary">Healthy</p>
            </div>
          </div>
        </div>
      </div>

      <ul className="mt-auto space-y-2.5">
        {segments.map((s) => (
          <li
            key={s.label}
            className="flex items-center justify-between text-xs"
          >
            <span className="flex items-center gap-2 text-text-secondary">
              <span
                className="h-2 w-2 rounded-full"
                style={{ background: s.color }}
              />
              {s.label}
            </span>
            <span className="font-medium tabular-nums text-white">
              {s.value}%
            </span>
          </li>
        ))}
      </ul>
    </Card>
  );
}
