import { useState } from "react";
import {
  Area,
  AreaChart,
  CartesianGrid,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import Card, { CardHeader } from "./Card";
import LoadingSkeleton from "./LoadingSkeleton";

const RANGES = ["7D", "30D", "12M"];
const TICK = { fill: "#9693A5", fontSize: 11 };
const formatCount = (v) => (v >= 1000 ? `${v / 1000}k` : v);

export default function AreaChartCard({ series = {}, loading }) {
  const [range, setRange] = useState("30D");

  if (loading) {
    return (
      <Card>
        <LoadingSkeleton className="h-4 w-40" />
        <LoadingSkeleton className="mt-6 h-72 w-full" />
      </Card>
    );
  }

  const data = series[range] ?? [];

  return (
    <Card className="col-span-full @5xl:col-span-2">
      <CardHeader
        title="Requests Overview"
        description="Successful vs failed requests"
        action={
          <div className="flex items-center gap-1 rounded-lg border border-card-border bg-background p-0.5">
            {RANGES.map((r) => (
              <button
                key={r}
                onClick={() => setRange(r)}
                className={`rounded-md px-2.5 py-1 text-[11px] font-medium transition ${
                  range === r
                    ? "bg-white/10 text-white"
                    : "text-text-secondary hover:text-white"
                }`}
              >
                {r}
              </button>
            ))}
          </div>
        }
      />

      <div className="mt-4 flex gap-4 text-[11px] text-text-secondary">
        <span className="flex items-center gap-2">
          <span className="h-2 w-2 rounded-full bg-violet-500" /> Successful
        </span>
        <span className="flex items-center gap-2">
          <span className="h-2 w-2 rounded-full bg-violet-300" /> Failed
        </span>
      </div>

      <div className="mt-4 h-72 w-full min-w-0">
        <ResponsiveContainer width="100%" height="100%">
          <AreaChart
            data={data}
            margin={{ top: 8, right: 8, left: 0, bottom: 0 }}
          >
            <defs>
              <linearGradient id="successFill" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#8B5CF6" stopOpacity={0.3} />
                <stop offset="100%" stopColor="#8B5CF6" stopOpacity={0} />
              </linearGradient>
              <linearGradient id="failedFill" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#C084FC" stopOpacity={0.2} />
                <stop offset="100%" stopColor="#C084FC" stopOpacity={0} />
              </linearGradient>
            </defs>

            <CartesianGrid stroke="rgba(167,139,250,0.08)" vertical={false} />

            <XAxis
              dataKey="label"
              tick={TICK}
              axisLine={false}
              tickLine={false}
              minTickGap={24}
              dy={6}
            />
            <YAxis
              tick={TICK}
              axisLine={false}
              tickLine={false}
              width={44}
              tickFormatter={formatCount}
            />

            <Tooltip
              cursor={{ stroke: "rgba(167,139,250,0.3)" }}
              contentStyle={{
                background: "#15121F",
                border: "1px solid #29213A",
                borderRadius: 8,
                color: "#F8FAFC",
                fontSize: 11,
              }}
              labelStyle={{ color: "#C084FC", marginBottom: 4 }}
            />

            <Area
              type="monotone"
              dataKey="successful"
              name="Successful"
              stroke="#8B5CF6"
              strokeWidth={2}
              fill="url(#successFill)"
              animationDuration={800}
            />
            <Area
              type="monotone"
              dataKey="failed"
              name="Failed"
              stroke="#C084FC"
              strokeWidth={1.5}
              fill="url(#failedFill)"
              animationDuration={900}
            />
          </AreaChart>
        </ResponsiveContainer>
      </div>
    </Card>
  );
}
