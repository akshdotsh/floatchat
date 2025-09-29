import React, { useState, useEffect } from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const NavigationPanel = ({ isCollapsed, onToggle, className = '' }) => {
  const [activeSection, setActiveSection] = useState('recent');
  const [expandedFilters, setExpandedFilters] = useState({
    depth: true,
    temperature: false,
    geographic: false
  });

  const savedQueries = [
    {
      id: 1,
      name: "Atlantic Temperature Trends",
      query: "Show me temperature changes in the North Atlantic over the past 5 years",
      timestamp: new Date(Date.now() - 86400000 * 2),
      type: "temperature"
    },
    {
      id: 2,
      name: "Pacific Salinity Analysis",
      query: "Compare salinity levels between Pacific regions",
      timestamp: new Date(Date.now() - 86400000 * 5),
      type: "salinity"
    },
    {
      id: 3,
      name: "Deep Ocean Currents",
      query: "Analyze current patterns below 2000m depth",
      timestamp: new Date(Date.now() - 86400000 * 7),
      type: "current"
    }
  ];

  const recentVisualizations = [
    {
      id: 1,
      title: "Temperature Heatmap - North Atlantic",
      type: "heatmap",
      timestamp: new Date(Date.now() - 3600000 * 4),
      thumbnail: "https://images.unsplash.com/photo-1559827260-dc66d52bef19?w=100&h=60&fit=crop"
    },
    {
      id: 2,
      title: "3D Current Flow - Pacific",
      type: "3d-flow",
      timestamp: new Date(Date.now() - 3600000 * 8),
      thumbnail: "https://images.unsplash.com/photo-1583212292454-1fe6229603b7?w=100&h=60&fit=crop"
    },
    {
      id: 3,
      title: "Depth Profile Chart",
      type: "line-chart",
      timestamp: new Date(Date.now() - 3600000 * 12),
      thumbnail: "https://images.unsplash.com/photo-1551244072-5d12893278ab?w=100&h=60&fit=crop"
    }
  ];

  const depthRanges = [
    { label: "Surface (0-200m)", value: "0-200", count: 1247 },
    { label: "Intermediate (200-1000m)", value: "200-1000", count: 892 },
    { label: "Deep (1000-4000m)", value: "1000-4000", count: 634 },
    { label: "Abyssal (4000m+)", value: "4000+", count: 156 }
  ];

  const temperatureParams = [
    { label: "Sea Surface Temperature", value: "sst", active: true },
    { label: "Subsurface Temperature", value: "subsurface", active: false },
    { label: "Temperature Anomalies", value: "anomalies", active: false },
    { label: "Thermal Gradients", value: "gradients", active: false }
  ];

  const geographicRegions = [
    { label: "North Atlantic", value: "north-atlantic", floats: 342 },
    { label: "South Pacific", value: "south-pacific", floats: 289 },
    { label: "Indian Ocean", value: "indian-ocean", floats: 156 },
    { label: "Arctic Ocean", value: "arctic", floats: 78 },
    { label: "Southern Ocean", value: "southern", floats: 234 }
  ];

  const handleSectionChange = (section) => {
    setActiveSection(section);
  };

  const handleFilterToggle = (filterType) => {
    setExpandedFilters(prev => ({
      ...prev,
      [filterType]: !prev?.[filterType]
    }));
  };

  const formatTimestamp = (timestamp) => {
    const now = new Date();
    const diff = now - timestamp;
    const hours = Math.floor(diff / (1000 * 60 * 60));
    const days = Math.floor(diff / (1000 * 60 * 60 * 24));
    
    if (days > 0) return `${days}d ago`;
    if (hours > 0) return `${hours}h ago`;
    return 'Just now';
  };

  return (
    <div className={`bg-card border-r border-border h-full flex flex-col transition-all duration-300 ${isCollapsed ? 'w-16' : 'w-80'} ${className}`}>
      {/* Header */}
      <div className="flex items-center justify-between p-4 border-b border-border">
        {!isCollapsed && (
          <div className="flex items-center space-x-3">
            <div className="w-8 h-8 bg-gradient-to-br from-accent to-research-blue rounded-lg flex items-center justify-center">
              <Icon name="Database" size={16} className="text-white" />
            </div>
            <div>
              <h2 className="text-sm font-semibold text-primary">Data Explorer</h2>
              <p className="text-xs text-text-secondary">2.3M active floats</p>
            </div>
          </div>
        )}
        
        <Button
          variant="ghost"
          size="icon"
          onClick={onToggle}
          className="text-text-secondary hover:text-primary"
        >
          <Icon name={isCollapsed ? "ChevronRight" : "ChevronLeft"} size={16} />
        </Button>
      </div>
      {!isCollapsed && (
        <>
          {/* Section Tabs */}
          <div className="flex border-b border-border">
            {[
              { key: 'recent', label: 'Recent', icon: 'Clock' },
              { key: 'saved', label: 'Saved', icon: 'Bookmark' },
              { key: 'filters', label: 'Filters', icon: 'Filter' }
            ]?.map((tab) => (
              <button
                key={tab?.key}
                onClick={() => handleSectionChange(tab?.key)}
                className={`flex-1 flex items-center justify-center space-x-2 py-3 text-sm font-medium transition-colors duration-200 ${
                  activeSection === tab?.key
                    ? 'text-accent border-b-2 border-accent bg-accent/5' :'text-text-secondary hover:text-primary hover:bg-muted/50'
                }`}
              >
                <Icon name={tab?.icon} size={14} />
                <span>{tab?.label}</span>
              </button>
            ))}
          </div>

          {/* Content Area */}
          <div className="flex-1 overflow-y-auto">
            {/* Recent Section */}
            {activeSection === 'recent' && (
              <div className="p-4 space-y-4">
                <div>
                  <h3 className="text-sm font-semibold text-primary mb-3">Recent Visualizations</h3>
                  <div className="space-y-3">
                    {recentVisualizations?.map((viz) => (
                      <div
                        key={viz?.id}
                        className="flex items-center space-x-3 p-3 rounded-lg hover:bg-muted/50 cursor-pointer transition-colors duration-200 group"
                      >
                        <div className="w-12 h-8 rounded overflow-hidden bg-muted flex-shrink-0">
                          <img
                            src={viz?.thumbnail}
                            alt={viz?.title}
                            className="w-full h-full object-cover"
                          />
                        </div>
                        <div className="flex-1 min-w-0">
                          <p className="text-sm font-medium text-primary truncate group-hover:text-accent transition-colors duration-200">
                            {viz?.title}
                          </p>
                          <p className="text-xs text-text-secondary">
                            {formatTimestamp(viz?.timestamp)}
                          </p>
                        </div>
                        <Icon name="ExternalLink" size={14} className="text-text-secondary group-hover:text-accent transition-colors duration-200" />
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            )}

            {/* Saved Section */}
            {activeSection === 'saved' && (
              <div className="p-4 space-y-4">
                <div className="flex items-center justify-between">
                  <h3 className="text-sm font-semibold text-primary">Saved Queries</h3>
                  <Button variant="ghost" size="sm" iconName="Plus" iconSize={14}>
                    New
                  </Button>
                </div>
                <div className="space-y-3">
                  {savedQueries?.map((query) => (
                    <div
                      key={query?.id}
                      className="p-3 rounded-lg border border-border hover:border-accent/50 hover:bg-accent/5 cursor-pointer transition-all duration-200 group"
                    >
                      <div className="flex items-start justify-between mb-2">
                        <h4 className="text-sm font-medium text-primary group-hover:text-accent transition-colors duration-200">
                          {query?.name}
                        </h4>
                        <div className="flex items-center space-x-1">
                          <div className={`w-2 h-2 rounded-full ${
                            query?.type === 'temperature' ? 'bg-red-400' :
                            query?.type === 'salinity' ? 'bg-blue-400' : 'bg-green-400'
                          }`} />
                        </div>
                      </div>
                      <p className="text-xs text-text-secondary mb-2 line-clamp-2">
                        {query?.query}
                      </p>
                      <p className="text-xs text-text-secondary">
                        {formatTimestamp(query?.timestamp)}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Filters Section */}
            {activeSection === 'filters' && (
              <div className="p-4 space-y-4">
                {/* Depth Ranges */}
                <div>
                  <button
                    onClick={() => handleFilterToggle('depth')}
                    className="flex items-center justify-between w-full py-2 text-sm font-semibold text-primary hover:text-accent transition-colors duration-200"
                  >
                    <span>Depth Ranges</span>
                    <Icon 
                      name="ChevronDown" 
                      size={14} 
                      className={`transition-transform duration-200 ${expandedFilters?.depth ? 'rotate-180' : ''}`}
                    />
                  </button>
                  {expandedFilters?.depth && (
                    <div className="mt-2 space-y-2">
                      {depthRanges?.map((range) => (
                        <label key={range?.value} className="flex items-center space-x-3 cursor-pointer group">
                          <input
                            type="checkbox"
                            className="w-4 h-4 text-accent bg-background border-border rounded focus:ring-accent focus:ring-2"
                          />
                          <div className="flex-1">
                            <span className="text-sm text-primary group-hover:text-accent transition-colors duration-200">
                              {range?.label}
                            </span>
                            <span className="text-xs text-text-secondary ml-2">
                              ({range?.count} floats)
                            </span>
                          </div>
                        </label>
                      ))}
                    </div>
                  )}
                </div>

                {/* Temperature Parameters */}
                <div>
                  <button
                    onClick={() => handleFilterToggle('temperature')}
                    className="flex items-center justify-between w-full py-2 text-sm font-semibold text-primary hover:text-accent transition-colors duration-200"
                  >
                    <span>Temperature Parameters</span>
                    <Icon 
                      name="ChevronDown" 
                      size={14} 
                      className={`transition-transform duration-200 ${expandedFilters?.temperature ? 'rotate-180' : ''}`}
                    />
                  </button>
                  {expandedFilters?.temperature && (
                    <div className="mt-2 space-y-2">
                      {temperatureParams?.map((param) => (
                        <label key={param?.value} className="flex items-center space-x-3 cursor-pointer group">
                          <input
                            type="checkbox"
                            defaultChecked={param?.active}
                            className="w-4 h-4 text-accent bg-background border-border rounded focus:ring-accent focus:ring-2"
                          />
                          <span className="text-sm text-primary group-hover:text-accent transition-colors duration-200">
                            {param?.label}
                          </span>
                        </label>
                      ))}
                    </div>
                  )}
                </div>

                {/* Geographic Regions */}
                <div>
                  <button
                    onClick={() => handleFilterToggle('geographic')}
                    className="flex items-center justify-between w-full py-2 text-sm font-semibold text-primary hover:text-accent transition-colors duration-200"
                  >
                    <span>Geographic Regions</span>
                    <Icon 
                      name="ChevronDown" 
                      size={14} 
                      className={`transition-transform duration-200 ${expandedFilters?.geographic ? 'rotate-180' : ''}`}
                    />
                  </button>
                  {expandedFilters?.geographic && (
                    <div className="mt-2 space-y-2">
                      {geographicRegions?.map((region) => (
                        <label key={region?.value} className="flex items-center space-x-3 cursor-pointer group">
                          <input
                            type="checkbox"
                            className="w-4 h-4 text-accent bg-background border-border rounded focus:ring-accent focus:ring-2"
                          />
                          <div className="flex-1">
                            <span className="text-sm text-primary group-hover:text-accent transition-colors duration-200">
                              {region?.label}
                            </span>
                            <span className="text-xs text-text-secondary ml-2">
                              ({region?.floats} floats)
                            </span>
                          </div>
                        </label>
                      ))}
                    </div>
                  )}
                </div>
              </div>
            )}
          </div>

          {/* Status Footer */}
          <div className="border-t border-border p-4">
            <div className="flex items-center space-x-3">
              <div className="relative">
                <div className="w-3 h-3 bg-success rounded-full animate-pulse-gentle"></div>
                <div className="absolute inset-0 w-3 h-3 bg-success rounded-full animate-ping opacity-75"></div>
              </div>
              <div>
                <p className="text-xs font-medium text-primary">Live Data Stream</p>
                <p className="text-xs text-text-secondary">Last update: 2 min ago</p>
              </div>
            </div>
          </div>
        </>
      )}
    </div>
  );
};

export default NavigationPanel;