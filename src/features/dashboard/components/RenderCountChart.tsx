/**
 * Render count chart using Recharts.
 * Visualizes component render frequency over time.
 */

import { useAppSelector } from "@/app/hooks";
import {
  selectMetricsAsArray,
  selectRenderHistory,
} from "@/features/performance/store/selectors";
import { useMemo } from "react";
import {
  Area,
  AreaChart,
  CartesianGrid,
  Legend,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";

/** Transform history into Recharts-compatible format */
function useChartData() {
  const history = useAppSelector(selectRenderHistory);
  const metrics = useAppSelector(selectMetricsAsArray);

  return useMemo(() => {
    const componentNames = [...new Set(history.map((p) => p.componentName))];
    const sorted = [...history].sort(
      (a, b) =>
        new Date(a.timestamp).getTime() - new Date(b.timestamp).getTime(),
    );

    // Group by time (second precision) and component - take latest count per component per second
    const timeMap = new Map<
      string,
      { time: string; timestamp: number; [key: string]: string | number }
    >();
    sorted.forEach((p) => {
      const ts = new Date(p.timestamp).getTime();
      const key = new Date(p.timestamp).toLocaleTimeString("en-US", {
        hour12: false,
        hour: "2-digit",
        minute: "2-digit",
        second: "2-digit",
      });
      if (!timeMap.has(key)) {
        timeMap.set(key, { time: key, timestamp: ts });
      }
      const row = timeMap.get(key)!;
      row[p.componentName] = p.renderCount;
    });

    const data = Array.from(timeMap.values())
      .sort((a, b) => a.timestamp - b.timestamp)
      .slice(-50);

    return { data, componentNames: componentNames.slice(0, 5) };
  }, [history, metrics]);
}

const COLORS = ["#58a6ff", "#3fb950", "#d29922", "#f85149", "#a371f7"];

export function RenderCountChart() {
  const { data, componentNames } = useChartData();

  if (data.length === 0) {
    return (
      <div className="flex h-64 items-center justify-center rounded border border-inspector-border bg-inspector-surface/50 font-mono text-sm text-inspector-muted">
        Interact with demo components to see render data
      </div>
    );
  }

  return (
    <ResponsiveContainer width="100%" height={280}>
      <AreaChart
        data={data}
        margin={{ top: 10, right: 30, left: 0, bottom: 0 }}
      >
        <CartesianGrid strokeDasharray="3 3" stroke="#30363d" />
        <XAxis
          dataKey="time"
          stroke="#8b949e"
          tick={{ fontFamily: "JetBrains Mono", fontSize: 10 }}
        />
        <YAxis
          stroke="#8b949e"
          tick={{ fontFamily: "JetBrains Mono", fontSize: 10 }}
        />
        <Tooltip
          contentStyle={{
            backgroundColor: "#161b22",
            border: "1px solid #30363d",
            borderRadius: "6px",
            fontFamily: "JetBrains Mono",
          }}
          labelStyle={{ color: "#fff" }}
        />
        <Legend
          wrapperStyle={{ fontFamily: "JetBrains Mono", fontSize: 11 }}
          formatter={(value) => (
            <span className="text-inspector-muted">{value}</span>
          )}
        />
        {componentNames.map((name, i) => (
          <Area
            key={name}
            type="monotone"
            dataKey={name}
            stackId="1"
            stroke={COLORS[i % COLORS.length]}
            fill={COLORS[i % COLORS.length]}
            fillOpacity={0.4}
          />
        ))}
      </AreaChart>
    </ResponsiveContainer>
  );
}
