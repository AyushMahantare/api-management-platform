import {
  Bar,
  BarChart,
  CartesianGrid,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import Card, { CardHeader } from "./Card";
import LoadingSkeleton from "./LoadingSkeleton";

const TICK = { fill: "#9693A5", fontSize: 11 };

export default function BarChartCard({ endpoints = [], loading }) {
  if (loading) {
    return (
      <Card>
        <LoadingSkeleton className="h-4 w-32" />
        <LoadingSkeleton className="mt-6 h-72 w-full" />
      </Card>
    );
  }

  return (
    <Card>
      <CardHeader
        title="Top Endpoints"
        description="Requests by endpoint (thousands)"
      />

      <div className="mt-5 h-72 w-full min-w-0">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart
            data={endpoints}
            layout="vertical"
            margin={{ top: 0, right: 12, left: 0, bottom: 0 }}
            barCategoryGap="28%"
          >
            <CartesianGrid stroke="rgba(167,139,250,0.08)" horizontal={false} />

            <XAxis
              type="number"
              tick={TICK}
              axisLine={false}
              tickLine={false}
            />
            <YAxis
              type="category"
              dataKey="endpoint"
              width={112}
              tick={{ ...TICK, fill: "#C9C5D6" }}
              axisLine={false}
              tickLine={false}
            />

            <Tooltip
              cursor={{ fill: "rgba(139,92,246,0.06)" }}
              formatter={(value) => [`${value}K`, "Requests"]}
              contentStyle={{
                background: "#15121F",
                border: "1px solid #29213A",
                borderRadius: 8,
                color: "#F8FAFC",
                fontSize: 11,
              }}
              labelStyle={{ color: "#F8FAFC", marginBottom: 4 }}
            />

            <Bar
              dataKey="requests"
              fill="#8B5CF6"
              radius={[0, 4, 4, 0]}
              maxBarSize={18}
              animationDuration={800}
            />
          </BarChart>
        </ResponsiveContainer>
      </div>
    </Card>
  );
}
