/**
 * Root App component with routing.
 */

import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { AppLayout } from '@/shared/components/layout/AppLayout';
import { DashboardPage } from '@/pages/DashboardPage';
import { DemosPage } from '@/pages/DemosPage';
import { InspectorPage } from '@/pages/InspectorPage';

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<AppLayout />}>
          <Route index element={<DashboardPage />} />
          <Route path="demos" element={<DemosPage />} />
          <Route path="inspector" element={<InspectorPage />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}

export default App;
