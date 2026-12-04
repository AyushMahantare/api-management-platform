import {
  AlertTriangle,
  CheckCircle2,
  KeyRound,
  ShieldOff,
  UserPlus,
} from "lucide-react";
import Card, { CardHeader } from "./Card";
import LoadingSkeleton from "./LoadingSkeleton";

const config = {
  key: { Icon: KeyRound, tone: "text-violet-300" },
  success: { Icon: CheckCircle2, tone: "text-emerald-400" },
  warning: { Icon: AlertTriangle, tone: "text-amber-400" },
  revoke: { Icon: ShieldOff, tone: "text-rose-400" },
  user: { Icon: UserPlus, tone: "text-sky-400" },
};

export default function ActivityFeed({ activities = [], loading }) {
  if (loading) {
    return (
      <Card>
        <LoadingSkeleton className="h-4 w-32" />
        {Array.from({ length: 5 }).map((_, i) => (
          <LoadingSkeleton key={i} className="mt-5 h-8 w-full" />
        ))}
      </Card>
    );
  }

  return (
    <Card className="col-span-full @5xl:col-span-1">
      <CardHeader
        title="Recent Activity"
        action={
          <button className="text-xs font-medium text-secondary hover:text-highlight">
            See all
          </button>
        }
      />

      <ol className="mt-5">
        {activities.map((item, index) => {
          const { Icon, tone } = config[item.type] ?? config.success;
          const isLast = index === activities.length - 1;

          return (
            <li key={item.id} className="relative flex gap-3 pb-5 last:pb-0">
              {!isLast && (
                <span
                  aria-hidden="true"
                  className="absolute bottom-0 left-[15px] top-8 w-px bg-card-border"
                />
              )}

              <div
                className={`relative grid h-8 w-8 shrink-0 place-items-center rounded-lg bg-white/[.04] ring-1 ring-inset ring-card-border ${tone}`}
              >
                <Icon size={14} />
              </div>

              <div className="min-w-0 flex-1 pt-0.5">
                <p className="text-xs font-medium text-white">{item.title}</p>
                <p className="mt-0.5 truncate text-[11px] text-text-secondary">
                  {item.detail}
                </p>
                <p className="mt-1 text-[10px] text-[#777386]">{item.time}</p>
              </div>
            </li>
          );
        })}
      </ol>
    </Card>
  );
}
