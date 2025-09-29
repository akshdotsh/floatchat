import React, { useState, useEffect } from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const VisualizationPanel = ({ className = '' }) => {
  const [activeView, setActiveView] = useState('chart');
  const [chartType, setChartType] = useState('temperature');
  const [timeRange, setTimeRange] = useState('1year');
  const [isLoading, setIsLoading] = useState(false);
  const [zoomLevel, setZoomLevel] = useState(1);

  const viewTypes = [
    { key: 'chart', label: '2D Charts', icon: 'BarChart3' },
    { key: 'globe', label: '3D Globe', icon: 'Globe' },
    { key: 'map', label: 'Map View', icon: 'Map' },
    { key: 'table', label: 'Data Table', icon: 'Table' }
  ];

  const chartTypes = [
    { key: 'temperature', label: 'Temperature', color: 'from-red-500 to-orange-500' },
    { key: 'salinity', label: 'Salinity', color: 'from-blue-500 to-cyan-500' },
    { key: 'depth', label: 'Depth Profile', color: 'from-indigo-500 to-purple-500' },
    { key: 'currents', label: 'Ocean Currents', color: 'from-green-500 to-teal-500' }
  ];

  const timeRanges = [
    { key: '1month', label: '1 Month' },
    { key: '3months', label: '3 Months' },
    { key: '1year', label: '1 Year' },
    { key: '5years', label: '5 Years' }
  ];

  const mockDataPoints = [
    { x: '2024-01', y: 15.2, region: 'North Atlantic' },
    { x: '2024-02', y: 14.8, region: 'North Atlantic' },
    { x: '2024-03', y: 16.1, region: 'North Atlantic' },
    { x: '2024-04', y: 17.3, region: 'North Atlantic' },
    { x: '2024-05', y: 18.9, region: 'North Atlantic' },
    { x: '2024-06', y: 20.1, region: 'North Atlantic' },
    { x: '2024-07', y: 21.4, region: 'North Atlantic' },
    { x: '2024-08', y: 22.1, region: 'North Atlantic' },
    { x: '2024-09', y: 20.8, region: 'North Atlantic' }
  ];

  const handleViewChange = (view) => {
    setActiveView(view);
    setIsLoading(true);
    setTimeout(() => setIsLoading(false), 800);
  };

  const handleChartTypeChange = (type) => {
    setChartType(type);
    setIsLoading(true);
    setTimeout(() => setIsLoading(false), 600);
  };

  const handleExport = () => {
    console.log('Exporting visualization...');
  };

  const handleZoomIn = () => {
    setZoomLevel(prev => Math.min(prev * 1.2, 3));
  };

  const handleZoomOut = () => {
    setZoomLevel(prev => Math.max(prev / 1.2, 0.5));
  };

  const renderChart = () => {
    const selectedChart = chartTypes?.find(c => c?.key === chartType);
    
    return (
      <div className="relative w-full h-full bg-card rounded-lg border border-border overflow-hidden">
        {/* Chart Header */}
        <div className="flex items-center justify-between p-4 border-b border-border">
          <div>
            <h3 className="text-sm font-semibold text-primary">{selectedChart?.label} Analysis</h3>
            <p className="text-xs text-text-secondary">North Atlantic Region • {timeRange}</p>
          </div>
          <div className="flex items-center space-x-2">
            <Button variant="ghost" size="sm" iconName="Download" iconSize={14} onClick={handleExport}>
              Export
            </Button>
            <Button variant="ghost" size="sm" iconName="Maximize2" iconSize={14}>
              Fullscreen
            </Button>
          </div>
        </div>
        {/* Chart Area */}
        <div className="relative h-80 p-4">
          {isLoading ? (
            <div className="flex items-center justify-center h-full">
              <div className="flex flex-col items-center space-y-3">
                <div className="w-8 h-8 border-2 border-accent border-t-transparent rounded-full animate-spin"></div>
                <p className="text-sm text-text-secondary">Loading visualization...</p>
              </div>
            </div>
          ) : (
            <div className={`w-full h-full bg-gradient-to-br ${selectedChart?.color}/10 rounded-lg relative overflow-hidden`}>
              {/* Mock Chart Visualization */}
              <svg className="w-full h-full" viewBox="0 0 400 300">
                {/* Grid Lines */}
                <defs>
                  <pattern id="grid" width="40" height="30" patternUnits="userSpaceOnUse">
                    <path d="M 40 0 L 0 0 0 30" fill="none" stroke="currentColor" strokeWidth="0.5" className="text-border" />
                  </pattern>
                </defs>
                <rect width="100%" height="100%" fill="url(#grid)" />
                
                {/* Chart Data */}
                {chartType === 'temperature' && (
                  <>
                    {/* Temperature Line Chart */}
                    <polyline
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="3"
                      className="text-red-500"
                      points="40,200 80,190 120,210 160,180 200,160 240,140 280,120 320,110 360,130"
                    />
                    {/* Data Points */}
                    {[40, 80, 120, 160, 200, 240, 280, 320, 360]?.map((x, i) => (
                      <circle
                        key={i}
                        cx={x}
                        cy={[200, 190, 210, 180, 160, 140, 120, 110, 130]?.[i]}
                        r="4"
                        fill="currentColor"
                        className="text-red-500 hover:text-red-400 cursor-pointer"
                      />
                    ))}
                  </>
                )}
                
                {chartType === 'salinity' && (
                  <>
                    {/* Salinity Bar Chart */}
                    {[40, 80, 120, 160, 200, 240, 280, 320, 360]?.map((x, i) => (
                      <rect
                        key={i}
                        x={x - 15}
                        y={[180, 170, 190, 160, 150, 140, 130, 120, 140]?.[i]}
                        width="30"
                        height={250 - [180, 170, 190, 160, 150, 140, 130, 120, 140]?.[i]}
                        fill="currentColor"
                        className="text-blue-500 hover:text-blue-400 cursor-pointer"
                      />
                    ))}
                  </>
                )}
                
                {chartType === 'depth' && (
                  <>
                    {/* Depth Profile */}
                    <path
                      d="M40,250 Q120,200 200,180 T360,160"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="3"
                      className="text-indigo-500"
                    />
                    <path
                      d="M40,250 Q120,220 200,200 T360,180"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeDasharray="5,5"
                      className="text-purple-500"
                    />
                  </>
                )}
                
                {chartType === 'currents' && (
                  <>
                    {/* Current Vectors */}
                    {[60, 120, 180, 240, 300]?.map((x, i) => (
                      <g key={i}>
                        <line
                          x1={x}
                          y1={150}
                          x2={x + [20, -15, 25, -10, 18]?.[i]}
                          y2={150 + [10, -20, 5, 15, -8]?.[i]}
                          stroke="currentColor"
                          strokeWidth="2"
                          className="text-green-500"
                        />
                        <polygon
                          points={`${x + [20, -15, 25, -10, 18]?.[i]},${150 + [10, -20, 5, 15, -8]?.[i]} ${x + [15, -10, 20, -5, 13]?.[i]},${150 + [5, -15, 0, 10, -3]?.[i]} ${x + [15, -10, 20, -5, 13]?.[i]},${150 + [15, -25, 10, 20, -13]?.[i]}`}
                          fill="currentColor"
                          className="text-green-500"
                        />
                      </g>
                    ))}
                  </>
                )}
                
                {/* Axes */}
                <line x1="40" y1="250" x2="360" y2="250" stroke="currentColor" strokeWidth="2" className="text-text-secondary" />
                <line x1="40" y1="50" x2="40" y2="250" stroke="currentColor" strokeWidth="2" className="text-text-secondary" />
              </svg>
              
              {/* Interactive Tooltip */}
              <div className="absolute top-4 right-4 bg-popover border border-border rounded-lg p-3 shadow-lg opacity-0 hover:opacity-100 transition-opacity duration-200">
                <div className="text-xs space-y-1">
                  <div className="font-medium text-primary">Current Value</div>
                  <div className="text-text-secondary">
                    {chartType === 'temperature' && '21.4°C'}
                    {chartType === 'salinity' && '35.1 PSU'}
                    {chartType === 'depth' && '1,247m'}
                    {chartType === 'currents' && '0.28 m/s'}
                  </div>
                  <div className="text-text-secondary">Sep 2024</div>
                </div>
              </div>
            </div>
          )}
        </div>
        {/* Chart Controls */}
        <div className="flex items-center justify-between p-4 border-t border-border bg-muted/30">
          <div className="flex items-center space-x-2">
            <Button
              variant="ghost"
              size="sm"
              iconName="ZoomIn"
              iconSize={14}
              onClick={handleZoomIn}
              disabled={zoomLevel >= 3}
            />
            <Button
              variant="ghost"
              size="sm"
              iconName="ZoomOut"
              iconSize={14}
              onClick={handleZoomOut}
              disabled={zoomLevel <= 0.5}
            />
            <span className="text-xs text-text-secondary">
              {Math.round(zoomLevel * 100)}%
            </span>
          </div>
          
          <div className="flex items-center space-x-2">
            <select
              value={timeRange}
              onChange={(e) => setTimeRange(e?.target?.value)}
              className="text-xs bg-background border border-border rounded px-2 py-1 text-text-secondary focus:outline-none focus:ring-2 focus:ring-accent"
            >
              {timeRanges?.map((range) => (
                <option key={range?.key} value={range?.key}>
                  {range?.label}
                </option>
              ))}
            </select>
            
            <Button variant="ghost" size="sm" iconName="RefreshCw" iconSize={14}>
              Refresh
            </Button>
          </div>
        </div>
      </div>
    );
  };

  const render3DGlobe = () => (
    <div className="relative w-full h-full bg-card rounded-lg border border-border overflow-hidden">
      <div className="flex items-center justify-between p-4 border-b border-border">
        <div>
          <h3 className="text-sm font-semibold text-primary">3D Ocean Globe</h3>
          <p className="text-xs text-text-secondary">Interactive ARGO Float Trajectories</p>
        </div>
        <div className="flex items-center space-x-2">
          <Button variant="ghost" size="sm" iconName="RotateCcw" iconSize={14}>
            Reset View
          </Button>
          <Button variant="ghost" size="sm" iconName="Maximize2" iconSize={14}>
            Fullscreen
          </Button>
        </div>
      </div>
      
      <div className="relative h-80 bg-gradient-to-br from-ocean-deep/20 via-accent/10 to-research-blue/20 flex items-center justify-center">
        {isLoading ? (
          <div className="flex flex-col items-center space-y-3">
            <div className="w-8 h-8 border-2 border-accent border-t-transparent rounded-full animate-spin"></div>
            <p className="text-sm text-text-secondary">Loading 3D globe...</p>
          </div>
        ) : (
          <div className="relative">
            <div className="w-48 h-48 rounded-full bg-gradient-to-br from-blue-600 via-blue-500 to-green-400 animate-pulse-gentle shadow-2xl">
              <div className="absolute inset-4 rounded-full bg-gradient-to-br from-blue-700/50 to-green-500/50 animate-spin" style={{ animationDuration: '20s' }}>
                {/* Simulated continents */}
                <div className="absolute top-8 left-12 w-16 h-8 bg-green-600/60 rounded-lg transform rotate-12"></div>
                <div className="absolute bottom-12 right-8 w-12 h-12 bg-green-600/60 rounded-full"></div>
                <div className="absolute top-16 right-6 w-8 h-16 bg-green-600/60 rounded-lg transform -rotate-45"></div>
              </div>
              
              {/* Float trajectory points */}
              <div className="absolute top-12 left-16 w-2 h-2 bg-accent rounded-full animate-ping"></div>
              <div className="absolute bottom-16 right-12 w-2 h-2 bg-accent rounded-full animate-ping" style={{ animationDelay: '0.5s' }}></div>
              <div className="absolute top-20 right-20 w-2 h-2 bg-accent rounded-full animate-ping" style={{ animationDelay: '1s' }}></div>
              <div className="absolute bottom-8 left-20 w-2 h-2 bg-accent rounded-full animate-ping" style={{ animationDelay: '1.5s' }}></div>
            </div>
            
            <div className="absolute -bottom-4 left-1/2 transform -translate-x-1/2 text-xs text-text-secondary bg-popover border border-border rounded px-2 py-1">
              156 Active Floats
            </div>
          </div>
        )}
      </div>
      
      <div className="p-4 border-t border-border bg-muted/30">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-4">
            <div className="flex items-center space-x-2">
              <div className="w-3 h-3 bg-accent rounded-full"></div>
              <span className="text-xs text-text-secondary">ARGO Floats</span>
            </div>
            <div className="flex items-center space-x-2">
              <div className="w-3 h-3 bg-green-500 rounded-full"></div>
              <span className="text-xs text-text-secondary">Land Masses</span>
            </div>
          </div>
          
          <div className="text-xs text-text-secondary">
            Drag to rotate • Scroll to zoom
          </div>
        </div>
      </div>
    </div>
  );

  return (
    <div className={`bg-background flex flex-col h-full ${className}`}>
      {/* Panel Header */}
      <div className="flex items-center justify-between p-4 border-b border-border bg-card">
        <div className="flex items-center space-x-3">
          <div className="w-8 h-8 bg-gradient-to-br from-accent to-research-blue rounded-lg flex items-center justify-center">
            <Icon name="BarChart3" size={16} className="text-white" />
          </div>
          <div>
            <h2 className="text-sm font-semibold text-primary">Visualization Engine</h2>
            <p className="text-xs text-text-secondary">Interactive Data Analysis</p>
          </div>
        </div>
        
        <div className="flex items-center space-x-2">
          <Button variant="ghost" size="sm" iconName="Settings" iconSize={14}>
            Configure
          </Button>
          <Button variant="ghost" size="sm" iconName="Share" iconSize={14}>
            Share
          </Button>
        </div>
      </div>
      {/* View Type Tabs */}
      <div className="flex border-b border-border bg-card">
        {viewTypes?.map((view) => (
          <button
            key={view?.key}
            onClick={() => handleViewChange(view?.key)}
            className={`flex-1 flex items-center justify-center space-x-2 py-3 text-sm font-medium transition-all duration-200 ${
              activeView === view?.key
                ? 'text-accent border-b-2 border-accent bg-accent/5' :'text-text-secondary hover:text-primary hover:bg-muted/50'
            }`}
          >
            <Icon name={view?.icon} size={16} />
            <span>{view?.label}</span>
          </button>
        ))}
      </div>
      {/* Chart Type Selection */}
      {activeView === 'chart' && (
        <div className="flex items-center space-x-2 p-4 border-b border-border bg-muted/30">
          <span className="text-sm font-medium text-primary">Data Type:</span>
          <div className="flex space-x-1">
            {chartTypes?.map((type) => (
              <button
                key={type?.key}
                onClick={() => handleChartTypeChange(type?.key)}
                className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-all duration-200 ${
                  chartType === type?.key
                    ? 'bg-accent text-accent-foreground shadow-discovery'
                    : 'bg-background text-text-secondary hover:text-primary hover:bg-muted border border-border'
                }`}
              >
                {type?.label}
              </button>
            ))}
          </div>
        </div>
      )}
      {/* Visualization Content */}
      <div className="flex-1 p-4">
        {activeView === 'chart' && renderChart()}
        {activeView === 'globe' && render3DGlobe()}
        {activeView === 'map' && (
          <div className="w-full h-full bg-card rounded-lg border border-border flex items-center justify-center">
            <div className="text-center">
              <Icon name="Map" size={48} className="text-text-secondary mb-4 mx-auto" />
              <p className="text-sm text-text-secondary">Map view coming soon</p>
            </div>
          </div>
        )}
        {activeView === 'table' && (
          <div className="w-full h-full bg-card rounded-lg border border-border overflow-hidden">
            <div className="p-4 border-b border-border">
              <h3 className="text-sm font-semibold text-primary">Data Table View</h3>
            </div>
            <div className="overflow-auto">
              <table className="w-full text-sm">
                <thead className="bg-muted/50">
                  <tr>
                    <th className="text-left p-3 font-medium text-primary">Date</th>
                    <th className="text-left p-3 font-medium text-primary">Temperature (°C)</th>
                    <th className="text-left p-3 font-medium text-primary">Depth (m)</th>
                    <th className="text-left p-3 font-medium text-primary">Location</th>
                  </tr>
                </thead>
                <tbody>
                  {mockDataPoints?.map((point, index) => (
                    <tr key={index} className="border-b border-border hover:bg-muted/30">
                      <td className="p-3 text-text-secondary">{point?.x}</td>
                      <td className="p-3 text-primary">{point?.y}</td>
                      <td className="p-3 text-text-secondary">{Math.floor(Math.random() * 2000) + 100}</td>
                      <td className="p-3 text-text-secondary">{point?.region}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default VisualizationPanel;