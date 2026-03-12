/**
 * Performance Dashboard - Main overview page.
 * Displays render counts, charts, and metrics.
 */

import { lazy, Suspense } from "react";
import { useAppDispatch, useAppSelector } from "@/app/hooks";
import { ExcessiveRenderWarnings } from "@/features/dashboard/components/ExcessiveRenderWarnings";
import { PerformanceTipsPanel } from "@/features/dashboard/components/PerformanceTipsPanel";
import { RenderLeaderboard } from "@/features/dashboard/components/RenderLeaderboard";
import { clearMetrics } from "@/features/performance/store/performanceSlice";
import {
  selectMetricsAsArray,
  selectTotalRenderCount,
} from "@/features/performance/store/selectors";
import { Button, Card } from "@/shared/components/ui";
import { WelcomeBanner } from "@/shared/components/ui";

// Lazy load chart - Recharts is heavy, stream it after initial paint
const RenderCountChart = lazy(() =>
  import("@/features/dashboard/components/RenderCountChart").then((m) => ({
    default: m.RenderCountChart,
  }))
);

export function DashboardPage() {
  const dispatch = useAppDispatch();
  const metrics = useAppSelector(selectMetricsAsArray);
  const totalRenders = useAppSelector(selectTotalRenderCount);
  const hasData = totalRenders > 0;

  return (
    <div className="space-y-6">
      {!hasData && (
        <WelcomeBanner />
      )}

      {/* Stats overview */}
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h2 className="font-mono text-xl font-semibold text-white">
            {hasData ? "Results" : "Your results will appear here"}
          </h2>
          <p className="mt-1 font-mono text-sm text-inspector-muted">
            {hasData ? "How many times each component re-rendered" : "Go to Try it → click the buttons → come back"}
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

      {/* Charts and grid - chart takes more space */}
      <div className="grid gap-6 lg:grid-cols-3">
        <div className="lg:col-span-2 min-h-[420px]">
          <Card
            title="Re-renders per component"
            subtitle="Each bar = one component. Taller bar = more re-renders."
          >
            <Suspense
              fallback={
                <div className="flex h-80 animate-pulse items-center justify-center rounded border border-inspector-border bg-inspector-surface/50">
                  <span className="font-mono text-sm text-inspector-muted">
                    Loading chart...
                  </span>
                </div>
              }
            >
              <RenderCountChart />
            </Suspense>
          </Card>
        </div>
        <div>
          <RenderLeaderboard />
        </div>
      </div>

      {hasData && (
        <div className="grid gap-6 lg:grid-cols-2">
          <PerformanceTipsPanel />
          <Card title="What do the numbers mean?" subtitle="Understanding the results">
            <p className="font-mono text-sm text-inspector-muted mb-2">
              <strong className="text-white">Higher number = more re-renders.</strong> Components with many re-renders can slow down your app.
            </p>
            <p className="font-mono text-sm text-inspector-muted">
              The &quot;Slow&quot; demo re-renders more than the &quot;Optimized&quot; one — that&apos;s the difference optimization makes.
            </p>
          </Card>
        </div>
      )}
    </div>
  );
}
