/**
 * Performance metrics types for the React Performance Inspector.
 * Defines the structure of component render tracking data.
 */

/** Single component render metric */
export interface ComponentMetric {
  /** Unique identifier for the component instance */
  id: string;
  /** Display name of the component */
  componentName: string;
  /** Total number of renders since tracking started */
  renderCount: number;
  /** ISO timestamp of the last render */
  lastRenderTime: string;
  /** Optional: parent component name for context */
  parentName?: string;
}

/** Historical data point for chart visualization */
export interface RenderHistoryPoint {
  /** Timestamp for the data point */
  timestamp: string;
  /** Component name */
  componentName: string;
  /** Render count at this point */
  renderCount: number;
}

/** Threshold for excessive render warnings */
export const EXCESSIVE_RENDER_THRESHOLD = 50;

/** Performance tip for the tips panel */
export interface PerformanceTip {
  id: string;
  title: string;
  description: string;
  category: 'memo' | 'callback' | 'memoization' | 'virtualization' | 'redux' | 'general';
  codeExample?: string;
}
