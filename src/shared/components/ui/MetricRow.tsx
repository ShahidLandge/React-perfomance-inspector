/**
 * MetricRow - Displays a single component metric in the inspector panel.
 * Reusable component for consistent metric display.
 */

import { Badge } from './Badge';
import type { ComponentMetric } from '@/features/performance/types';
import { EXCESSIVE_RENDER_THRESHOLD } from '@/features/performance/types';

interface MetricRowProps {
  metric: ComponentMetric;
}

function formatTimestamp(isoString: string): string {
  const date = new Date(isoString);
  return date.toLocaleTimeString('en-US', {
    hour12: false,
    hour: '2-digit',
    minute: '2-digit',
    second: '2-digit',
  }) + '.' + String(date.getMilliseconds()).padStart(3, '0');
}

export function MetricRow({ metric }: MetricRowProps) {
  const isExcessive = metric.renderCount >= EXCESSIVE_RENDER_THRESHOLD;

  return (
    <div className="flex items-center justify-between gap-4 rounded border border-inspector-border bg-inspector-bg/50 px-3 py-2">
      <div className="min-w-0 flex-1">
        <span className="font-mono text-sm font-medium text-white">
          {metric.componentName}
        </span>
      </div>
      <div className="flex items-center gap-2">
        <Badge variant={isExcessive ? 'danger' : 'default'}>
          {metric.renderCount} renders
        </Badge>
        <span className="font-mono text-xs text-inspector-muted">
          {formatTimestamp(metric.lastRenderTime)}
        </span>
      </div>
    </div>
  );
}
