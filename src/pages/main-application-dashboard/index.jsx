import React, { useState, useEffect } from 'react';
import { Helmet } from 'react-helmet';
import Header from '../../components/ui/Header';
import NavigationPanel from './components/NavigationPanel';
import ChatInterface from './components/ChatInterface';
import VisualizationPanel from './components/VisualizationPanel';
import StatusBar from './components/StatusBar';

const MainApplicationDashboard = () => {
  const [isNavCollapsed, setIsNavCollapsed] = useState(false);
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const handleResize = () => {
      const mobile = window.innerWidth < 1024;
      setIsMobile(mobile);
      if (mobile) {
        setIsNavCollapsed(true);
      }
    };

    handleResize();
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  const handleNavToggle = () => {
    setIsNavCollapsed(!isNavCollapsed);
  };

  return (
    <div className="min-h-screen bg-background">
      <Helmet>
        <title>Dashboard - FloatChat | Ocean Intelligence Platform</title>
        <meta name="description" content="Advanced oceanographic data exploration workspace with conversational AI, interactive visualizations, and real-time ARGO float analysis." />
        <meta name="keywords" content="ocean data, ARGO floats, oceanography, data visualization, marine science, climate research" />
      </Helmet>

      {/* Header */}
      <Header />

      {/* Main Application Layout */}
      <div className="pt-16 h-screen flex flex-col">
        <div className="flex-1 flex overflow-hidden">
          {/* Left Navigation Panel */}
          <NavigationPanel
            isCollapsed={isNavCollapsed}
            onToggle={handleNavToggle}
            className="flex-shrink-0"
          />

          {/* Main Content Area */}
          <div className="flex-1 flex overflow-hidden">
            {/* Center Chat Interface */}
            <div className={`flex-1 min-w-0 transition-all duration-300 ${
              isMobile ? 'w-full' : 'max-w-2xl'
            }`}>
              <ChatInterface className="h-full" />
            </div>

            {/* Right Visualization Panel */}
            {!isMobile && (
              <div className="w-96 flex-shrink-0 border-l border-border">
                <VisualizationPanel className="h-full" />
              </div>
            )}
          </div>
        </div>

        {/* Status Bar */}
        <StatusBar className="flex-shrink-0" />
      </div>

      {/* Mobile Visualization Panel (Overlay) */}
      {isMobile && (
        <div className="lg:hidden fixed inset-0 bg-black/50 backdrop-blur-sm z-50 hidden">
          <div className="absolute right-0 top-16 bottom-0 w-full max-w-md bg-background border-l border-border">
            <VisualizationPanel className="h-full" />
          </div>
        </div>
      )}

      {/* Floating Action Button for Mobile Visualization */}
      {isMobile && (
        <button className="lg:hidden fixed bottom-6 right-6 w-14 h-14 bg-accent hover:bg-accent/90 text-accent-foreground rounded-full shadow-lg flex items-center justify-center z-40 transition-all duration-200 hover:scale-110">
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" className="text-white">
            <path d="M3 3v18h18V3H3zm16 16H5V5h14v14z" fill="currentColor"/>
            <path d="M7 7h10v2H7V7zm0 4h10v2H7v-2zm0 4h7v2H7v-2z" fill="currentColor"/>
          </svg>
        </button>
      )}

      {/* Background Ocean Animation */}
      <div className="fixed inset-0 pointer-events-none z-0 opacity-5">
        <div className="absolute inset-0 bg-gradient-to-br from-ocean-deep via-transparent to-research-blue animate-wave"></div>
        <div className="absolute top-1/4 left-1/4 w-32 h-32 bg-accent/20 rounded-full animate-float"></div>
        <div className="absolute bottom-1/3 right-1/3 w-24 h-24 bg-discovery-teal/20 rounded-full animate-float" style={{ animationDelay: '1s' }}></div>
        <div className="absolute top-1/2 right-1/4 w-16 h-16 bg-breakthrough-orange/20 rounded-full animate-float" style={{ animationDelay: '2s' }}></div>
      </div>
    </div>
  );
};

export default MainApplicationDashboard;