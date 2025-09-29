import React from "react";
import { BrowserRouter, Routes as RouterRoutes, Route } from "react-router-dom";
import ScrollToTop from "components/ScrollToTop";
import ErrorBoundary from "components/ErrorBoundary";
import NotFound from "pages/NotFound";
import DataExplorer from './pages/data-explorer';
import ResearchGallery from './pages/research-gallery';
import HomepageInteractiveLanding from './pages/homepage-interactive-landing';
import MainApplicationDashboard from './pages/main-application-dashboard';
import EducationalHub from './pages/educational-hub';
import VisualizationEngine from './pages/visualization-engine';
import ArgoFloats from './pages/data-explorer/components/ArgoFloats';
import SatelliteData from './pages/data-explorer/components/SatelliteData';
import ClimateModels from './pages/data-explorer/components/ClimateModels';
import Signup from './pages/auth/Signup';
import Login from './pages/auth/Login';
import Settings from './pages/Settings';
import Profile from './pages/Profile';
import Help from './pages/Help';

const Routes = () => {
  return (
    <BrowserRouter>
      <ErrorBoundary>
      <ScrollToTop />
      <RouterRoutes>
        {/* Define your route here */}
        <Route path="/" element={<DataExplorer />} />
        <Route path="/data-explorer" element={<DataExplorer />} />
        <Route path="/data-explorer/argo" element={<ArgoFloats />} />
        <Route path="/data-explorer/satellite" element={<SatelliteData />} />
        <Route path="/data-explorer/models" element={<ClimateModels />} />
        <Route path="/research-gallery" element={<ResearchGallery />} />
        <Route path="/homepage-interactive-landing" element={<HomepageInteractiveLanding />} />
        <Route path="/main-application-dashboard" element={<MainApplicationDashboard />} />
        <Route path="/educational-hub" element={<EducationalHub />} />
        <Route path="/visualization-engine" element={<VisualizationEngine />} />
        <Route path="/visualization-engine/globe" element={<VisualizationEngine />} />
        <Route path="/visualization-engine/layers" element={<VisualizationEngine />} />
        <Route path="/visualization-engine/timeline" element={<VisualizationEngine />} />
        <Route path="/signup" element={<Signup />} />
        <Route path="/login" element={<Login />} />
        <Route path="/settings" element={<Settings />} />
        <Route path="/profile" element={<Profile />} />
        <Route path="/help" element={<Help />} />
        <Route path="*" element={<NotFound />} />
      </RouterRoutes>
      </ErrorBoundary>
    </BrowserRouter>
  );
};

export default Routes;