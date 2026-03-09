/**
 * Redux slice for performance metrics.
 * Stores component render counts, timestamps, and historical data for visualization.
 */

import { createSlice, type PayloadAction } from '@reduxjs/toolkit';
import type { ComponentMetric, RenderHistoryPoint } from '../types';

/** State shape for the performance feature */
export interface PerformanceState {
  /** Map of component ID to metrics */
  metrics: Record<string, ComponentMetric>;
  /** Historical render data for charts (last 100 data points per component) */
  renderHistory: RenderHistoryPoint[];
  /** Maximum history points to retain per component */
  maxHistoryPoints: number;
  /** Session start time for relative timestamps */
  sessionStartTime: string;
}

const initialState: PerformanceState = {
  metrics: {},
  renderHistory: [],
  maxHistoryPoints: 100,
  sessionStartTime: new Date().toISOString(),
};

const performanceSlice = createSlice({
  name: 'performance',
  initialState,
  reducers: {
    /**
     * Records a component render - dispatched by useRenderTracker hook
     */
    recordRender: (
      state,
      action: PayloadAction<{
        id: string;
        componentName: string;
        parentName?: string;
      }>
    ) => {
      const { id, componentName, parentName } = action.payload;
      const now = new Date().toISOString();

      const existing = state.metrics[id];
      const newCount = (existing?.renderCount ?? 0) + 1;

      state.metrics[id] = {
        id,
        componentName,
        renderCount: newCount,
        lastRenderTime: now,
        parentName,
      };

      // Add to history for chart (limit per component)
      const componentHistory = state.renderHistory.filter(
        (p) => p.componentName === componentName
      );
      if (componentHistory.length >= state.maxHistoryPoints) {
        const oldestIndex = state.renderHistory.findIndex(
          (p) => p.componentName === componentName
        );
        if (oldestIndex !== -1) {
          state.renderHistory.splice(oldestIndex, 1);
        }
      }
      state.renderHistory.push({
        timestamp: now,
        componentName,
        renderCount: newCount,
      });
    },

    /** Clears all performance metrics (reset) */
    clearMetrics: (state) => {
      state.metrics = {};
      state.renderHistory = [];
      state.sessionStartTime = new Date().toISOString();
    },

    /** Removes metrics for a specific component */
    removeComponentMetrics: (state, action: PayloadAction<string>) => {
      const id = action.payload;
      delete state.metrics[id];
      state.renderHistory = state.renderHistory.filter(
        (p) => state.metrics[p.componentName]?.id !== id
      );
    },
  },
});

export const { recordRender, clearMetrics, removeComponentMetrics } =
  performanceSlice.actions;
export default performanceSlice.reducer;
