import { ShieldCheck } from "lucide-react";
import Card, { CardHeader } from "./Card";

const checks = [
  { label: "JWT authentication", detail: "Tokens verified on every request" },
  {
    label: "API key validation",
    detail: "Keys checked against the active registry",
  },
  { label: "Rate limiting", detail: "Per-key limits enforced at the gateway" },
];

export default function SecurityPanel() {
  return (
    <Card>
      <CardHeader
        title="Security"
        description="All protection layers are active"
        action={<ShieldCheck size={16} className="text-emerald-400" />}
      />

      <ul className="mt-4 divide-y divide-card-border">
        {checks.map((c) => (
          <li
            key={c.label}
            className="flex items-center justify-between gap-4 py-3"
          >
            <div className="min-w-0">
              <p className="text-xs font-medium text-white">{c.label}</p>
              <p className="mt-0.5 text-[11px] text-text-secondary">
                {c.detail}
              </p>
            </div>
            <span className="inline-flex shrink-0 items-center gap-1.5 text-[11px] font-medium text-emerald-400">
              <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
              Active
            </span>
          </li>
        ))}
      </ul>
    </Card>
  );
}
