/**
 * SlowComponent - Demonstrates unnecessary re-renders.
 *
 * Anti-patterns intentionally used:
 * - No React.memo (re-renders on parent state change)
 * - Inline object/function props (new reference every render)
 * - No memoization of callbacks or values
 *
 * Parent state updates will cause this to re-render excessively.
 */

import { useState } from 'react';
import { useRenderTracker } from '@/features/performance/hooks';
import { Card } from '@/shared/components/ui';

/** Child that re-renders on every parent render - no memoization */
function SlowChild({ label, onClick }: { label: string; onClick: () => void }) {
  useRenderTracker('SlowChild');
  return (
    <button
      onClick={onClick}
      className="rounded border border-inspector-border bg-inspector-surface px-3 py-1 font-mono text-sm text-inspector-muted hover:bg-inspector-border/50"
    >
      {label}
    </button>
  );
}

export function SlowComponent() {
  useRenderTracker('SlowComponent');
  const [count, setCount] = useState(0);

  // BAD: New function reference every render - causes SlowChild to re-render
  const handleClick = () => setCount((c) => c + 1);

  // BAD: Inline object - new reference every render
  const style = { marginBottom: '8px' };

  return (
    <Card
      title="SlowComponent"
      subtitle="Triggers many unnecessary re-renders"
      className="border-inspector-danger/30"
    >
      <div className="space-y-4">
        <p className="font-mono text-sm text-inspector-muted">
          Count: {count} — Click to increment. Every click triggers re-renders
          of both parent and child.
        </p>
        <div style={style}>
          <SlowChild label="Click me" onClick={handleClick} />
        </div>
        <p className="font-mono text-xs text-inspector-danger">
          ⚠️ No React.memo, useCallback, or useMemo — watch render count soar!
        </p>
      </div>
    </Card>
  );
}
