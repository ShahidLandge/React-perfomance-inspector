/**
 * LargeList - Demonstrates react-virtualized for efficient list rendering.
 *
 * Shows a live counter of how many rows are in the DOM as you scroll,
 * making virtualization tangible.
 */

import { useRenderTracker } from "@/features/performance/hooks";
import { Card } from "@/shared/components/ui";
import { memo, useCallback, useState } from "react";
import { AutoSizer, List } from "react-virtualized";

const ROW_COUNT = 10_000;
const ROW_HEIGHT = 36;
const OVERSCAN = 5;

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
  useRenderTracker("LargeList");
  const [visibleInfo, setVisibleInfo] = useState({
    inDom: 0,
    startRow: 0,
    endRow: 0,
  });

  const rowRenderer = useCallback(
    ({
      index,
      style,
      key,
    }: {
      index: number;
      style: React.CSSProperties;
      key: string;
    }) => <RowRenderer index={index} style={style} key={key} />,
    [],
  );

  const handleRowsRendered = useCallback(
    ({
      overscanStopIndex,
      startIndex,
      stopIndex,
    }: {
      overscanStopIndex: number;
      startIndex: number;
      stopIndex: number;
    }) => {
      const inDom = overscanStopIndex + 1;
      setVisibleInfo({
        inDom,
        startRow: startIndex,
        endRow: stopIndex,
      });
    },
    [],
  );
  return (
    <Card
      title="10,000 rows"
      subtitle="Scroll — watch how few rows are actually in the DOM"
      className="border-inspector-accent/30"
    >
      <div className="space-y-4">
        {/* Live stats - makes virtualization tangible */}
        <div className="flex flex-wrap gap-4 rounded-lg border border-inspector-accent/40 bg-inspector-accent/5 p-4">
          <div>
            <span className="font-mono text-xs text-inspector-muted">
              Rows in DOM right now:
            </span>
            <p className="font-mono text-2xl font-bold text-inspector-accent">
              ~{visibleInfo.inDom || "—"}
            </p>
            <span className="font-mono text-xs text-inspector-muted">
              (stays small — that&apos;s the point!)
            </span>
          </div>
          <div>
            <span className="font-mono text-xs text-inspector-muted">
              Without virtualization:
            </span>
            <p className="font-mono text-2xl font-bold text-inspector-muted">
              10,000
            </p>
          </div>
          <div className="w-full border-t border-inspector-border pt-3">
            <span className="font-mono text-xs text-inspector-muted block mb-1">
              This updates as you scroll:
            </span>
            <p className="font-mono text-lg font-semibold text-white">
              {visibleInfo.inDom > 0
                ? `Rows ${visibleInfo.startRow + 1} – ${visibleInfo.endRow + 1} visible`
                : "Scroll to see"}
            </p>
          </div>
        </div>

        <p className="font-mono text-sm text-inspector-muted">
          Scroll the list — &quot;Rows in DOM&quot; stays ~15–20 while
          &quot;Rows X – Y visible&quot; updates. Same ~16 DOM nodes recycle to
          show all 10,000.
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
                overscanRowCount={OVERSCAN}
                onRowsRendered={handleRowsRendered}
              />
            )}
          </AutoSizer>
        </div>

        <p className="font-mono text-xs text-inspector-accent">
          ✓ Only visible rows + a few buffer rows are rendered — not all 10,000
          at once
        </p>
      </div>
    </Card>
  );
}
