/**
 * Excessive Render Warnings - Alerts when components exceed render threshold.
 * Bonus feature: warnings for excessive renders.
 */

import { useAppSelector } from "@/app/hooks";
import { selectExcessiveRenderComponents } from "@/features/performance/store/selectors";
import { EXCESSIVE_RENDER_THRESHOLD } from "@/features/performance/types";
import { Card } from "@/shared/components/ui";

export function ExcessiveRenderWarnings() {
  const excessive = useAppSelector(selectExcessiveRenderComponents);

  if (excessive.length === 0) {
    return null;
  }

  return (
    <Card
      title="⚠️ Performance Warnings"
      subtitle={`Components exceeding ${EXCESSIVE_RENDER_THRESHOLD} renders`}
      className="border-inspector-warning/50"
    >
      <ul className="space-y-2">
        {excessive.map((m) => (
          <li
            key={m.id}
            className="flex items-center justify-between rounded border border-inspector-warning/30 bg-inspector-warning/10 px-3 py-2"
          >
            <span className="font-mono text-sm font-medium text-inspector-warning">
              {m.componentName}
            </span>
            <span className="font-mono text-xs text-inspector-warning">
              {m.renderCount} renders — consider React.memo, useMemo, or
              useCallback
            </span>
          </li>
        ))}
      </ul>
    </Card>
  );
}
