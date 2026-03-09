/**
 * Demos Page - Side-by-side comparison of Slow vs Optimized components.
 */

import { Link } from 'react-router-dom';
import { SlowComponent } from '@/features/demos/components/SlowComponent';
import { OptimizedComponent } from '@/features/demos/components/OptimizedComponent';
import { LargeList } from '@/features/demos/components/LargeList';

export function DemosPage() {
  return (
    <div className="space-y-6">
      <div>
        <h2 className="font-mono text-xl font-semibold text-white">
          Click the buttons
        </h2>
        <p className="mt-1 font-mono text-sm text-inspector-muted">
          We&apos;re counting how many times each component re-renders. Click a few times, then go to <Link to="/" className="text-inspector-accent hover:underline">Results</Link> to see the numbers.
        </p>
      </div>

      {/* Slow vs Optimized - simple labels */}
      <div className="grid gap-6 lg:grid-cols-2">
        <div>
          <SlowComponent />
        </div>
        <div>
          <OptimizedComponent />
        </div>
      </div>

      {/* Virtualized list */}
      <LargeList />
    </div>
  );
}
