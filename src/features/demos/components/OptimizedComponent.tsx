/**
 * OptimizedComponent - Demonstrates performance best practices.
 *
 * Uses:
 * - React.memo for child components
 * - useCallback for stable function references
 * - useMemo for expensive computations
 *
 * Significantly fewer re-renders compared to SlowComponent.
 */

import { useState, useCallback, useMemo, memo } from 'react';
import { useRenderTracker } from '@/features/performance/hooks';
import { Card } from '@/shared/components/ui';

/** Memoized child - only re-renders when props actually change */
const OptimizedChild = memo(function OptimizedChild({
  label,
  onClick,
}: {
  label: string;
  onClick: () => void;
}) {
  useRenderTracker('OptimizedChild');
  return (
    <button
      onClick={onClick}
      className="rounded border border-inspector-border bg-inspector-surface px-3 py-1 font-mono text-sm text-inspector-muted hover:bg-inspector-border/50"
    >
      {label}
    </button>
  );
});

export function OptimizedComponent() {
  useRenderTracker('OptimizedComponent');
  const [count, setCount] = useState(0);

  // GOOD: Stable callback reference - OptimizedChild won't re-render unnecessarily
  const handleClick = useCallback(() => {
    setCount((c) => c + 1);
  }, []);

  // GOOD: Memoized style object - stable reference
  const style = useMemo(() => ({ marginBottom: '8px' } as const), []);

  // GOOD: Memoized derived value (example of useMemo)
  const doubledCount = useMemo(() => count * 2, [count]);

  return (
    <Card
      title="OptimizedComponent"
      subtitle="Uses React.memo, useCallback, useMemo"
      className="border-inspector-success/30"
    >
      <div className="space-y-4">
        <p className="font-mono text-sm text-inspector-muted">
          Count: {count} (doubled: {doubledCount}) — Same behavior, fewer
          re-renders.
        </p>
        <div style={style}>
          <OptimizedChild label="Click me" onClick={handleClick} />
        </div>
        <p className="font-mono text-xs text-inspector-success">
          ✓ React.memo + useCallback + useMemo — child only re-renders when
          needed!
        </p>
      </div>
    </Card>
  );
}
