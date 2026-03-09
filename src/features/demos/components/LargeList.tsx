/**
 * LargeList - Demonstrates react-virtualized for efficient list rendering.
 *
 * Renders 10,000 rows efficiently by only mounting visible items.
 * Without virtualization, 10,000 DOM nodes would cause severe performance issues.
 */

import { useCallback, memo } from 'react';
import { List, AutoSizer } from 'react-virtualized';
import { useRenderTracker } from '@/features/performance/hooks';
import { Card } from '@/shared/components/ui';

const ROW_COUNT = 10_000;
const ROW_HEIGHT = 36;

/** Generate mock data for the list */
function createItems(count: number): { id: number; label: string }[] {
  return Array.from({ length: count }, (_, i) => ({
    id: i + 1,
    label: `Row ${i + 1}`,
  }));
}

const ITEMS = createItems(ROW_COUNT);

/** Memoized row renderer for react-virtualized */
const RowRenderer = memo(function RowRenderer({
  index,
  style,
  key,
}: {
  index: number;
  style: React.CSSProperties;
  key: string;
}) {
  const item = ITEMS[index];
  return (
    <div
      key={key}
      style={style}
      className="flex items-center border-b border-inspector-border px-3 font-mono text-sm text-inspector-muted odd:bg-inspector-bg/50"
    >
      {item.label}
    </div>
  );
});

export function LargeList() {
  useRenderTracker('LargeList');

  const rowRenderer = useCallback(
    ({ index, style, key }: { index: number; style: React.CSSProperties; key: string }) => (
      <RowRenderer index={index} style={style} key={key} />
    ),
    []
  );

  return (
    <Card
      title="LargeList (Virtualized)"
      subtitle={`${ROW_COUNT.toLocaleString()} rows with react-virtualized`}
      className="border-inspector-accent/30"
    >
      <div className="space-y-4">
        <p className="font-mono text-sm text-inspector-muted">
          Only visible rows are rendered. Scroll to see performance.
        </p>
        <div className="h-80 rounded border border-inspector-border">
          <AutoSizer>
            {({ height, width }) => (
              <List
                height={height}
                width={width}
                rowCount={ROW_COUNT}
                rowHeight={ROW_HEIGHT}
                rowRenderer={rowRenderer}
                overscanRowCount={5}
              />
            )}
          </AutoSizer>
        </div>
        <p className="font-mono text-xs text-inspector-accent">
          ✓ react-virtualized — only ~15 DOM nodes instead of 10,000
        </p>
      </div>
    </Card>
  );
}
