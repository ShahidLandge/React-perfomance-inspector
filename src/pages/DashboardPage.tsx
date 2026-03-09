/**
 * Performance Dashboard - Main overview page.
 * Displays render counts, charts, and metrics.
 */

import { useAppDispatch, useAppSelector } from "@/app/hooks";
import { ExcessiveRenderWarnings } from "@/features/dashboard/components/ExcessiveRenderWarnings";
import { PerformanceTipsPanel } from "@/features/dashboard/components/PerformanceTipsPanel";
import { RenderCountChart } from "@/features/dashboard/components/RenderCountChart";
import { RenderLeaderboard } from "@/features/dashboard/components/RenderLeaderboard";
import { clearMetrics } from "@/features/performance/store/performanceSlice";
import {
  selectMetricsAsArray,
  selectTotalRenderCount,
} from "@/features/performance/store/selectors";
import { Button, Card } from "@/shared/components/ui";

export function DashboardPage() {
  const dispatch = useAppDispatch();
  const metrics = useAppSelector(selectMetricsAsArray);
  const totalRenders = useAppSelector(selectTotalRenderCount);

  return (
    <div className="space-y-6">
      {/* Stats overview */}
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h2 className="font-mono text-xl font-semibold text-white">
            Performance Dashboard
          </h2>
          <p className="mt-1 font-mono text-sm text-inspector-muted">
            Monitor component renders in real-time
          </p>
        </div>
        <div className="flex items-center gap-4">
          <div className="rounded-lg border border-inspector-border bg-inspector-surface px-4 py-2">
            <span className="font-mono text-xs text-inspector-muted">
              Total Renders
            </span>
            <p className="font-mono text-2xl font-bold text-inspector-accent">
              {totalRenders}
            </p>
          </div>
          <div className="rounded-lg border border-inspector-border bg-inspector-surface px-4 py-2">
            <span className="font-mono text-xs text-inspector-muted">
              Components
            </span>
            <p className="font-mono text-2xl font-bold text-white">
              {metrics.length}
            </p>
          </div>
          <Button
            variant="secondary"
            size="sm"
            onClick={() => dispatch(clearMetrics())}
          >
            Reset Metrics
          </Button>
        </div>
      </div>

      {/* Warnings */}
      <ExcessiveRenderWarnings />

      {/* Charts and grid */}
      <div className="grid gap-6 lg:grid-cols-3">
        <div className="lg:col-span-2">
          <Card
            title="Render Frequency"
            subtitle="Component render counts over time"
          >
            <RenderCountChart />
          </Card>
        </div>
        <div>
          <RenderLeaderboard />
        </div>
      </div>

      {/* Tips panel */}
      <div className="grid gap-6 lg:grid-cols-2">
        <PerformanceTipsPanel />
        <Card title="Quick Start" subtitle="How to use this tool">
          <ol className="list-decimal space-y-2 pl-4 font-mono text-sm text-inspector-muted">
            <li>Navigate to Demo Components</li>
            <li>Interact with Slow vs Optimized components</li>
            <li>Compare render counts in the dashboard</li>
            <li>Try the virtualized list (10,000 rows)</li>
            <li>Check the Inspector Panel for live metrics</li>
          </ol>
        </Card>
      </div>
    </div>
  );
}
