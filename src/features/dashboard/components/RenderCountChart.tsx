/**
 * Render count chart using Recharts.
 * Bar chart: one bar per component. Shows all components clearly, no overlapping.
 */

import { useAppSelector } from "@/app/hooks";
import { selectMetricsAsArray } from "@/features/performance/store/selectors";
import {
  Bar,
  BarChart,
  CartesianGrid,
  Cell,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";

const COLORS = ["#58a6ff", "#3fb950", "#d29922", "#f85149", "#a371f7"];

/** Custom tooltip with visible text on dark background */
function ChartTooltip({
  active,
  payload,
  label,
}: {
  active?: boolean;
  payload?: { value: number }[];
  label?: string;
}) {
  if (!active || !payload?.length || !label) return null;
  return (
    <div
      className="rounded-md border border-[#30363d] bg-[#161b22] px-3 py-2 font-mono text-sm shadow-lg"
      style={{ color: "#e6edf3" }}
    >
      <div className="font-semibold text-white">{label}</div>
      <div className="mt-1" style={{ color: "#c9d1d9" }}>
        Count: <span style={{ color: "#fff", fontWeight: 600 }}>{payload[0].value} re-renders</span>
      </div>
    </div>
  );
}

export function RenderCountChart() {
  const metrics = useAppSelector(selectMetricsAsArray);

  if (metrics.length === 0) {
    return (
      <div className="flex h-80 items-center justify-center rounded border border-inspector-border bg-inspector-surface/50 font-mono text-sm text-inspector-muted">
        Go to Try it → click the buttons → come back
      </div>
    );
  }

  const data = metrics.map((m, i) => ({
    name: m.componentName,
    reRenders: m.renderCount,
    fill: COLORS[i % COLORS.length],
  }));

  return (
    <ResponsiveContainer width="100%" height={400}>
      <BarChart
        data={data}
        layout="vertical"
        margin={{ top: 10, right: 30, left: 100, bottom: 10 }}
      >
        <CartesianGrid strokeDasharray="3 3" stroke="#30363d" horizontal={false} />
        <XAxis
          type="number"
          stroke="#8b949e"
          tick={{ fontFamily: "JetBrains Mono", fontSize: 11 }}
          allowDecimals={false}
        />
        <YAxis
          type="category"
          dataKey="name"
          stroke="#8b949e"
          tick={{ fontFamily: "JetBrains Mono", fontSize: 11 }}
          width={90}
        />
        <Tooltip content={<ChartTooltip />} />
        <Bar dataKey="reRenders" radius={[0, 4, 4, 0]}>
          {data.map((entry) => (
            <Cell key={entry.name} fill={entry.fill} />
          ))}
        </Bar>
      </BarChart>
    </ResponsiveContainer>
  );
}
