import React, { useState, useEffect } from 'react';
import Header from '../../components/ui/Header';
import LayerControls from './components/LayerControls';
import TimelineControls from './components/TimelineControls';
import Globe3D from './components/Globe3D';
import ExportPanel from './components/ExportPanel';
import CollaborationPanel from './components/CollaborationPanel';
import Icon from '../../components/AppIcon';
import Button from '../../components/ui/Button';

const VisualizationEngine = () => {
  const [activeLayers, setActiveLayers] = useState(['surface-temp', 'salinity', 'argo-floats']);
  const [selectedParameter, setSelectedParameter] = useState('temperature');
  const [currentTime, setCurrentTime] = useState({ year: 2024, month: 8 });
  const [isPlaying, setIsPlaying] = useState(false);
  const [viewMode, setViewMode] = useState('satellite');
  const [isExportPanelOpen, setIsExportPanelOpen] = useState(false);
  const [isCollaborationPanelOpen, setIsCollaborationPanelOpen] = useState(false);
  const [isFullscreen, setIsFullscreen] = useState(false);
  const [performanceStats, setPerformanceStats] = useState({
    fps: 60,
    dataPoints: 2300000,
    renderTime: 16.7
  });


  useEffect(() => {
    // Simulate performance monitoring
    const interval = setInterval(() => {
      setPerformanceStats(prev => ({
        fps: Math.floor(Math.random() * 5) + 58, // 58-62 FPS
        dataPoints: prev?.dataPoints + Math.floor(Math.random() * 1000) - 500,
        renderTime: Math.random() * 2 + 15 // 15-17ms
      }));
    }, 1000);

    return () => clearInterval(interval);
  }, []);

  const handleLayerToggle = (layerId, isActive) => {
    if (isActive) {
      setActiveLayers([...activeLayers, layerId]);
    } else {
      setActiveLayers(activeLayers?.filter(id => id !== layerId));
    }
  };

  const handleParameterChange = (parameter) => {
    setSelectedParameter(parameter);
  };

  const handleTimeChange = (time) => {
    setCurrentTime(time);
  };

  const handlePlayPause = () => {
    setIsPlaying(!isPlaying);
  };

  const toggleFullscreen = () => {
    if (!document.fullscreenElement) {
      document.documentElement?.requestFullscreen();
      setIsFullscreen(true);
    } else {
      document.exitFullscreen();
      setIsFullscreen(false);
    }
  };

  const resetView = () => {
    setActiveLayers(['surface-temp', 'salinity', 'argo-floats']);
    setSelectedParameter('temperature');
    setCurrentTime({ year: 2024, month: 8 });
    setIsPlaying(false);
    setViewMode('satellite');
  };

  return (
    <div className="min-h-screen bg-background">
      <Header />
      <div className="pt-16 h-screen flex flex-col">
        {/* Top Toolbar */}
        <div className="bg-card border-b border-border px-6 py-3 flex items-center justify-between">
          <div className="flex items-center space-x-4">
            <div className="flex items-center space-x-3">
              <div className="w-8 h-8 bg-gradient-to-br from-accent to-research-blue rounded-lg flex items-center justify-center">
                <Icon name="Globe" size={16} className="text-white" />
              </div>
              <div>
                <h1 className="text-lg font-semibold text-primary">Visualization Engine</h1>
                <p className="text-xs text-text-secondary">
                  3D Ocean Data Explorer • {activeLayers?.length} layers active
                </p>
              </div>
            </div>
            
            {/* View Mode Selector */}
            <div className="hidden md:flex items-center space-x-1 bg-muted rounded-lg p-1">
              {[
                { id: 'satellite', name: 'Satellite', icon: 'Satellite' },
                { id: 'bathymetry', name: 'Bathymetry', icon: 'Mountain' },
                { id: 'data', name: 'Data', icon: 'BarChart3' }
              ]?.map((mode) => (
                <button
                  key={mode?.id}
                  onClick={() => setViewMode(mode?.id)}
                  className={`flex items-center space-x-2 px-3 py-1.5 rounded text-sm font-medium transition-all duration-200 ${
                    viewMode === mode?.id
                      ? 'bg-accent text-accent-foreground shadow-sm'
                      : 'text-text-secondary hover:text-primary'
                  }`}
                >
                  <Icon name={mode?.icon} size={14} />
                  <span className="hidden lg:inline">{mode?.name}</span>
                </button>
              ))}
            </div>
          </div>

          <div className="flex items-center space-x-2">
            {/* Performance Indicator */}
            <div className="hidden lg:flex items-center space-x-4 px-3 py-1.5 bg-muted rounded-lg text-xs text-text-secondary">
              <div className="flex items-center space-x-1">
                <div className="w-2 h-2 bg-success rounded-full animate-pulse-gentle"></div>
                <span>{performanceStats?.fps} FPS</span>
              </div>
              <div>{(performanceStats?.dataPoints / 1000000)?.toFixed(1)}M points</div>
              <div>{performanceStats?.renderTime?.toFixed(1)}ms</div>
            </div>

            {/* Action Buttons */}
            <Button
              variant="outline"
              size="sm"
              onClick={resetView}
              iconName="RotateCcw"
              className="hidden md:flex"
            >
              Reset
            </Button>
            
            <Button
              variant="outline"
              size="sm"
              onClick={() => setIsCollaborationPanelOpen(true)}
              iconName="Share"
            >
              Share
            </Button>
            
            <Button
              variant="outline"
              size="sm"
              onClick={() => setIsExportPanelOpen(true)}
              iconName="Download"
            >
              Export
            </Button>
            
            <Button
              variant="outline"
              size="sm"
              onClick={toggleFullscreen}
              iconName={isFullscreen ? "Minimize" : "Maximize"}
            >
              {isFullscreen ? "Exit" : "Fullscreen"}
            </Button>
          </div>
        </div>

        {/* Main Content Area */}
        <div className="flex-1 flex overflow-hidden">
          {/* Left Sidebar - Layer Controls */}
          <div className="w-80 flex-shrink-0 hidden lg:block">
            <LayerControls
              activeLayers={activeLayers}
              onLayerToggle={handleLayerToggle}
              onParameterChange={handleParameterChange}
              selectedParameter={selectedParameter}
            />
          </div>

          {/* Main Visualization Area */}
          <div className="flex-1 relative">
            <Globe3D
              activeLayers={activeLayers}
              selectedParameter={selectedParameter}
              currentTime={currentTime}
              viewMode={viewMode}
            />

            {/* Mobile Layer Controls Toggle */}
            <div className="lg:hidden absolute top-4 left-4">
              <Button
                variant="outline"
                size="sm"
                className="bg-card/80 backdrop-blur-sm"
                iconName="Layers"
              >
                Layers
              </Button>
            </div>

            {/* Quick Stats Overlay */}
            <div className="absolute top-4 right-4 bg-card/80 backdrop-blur-sm border border-border rounded-lg p-3 text-sm">
              <div className="space-y-1">
                <div className="flex items-center justify-between">
                  <span className="text-text-secondary">Parameter:</span>
                  <span className="font-medium text-primary capitalize">{selectedParameter}</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-text-secondary">Time:</span>
                  <span className="font-medium text-primary">
                    {['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec']?.[currentTime?.month]} {currentTime?.year}
                  </span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-text-secondary">Layers:</span>
                  <span className="font-medium text-accent">{activeLayers?.length} active</span>
                </div>
              </div>
            </div>

            {/* Loading Indicator for Data Updates */}
            {isPlaying && (
              <div className="absolute bottom-20 left-1/2 transform -translate-x-1/2 bg-card/80 backdrop-blur-sm border border-border rounded-full px-4 py-2 flex items-center space-x-2">
                <div className="w-4 h-4 border-2 border-accent/30 border-t-accent rounded-full animate-spin"></div>
                <span className="text-sm text-text-secondary">Updating visualization...</span>
              </div>
            )}
          </div>
        </div>

        {/* Bottom Timeline Controls */}
        <div className="h-32 flex-shrink-0">
          <TimelineControls
            onTimeChange={handleTimeChange}
            currentTime={currentTime}
            isPlaying={isPlaying}
            onPlayPause={handlePlayPause}
          />
        </div>
      </div>
      {/* Export Panel */}
      <ExportPanel
        isOpen={isExportPanelOpen}
        onClose={() => setIsExportPanelOpen(false)}
        currentView={{
          activeLayers,
          selectedParameter,
          currentTime,
          viewMode
        }}
        activeLayers={activeLayers}
      />
      {/* Collaboration Panel */}
      <CollaborationPanel
        isOpen={isCollaborationPanelOpen}
        onClose={() => setIsCollaborationPanelOpen(false)}
        currentView={{
          activeLayers,
          selectedParameter,
          currentTime,
          viewMode
        }}
      />
    </div>
  );
};

export default VisualizationEngine;