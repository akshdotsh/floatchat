import React, { useRef, useEffect, useState } from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const Globe3D = ({ activeLayers, selectedParameter, currentTime, viewMode }) => {
  const globeRef = useRef(null);
  const [isLoading, setIsLoading] = useState(true);
  const [floatData, setFloatData] = useState([]);
  const [cameraPosition, setCameraPosition] = useState({ lat: 0, lng: 0, altitude: 15000000 });

  // Mock ARGO float data
  const mockFloatData = [
    { id: 1, lat: 35.2, lng: -75.6, temp: 18.5, salinity: 35.2, depth: 150, status: 'active' },
    { id: 2, lat: 42.1, lng: -70.8, temp: 16.2, salinity: 34.8, depth: 200, status: 'active' },
    { id: 3, lat: 28.5, lng: -80.3, temp: 22.1, salinity: 36.1, depth: 100, status: 'active' },
    { id: 4, lat: 51.2, lng: -30.4, temp: 12.8, salinity: 34.5, depth: 300, status: 'active' },
    { id: 5, lat: -15.3, lng: -25.7, temp: 25.3, salinity: 35.8, depth: 80, status: 'active' },
    { id: 6, lat: 60.1, lng: 5.2, temp: 8.5, salinity: 34.2, depth: 400, status: 'active' },
    { id: 7, lat: -35.8, lng: 18.4, temp: 19.7, salinity: 34.9, depth: 250, status: 'active' },
    { id: 8, lat: 25.7, lng: 55.3, temp: 26.8, salinity: 36.5, depth: 120, status: 'active' },
    { id: 9, lat: -20.1, lng: 115.8, temp: 24.2, salinity: 35.4, depth: 180, status: 'active' },
    { id: 10, lat: 45.3, lng: 141.2, temp: 14.6, salinity: 34.1, depth: 350, status: 'active' }
  ];

  const viewModes = [
    { id: 'satellite', name: 'Satellite', icon: 'Satellite' },
    { id: 'bathymetry', name: 'Bathymetry', icon: 'Mountain' },
    { id: 'data', name: 'Data Focus', icon: 'BarChart3' }
  ];

  const presetViews = [
    { name: 'Global', lat: 0, lng: 0, altitude: 15000000, icon: 'Globe' },
    { name: 'Atlantic', lat: 30, lng: -40, altitude: 8000000, icon: 'Waves' },
    { name: 'Pacific', lat: 0, lng: -150, altitude: 10000000, icon: 'Waves' },
    { name: 'Arctic', lat: 75, lng: 0, altitude: 6000000, icon: 'Snowflake' },
    { name: 'Antarctic', lat: -75, lng: 0, altitude: 6000000, icon: 'Mountain' }
  ];

  useEffect(() => {
    setFloatData(mockFloatData);
    // Simulate loading time
    const timer = setTimeout(() => setIsLoading(false), 2000);
    return () => clearTimeout(timer);
  }, []);

  const getParameterValue = (float) => {
    switch (selectedParameter) {
      case 'temperature': return float?.temp;
      case 'salinity': return float?.salinity;
      case 'pressure': return float?.depth * 0.1; // Approximate pressure from depth
      case 'oxygen': return Math.random() * 300 + 200; // Mock oxygen data
      default: return float?.temp;
    }
  };

  const getParameterColor = (value) => {
    if (selectedParameter === 'temperature') {
      if (value < 10) return '#0066CC';
      if (value < 20) return '#00CCFF';
      if (value < 25) return '#FFFF00';
      return '#FF6600';
    }
    if (selectedParameter === 'salinity') {
      if (value < 34) return '#00FF00';
      if (value < 35) return '#FFFF00';
      if (value < 36) return '#FF9900';
      return '#FF0000';
    }
    return '#64FFDA';
  };

  const flyToLocation = (lat, lng, altitude) => {
    setCameraPosition({ lat, lng, altitude });
    // In a real implementation, this would trigger the 3D globe animation
  };

  return (
    <div className="relative w-full h-full bg-gradient-to-b from-slate-900 to-slate-800 overflow-hidden">
      {/* Loading State */}
      {isLoading && (
        <div className="absolute inset-0 bg-background/80 backdrop-blur-sm flex items-center justify-center z-50">
          <div className="text-center">
            <div className="w-16 h-16 border-4 border-accent/30 border-t-accent rounded-full animate-spin mx-auto mb-4"></div>
            <p className="text-lg font-semibold text-primary">Initializing 3D Globe</p>
            <p className="text-sm text-text-secondary">Loading ocean data...</p>
          </div>
        </div>
      )}
      {/* 3D Globe Container */}
      <div ref={globeRef} className="w-full h-full relative">
        {/* Mock 3D Globe - In production, this would be CesiumJS */}
        <div className="absolute inset-0 flex items-center justify-center">
          <div className="relative w-96 h-96 rounded-full bg-gradient-to-br from-blue-900 via-blue-700 to-blue-500 shadow-2xl animate-pulse-gentle">
            {/* Globe surface texture */}
            <div className="absolute inset-0 rounded-full bg-gradient-to-br from-transparent via-white/5 to-transparent"></div>
            
            {/* Continents (simplified) */}
            <div className="absolute top-1/4 left-1/3 w-16 h-12 bg-green-600/60 rounded-lg transform rotate-12"></div>
            <div className="absolute top-1/2 right-1/4 w-20 h-16 bg-green-600/60 rounded-xl transform -rotate-6"></div>
            <div className="absolute bottom-1/3 left-1/4 w-12 h-8 bg-green-600/60 rounded-lg transform rotate-45"></div>
            
            {/* ARGO Float Markers */}
            {floatData?.map((float, index) => {
              const angle = (index / floatData?.length) * 2 * Math.PI;
              const radius = 180;
              const x = Math.cos(angle) * radius;
              const y = Math.sin(angle) * radius;
              const value = getParameterValue(float);
              const color = getParameterColor(value);
              
              return (
                <div
                  key={float?.id}
                  className="absolute w-3 h-3 rounded-full animate-pulse-gentle cursor-pointer transform -translate-x-1/2 -translate-y-1/2 hover:scale-150 transition-transform duration-200"
                  style={{
                    left: `calc(50% + ${x}px)`,
                    top: `calc(50% + ${y}px)`,
                    backgroundColor: color,
                    boxShadow: `0 0 10px ${color}`
                  }}
                  title={`Float ${float?.id}: ${selectedParameter} = ${value?.toFixed(1)}`}
                />
              );
            })}
            
            {/* Atmosphere glow */}
            <div className="absolute -inset-4 rounded-full bg-gradient-to-br from-accent/20 via-transparent to-transparent animate-pulse"></div>
          </div>
        </div>
      </div>
      {/* View Mode Controls */}
      <div className="absolute top-4 right-4 flex flex-col space-y-2">
        {viewModes?.map((mode) => (
          <Button
            key={mode?.id}
            variant={viewMode === mode?.id ? "default" : "outline"}
            size="sm"
            className={`${viewMode === mode?.id ? 'bg-accent hover:bg-accent/90 text-accent-foreground' : 'bg-card/80 backdrop-blur-sm'}`}
            iconName={mode?.icon}
          >
            {mode?.name}
          </Button>
        ))}
      </div>
      {/* Preset Views */}
      <div className="absolute top-4 left-4 bg-card/80 backdrop-blur-sm border border-border rounded-lg p-3">
        <h3 className="text-sm font-semibold text-primary mb-2">Quick Views</h3>
        <div className="space-y-1">
          {presetViews?.map((view) => (
            <button
              key={view?.name}
              onClick={() => flyToLocation(view?.lat, view?.lng, view?.altitude)}
              className="flex items-center space-x-2 w-full px-2 py-1 rounded text-sm text-text-secondary hover:text-primary hover:bg-muted/50 transition-colors duration-200"
            >
              <Icon name={view?.icon} size={14} />
              <span>{view?.name}</span>
            </button>
          ))}
        </div>
      </div>
      {/* Data Legend */}
      <div className="absolute bottom-4 right-4 bg-card/80 backdrop-blur-sm border border-border rounded-lg p-4 max-w-xs">
        <h3 className="text-sm font-semibold text-primary mb-3">
          {selectedParameter?.charAt(0)?.toUpperCase() + selectedParameter?.slice(1)} Scale
        </h3>
        <div className="space-y-2">
          {selectedParameter === 'temperature' && (
            <>
              <div className="flex items-center space-x-2">
                <div className="w-4 h-4 rounded-full bg-blue-600"></div>
                <span className="text-xs text-text-secondary">&lt; 10°C</span>
              </div>
              <div className="flex items-center space-x-2">
                <div className="w-4 h-4 rounded-full bg-cyan-400"></div>
                <span className="text-xs text-text-secondary">10-20°C</span>
              </div>
              <div className="flex items-center space-x-2">
                <div className="w-4 h-4 rounded-full bg-yellow-400"></div>
                <span className="text-xs text-text-secondary">20-25°C</span>
              </div>
              <div className="flex items-center space-x-2">
                <div className="w-4 h-4 rounded-full bg-orange-500"></div>
                <span className="text-xs text-text-secondary">&gt; 25°C</span>
              </div>
            </>
          )}
          {selectedParameter === 'salinity' && (
            <>
              <div className="flex items-center space-x-2">
                <div className="w-4 h-4 rounded-full bg-green-500"></div>
                <span className="text-xs text-text-secondary">&lt; 34 PSU</span>
              </div>
              <div className="flex items-center space-x-2">
                <div className="w-4 h-4 rounded-full bg-yellow-400"></div>
                <span className="text-xs text-text-secondary">34-35 PSU</span>
              </div>
              <div className="flex items-center space-x-2">
                <div className="w-4 h-4 rounded-full bg-orange-500"></div>
                <span className="text-xs text-text-secondary">35-36 PSU</span>
              </div>
              <div className="flex items-center space-x-2">
                <div className="w-4 h-4 rounded-full bg-red-500"></div>
                <span className="text-xs text-text-secondary">&gt; 36 PSU</span>
              </div>
            </>
          )}
        </div>
        
        <div className="mt-3 pt-3 border-t border-border">
          <div className="flex items-center justify-between text-xs text-text-secondary">
            <span>Active Floats:</span>
            <span className="font-medium text-accent">{floatData?.length}</span>
          </div>
        </div>
      </div>
      {/* Performance Indicator */}
      <div className="absolute bottom-4 left-4 bg-card/80 backdrop-blur-sm border border-border rounded-lg px-3 py-2">
        <div className="flex items-center space-x-2">
          <div className="w-2 h-2 bg-success rounded-full animate-pulse-gentle"></div>
          <span className="text-xs text-text-secondary">60 FPS</span>
          <span className="text-xs text-text-secondary">•</span>
          <span className="text-xs text-text-secondary">WebGL Active</span>
        </div>
      </div>
      {/* Navigation Help */}
      <div className="absolute top-1/2 left-4 transform -translate-y-1/2 bg-card/80 backdrop-blur-sm border border-border rounded-lg p-3 max-w-48">
        <h4 className="text-sm font-semibold text-primary mb-2">Navigation</h4>
        <div className="space-y-1 text-xs text-text-secondary">
          <div>• Left click + drag to rotate</div>
          <div>• Right click + drag to pan</div>
          <div>• Scroll to zoom in/out</div>
          <div>• Double click to fly to location</div>
        </div>
      </div>
    </div>
  );
};

export default Globe3D;