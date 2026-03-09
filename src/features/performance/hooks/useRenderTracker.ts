/**
 * useRenderTracker - Custom hook for tracking component render counts.
 *
 * Dispatches Redux actions on each render to store:
 * - component name
 * - render count
 * - last render time
 *
 * Usage:
 *   function MyComponent() {
 *     useRenderTracker('MyComponent');
 *     return <div>...</div>;
 *   }
 */

import { useAppDispatch } from "@/app/hooks";
import { useEffect, useRef } from "react";
import { recordRender } from "../store/performanceSlice";

/** Counter for generating unique IDs per component instance */
let instanceCounter = 0;

/**
 * Tracks component renders and dispatches metrics to Redux store.
 * @param componentName - Display name for the component (e.g. 'SlowComponent')
 * @param parentName - Optional parent component for context
 */
export function useRenderTracker(
  componentName: string,
  parentName?: string,
): void {
  const dispatch = useAppDispatch();
  const idRef = useRef<string | null>(null);

  // Generate stable unique ID on mount
  if (idRef.current === null) {
    instanceCounter += 1;
    idRef.current = `${componentName}-${instanceCounter}-${Date.now()}`;
  }

  // Dispatch on every render (this runs after render, so it captures each render)
  useEffect(() => {
    dispatch(
      recordRender({
        id: idRef.current!,
        componentName,
        parentName,
      }),
    );
  });
}
