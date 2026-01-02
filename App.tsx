
import React from 'react';
import { HashRouter, Routes, Route } from 'react-router-dom';
import OnboardingView from './views/OnboardingView';
import DashboardView from './views/DashboardView';
import DesignView from './views/DesignView';
import SignView from './views/SignView';
import GiftView from './views/GiftView';
import CanvasView from './views/CanvasView';

const App: React.FC = () => {
  return (
    <HashRouter>
      <div className="max-w-md mx-auto h-screen bg-background-light dark:bg-background-dark shadow-2xl relative overflow-hidden flex flex-col border-x border-white/5">
        <Routes>
          <Route path="/" element={<OnboardingView />} />
          <Route path="/dashboard" element={<DashboardView />} />
          <Route path="/design" element={<DesignView />} />
          <Route path="/sign" element={<SignView />} />
          <Route path="/gift" element={<GiftView />} />
          <Route path="/canvas" element={<CanvasView />} />
        </Routes>
      </div>
    </HashRouter>
  );
};

export default App;
