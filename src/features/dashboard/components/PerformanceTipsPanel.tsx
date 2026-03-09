/**
 * Performance Tips Panel - Educational content for developers.
 * Bonus feature: performance tips panel.
 */

import { useState } from 'react';
import { Card } from '@/shared/components/ui';
import type { PerformanceTip } from '@/features/performance/types';

const TIPS: PerformanceTip[] = [
  {
    id: '1',
    title: 'React.memo',
    description:
      'Prevents re-renders when props are unchanged. Use for pure presentational components.',
    category: 'memo',
    codeExample: 'const Memoized = React.memo(MyComponent);',
  },
  {
    id: '2',
    title: 'useCallback',
    description:
      'Memoizes callback functions. Pass to child components to prevent unnecessary re-renders.',
    category: 'callback',
    codeExample: "const handleClick = useCallback(() => {...}, [deps]);",
  },
  {
    id: '3',
    title: 'useMemo',
    description:
      'Memoizes expensive computations. Recomputes only when dependencies change.',
    category: 'memoization',
    codeExample: "const value = useMemo(() => compute(a, b), [a, b]);",
  },
  {
    id: '4',
    title: 'Virtualized Lists',
    description:
      'Render only visible items. Essential for lists with 1000+ items.',
    category: 'virtualization',
    codeExample: 'react-virtualized, react-window',
  },
  {
    id: '5',
    title: 'Redux Selectors',
    description:
      'Use createSelector for memoized derived state. Prevents unnecessary selector recomputation.',
    category: 'redux',
    codeExample: 'createSelector([selectA, selectB], (a, b) => ...)',
  },
  {
    id: '6',
    title: 'Avoid Inline Objects',
    description:
      'Creating objects/arrays in render causes new references every time. Extract or memoize.',
    category: 'general',
    codeExample: "// Bad: <Child style={{ color: 'red' }} />",
  },
];

export function PerformanceTipsPanel() {
  const [expandedId, setExpandedId] = useState<string | null>(TIPS[0]?.id ?? null);

  return (
    <Card
      title="💡 How to reduce re-renders"
      subtitle="Tips for making your app faster"
    >
      <div className="space-y-2">
        {TIPS.map((tip) => (
          <div
            key={tip.id}
            className="rounded border border-inspector-border overflow-hidden"
          >
            <button
              onClick={() => setExpandedId(expandedId === tip.id ? null : tip.id)}
              className="flex w-full items-center justify-between px-3 py-2 text-left hover:bg-inspector-border/30 transition-colors"
            >
              <span className="font-mono text-sm font-medium text-white">
                {tip.title}
              </span>
              <span className="text-inspector-muted">
                {expandedId === tip.id ? '▼' : '▶'}
              </span>
            </button>
            {expandedId === tip.id && (
              <div className="border-t border-inspector-border bg-inspector-bg/50 px-3 py-2">
                <p className="font-mono text-xs text-inspector-muted mb-2">
                  {tip.description}
                </p>
                {tip.codeExample && (
                  <pre className="rounded bg-inspector-bg p-2 font-mono text-xs text-inspector-accent overflow-x-auto">
                    {tip.codeExample}
                  </pre>
                )}
              </div>
            )}
          </div>
        ))}
      </div>
    </Card>
  );
}
