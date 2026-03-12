import { lazy, Suspense } from "react";
import { AppLayout } from "@/shared/components/layout/AppLayout";
import { BrowserRouter, Navigate, Route, Routes } from "react-router-dom";

// Eager load - main landing page
import { DashboardPage } from "@/pages/DashboardPage";

// Lazy load - secondary routes, smaller initial bundle
const DemosPage = lazy(() =>
  import("@/pages/DemosPage").then((m) => ({ default: m.DemosPage }))
);
const InspectorPage = lazy(() =>
  import("@/pages/InspectorPage").then((m) => ({ default: m.InspectorPage }))
);

function PageFallback() {
  return (
    <div className="flex min-h-[200px] items-center justify-center rounded-lg border border-inspector-border bg-inspector-surface/50">
      <span className="font-mono text-sm text-inspector-muted">
        Loading...
      </span>
    </div>
  );
}

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<AppLayout />}>
          <Route index element={<DashboardPage />} />
          <Route
            path="demos"
            element={
              <Suspense fallback={<PageFallback />}>
                <DemosPage />
              </Suspense>
            }
          />
          <Route
            path="inspector"
            element={
              <Suspense fallback={<PageFallback />}>
                <InspectorPage />
              </Suspense>
            }
          />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}

export default App;
