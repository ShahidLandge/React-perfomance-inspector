/**
 * Memoized Redux selectors for performance metrics.
 * Demonstrates selector memoization best practices.
 */

import { createSelector } from '@reduxjs/toolkit';
import type { RootState } from '@/app/store';
import type { ComponentMetric } from '../types';
import { EXCESSIVE_RENDER_THRESHOLD } from '../types';

/** Base selector - get raw metrics */
const selectMetrics = (state: RootState) => state.performance.metrics;

/** Base selector - get render history */
const selectRenderHistory = (state: RootState) => state.performance.renderHistory;

/** Base selector - get session start */
const selectSessionStart = (state: RootState) =>
  state.performance.sessionStartTime;

/**
 * Memoized: Get metrics as sorted array (by render count descending).
 * Aggregates multiple instances of same component by name.
 */
export const selectMetricsAsArray = createSelector(
  [selectMetrics],
  (metrics): ComponentMetric[] => {
    const byName: Record<string, ComponentMetric> = {};
    Object.values(metrics).forEach((m) => {
      if (!byName[m.componentName]) {
        byName[m.componentName] = { ...m };
      } else {
        byName[m.componentName].renderCount += m.renderCount;
        if (new Date(m.lastRenderTime) > new Date(byName[m.componentName].lastRenderTime)) {
          byName[m.componentName].lastRenderTime = m.lastRenderTime;
        }
      }
    });
    return Object.values(byName).sort((a, b) => b.renderCount - a.renderCount);
  }
);

/**
 * Memoized: Get total render count across all components
 */
export const selectTotalRenderCount = createSelector(
  [selectMetricsAsArray],
  (metrics) => metrics.reduce((sum, m) => sum + m.renderCount, 0)
);

/**
 * Memoized: Get components exceeding render threshold (for warnings)
 */
export const selectExcessiveRenderComponents = createSelector(
  [selectMetricsAsArray],
  (metrics) =>
    metrics.filter((m) => m.renderCount >= EXCESSIVE_RENDER_THRESHOLD)
);

/**
 * Memoized: Get top N components by render count (leaderboard)
 */
export const selectRenderLeaderboard = createSelector(
  [selectMetricsAsArray, (_state: RootState, limit: number) => limit],
  (metrics, limit = 10) => metrics.slice(0, limit)
);


export { selectMetrics, selectRenderHistory, selectSessionStart };
