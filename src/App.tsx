/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { BrowserRouter, Routes, Route } from 'react-router-dom';
import ExploreHall from './pages/ExploreHall';
import ExperimentDetail from './pages/ExperimentDetail';
import CameraTracker from './pages/CameraTracker';
import GrowthReport from './pages/GrowthReport';

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<ExploreHall />} />
        <Route path="/experiment" element={<ExperimentDetail />} />
        <Route path="/camera" element={<CameraTracker />} />
        <Route path="/report" element={<GrowthReport />} />
      </Routes>
    </BrowserRouter>
  );
}
