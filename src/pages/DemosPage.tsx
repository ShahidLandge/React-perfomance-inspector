/**
 * Demos Page - Side-by-side comparison of Slow vs Optimized components.
 * Includes the virtualized LargeList demo.
 */

import { SlowComponent } from '@/features/demos/components/SlowComponent';
import { OptimizedComponent } from '@/features/demos/components/OptimizedComponent';
import { LargeList } from '@/features/demos/components/LargeList';
import { Card } from '@/shared/components/ui';

export function DemosPage() {
  return (
    <div className="space-y-6">
      <div>
        <h2 className="font-mono text-xl font-semibold text-white">
          Demo Components
        </h2>
        <p className="mt-1 font-mono text-sm text-inspector-muted">
          Compare performance: interact with each component and watch the
          Dashboard for render counts.
        </p>
      </div>

      {/* Slow vs Optimized comparison */}
      <div className="grid gap-6 lg:grid-cols-2">
        <SlowComponent />
        <OptimizedComponent />
      </div>

      {/* Virtualized list */}
      <LargeList />

      {/* Comparison hint */}
      <Card
        title="Comparison Tip"
        subtitle="How to see the difference"
      >
        <p className="font-mono text-sm text-inspector-muted">
          Click the buttons in SlowComponent and OptimizedComponent multiple
          times. Then check the Dashboard — SlowComponent and SlowChild will have
          significantly higher render counts because they re-render on every
          parent update, while OptimizedComponent uses memoization to prevent
          unnecessary child re-renders.
        </p>
      </Card>
    </div>
  );
}
