/**
 * Inspector Panel - Live view of component metrics.
 * Displays component name, render count, and last render timestamp.
 */

import { useAppDispatch, useAppSelector } from "@/app/hooks";
import { clearMetrics } from "@/features/performance/store/performanceSlice";
import { selectMetricsAsArray } from "@/features/performance/store/selectors";
import { Button, Card, MetricRow } from "@/shared/components/ui";
import debounce from "lodash.debounce";
import { useCallback, useMemo, useState } from "react";

export function InspectorPage() {
  const dispatch = useAppDispatch();
  const metrics = useAppSelector(selectMetricsAsArray);
  const [inputValue, setInputValue] = useState("");
  const [filter, setFilter] = useState("");

  // Debounced filter update - prevents excessive re-renders while typing
  const debouncedSetFilter = useMemo(
    () => debounce((value: string) => setFilter(value), 200),
    [],
  );

  const handleFilterChange = useCallback(
    (e: React.ChangeEvent<HTMLInputElement>) => {
      const value = e.target.value;
      setInputValue(value);
      debouncedSetFilter(value);
    },
    [debouncedSetFilter],
  );

  const filteredMetrics = useMemo(
    () =>
      filter
        ? metrics.filter((m) =>
            m.componentName.toLowerCase().includes(filter.toLowerCase()),
          )
        : metrics,
    [metrics, filter],
  );

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h2 className="font-mono text-xl font-semibold text-white">
            Performance Inspector Panel
          </h2>
          <p className="mt-1 font-mono text-sm text-inspector-muted">
            Live component metrics — name, render count, last render time
          </p>
        </div>
        <Button
          variant="secondary"
          size="sm"
          onClick={() => dispatch(clearMetrics())}
        >
          Clear All
        </Button>
      </div>

      <Card title="Tracked Components" subtitle="Real-time render tracking">
        {metrics.length > 0 && (
          <input
            type="text"
            placeholder="Filter by component name..."
            value={inputValue}
            onChange={handleFilterChange}
            className="mb-4 w-full rounded border border-inspector-border bg-inspector-bg px-3 py-2 font-mono text-sm text-white placeholder-inspector-muted focus:border-inspector-accent focus:outline-none"
          />
        )}
        {filteredMetrics.length === 0 ? (
          <p className="font-mono text-sm text-inspector-muted">
            {metrics.length === 0
              ? "No components tracked yet. Navigate to Demo Components and interact with them to see metrics here."
              : "No components match the filter."}
          </p>
        ) : (
          <div className="space-y-2">
            {filteredMetrics.map((metric) => (
              <MetricRow key={metric.id} metric={metric} />
            ))}
          </div>
        )}
      </Card>
    </div>
  );
}
