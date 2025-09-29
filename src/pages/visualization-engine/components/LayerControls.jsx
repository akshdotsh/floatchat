import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';
import { Checkbox } from '../../../components/ui/Checkbox';

const LayerControls = ({ activeLayers, onLayerToggle, onParameterChange, selectedParameter }) => {
  const [isCollapsed, setIsCollapsed] = useState(false);

  const dataLayers = [
    {
      id: 'surface-temp',
      name: 'Surface Temperature',
      icon: 'Thermometer',
      description: 'Sea surface temperature data',
      color: '#FF6B6B',
      active: true
    },
    {
      id: 'deep-currents',
      name: 'Deep Ocean Currents',
      icon: 'Waves',
      description: 'Current velocity and direction',
      color: '#4ECDC4',
      active: false
    },
    {
      id: 'salinity',
      name: 'Salinity Levels',
      icon: 'Droplets',
      description: 'Salt concentration measurements',
      color: '#45B7D1',
      active: true
    },
    {
      id: 'argo-floats',
      name: 'ARGO Float Positions',
      icon: 'MapPin',
      description: 'Active float locations',
      color: '#96CEB4',
      active: true
    },
    {
      id: 'bathymetry',
      name: 'Ocean Depth',
      icon: 'Mountain',
      description: 'Seafloor topography',
      color: '#FFEAA7',
      active: false
    },
    {
      id: 'seasonal-variation',
      name: 'Seasonal Patterns',
      icon: 'Calendar',
      description: 'Temporal data variations',
      color: '#DDA0DD',
      active: false
    }
  ];

  const parameters = [
    { id: 'temperature', name: 'Temperature', unit: '°C', icon: 'Thermometer' },
    { id: 'salinity', name: 'Salinity', unit: 'PSU', icon: 'Droplets' },
    { id: 'pressure', name: 'Pressure', unit: 'dbar', icon: 'Gauge' },
    { id: 'oxygen', name: 'Dissolved Oxygen', unit: 'μmol/kg', icon: 'Wind' }
  ];

  const depthRanges = [
    { id: 'surface', name: 'Surface (0-10m)', range: [0, 10] },
    { id: 'mixed', name: 'Mixed Layer (0-200m)', range: [0, 200] },
    { id: 'thermocline', name: 'Thermocline (200-1000m)', range: [200, 1000] },
    { id: 'deep', name: 'Deep Ocean (1000-2000m)', range: [1000, 2000] },
    { id: 'abyssal', name: 'Abyssal (2000m+)', range: [2000, 6000] }
  ];

  return (
    <div className="bg-card border-r border-border h-full flex flex-col">
      {/* Header */}
      <div className="flex items-center justify-between p-4 border-b border-border">
        <div className="flex items-center space-x-3">
          <div className="w-8 h-8 bg-gradient-to-br from-accent to-research-blue rounded-lg flex items-center justify-center">
            <Icon name="Layers" size={16} className="text-white" />
          </div>
          {!isCollapsed && (
            <div>
              <h2 className="text-sm font-semibold text-primary">Data Layers</h2>
              <p className="text-xs text-text-secondary">Visualization Controls</p>
            </div>
          )}
        </div>
        <Button
          variant="ghost"
          size="icon"
          onClick={() => setIsCollapsed(!isCollapsed)}
          className="text-text-secondary hover:text-primary"
        >
          <Icon name={isCollapsed ? "ChevronRight" : "ChevronLeft"} size={16} />
        </Button>
      </div>
      {!isCollapsed && (
        <div className="flex-1 overflow-y-auto">
          {/* Parameter Selection */}
          <div className="p-4 border-b border-border">
            <h3 className="text-sm font-semibold text-primary mb-3">Primary Parameter</h3>
            <div className="space-y-2">
              {parameters?.map((param) => (
                <button
                  key={param?.id}
                  onClick={() => onParameterChange(param?.id)}
                  className={`w-full flex items-center space-x-3 p-3 rounded-lg text-sm transition-all duration-200 ${
                    selectedParameter === param?.id
                      ? 'bg-accent/10 text-accent border border-accent/20' :'text-text-secondary hover:text-primary hover:bg-muted/50'
                  }`}
                >
                  <Icon name={param?.icon} size={16} />
                  <div className="flex-1 text-left">
                    <div className="font-medium">{param?.name}</div>
                    <div className="text-xs opacity-70">{param?.unit}</div>
                  </div>
                </button>
              ))}
            </div>
          </div>

          {/* Data Layers */}
          <div className="p-4 border-b border-border">
            <h3 className="text-sm font-semibold text-primary mb-3">Active Layers</h3>
            <div className="space-y-2">
              {dataLayers?.map((layer) => (
                <div key={layer?.id} className="flex items-center space-x-3 p-2 rounded-lg hover:bg-muted/30 transition-colors duration-200">
                  <Checkbox
                    checked={activeLayers?.includes(layer?.id)}
                    onChange={(e) => onLayerToggle(layer?.id, e?.target?.checked)}
                  />
                  <div 
                    className="w-3 h-3 rounded-full flex-shrink-0"
                    style={{ backgroundColor: layer?.color }}
                  />
                  <Icon name={layer?.icon} size={16} className="text-text-secondary flex-shrink-0" />
                  <div className="flex-1 min-w-0">
                    <div className="text-sm font-medium text-primary truncate">{layer?.name}</div>
                    <div className="text-xs text-text-secondary truncate">{layer?.description}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Depth Range Selection */}
          <div className="p-4 border-b border-border">
            <h3 className="text-sm font-semibold text-primary mb-3">Depth Range</h3>
            <div className="space-y-2">
              {depthRanges?.map((range) => (
                <button
                  key={range?.id}
                  className="w-full flex items-center justify-between p-3 rounded-lg text-sm text-text-secondary hover:text-primary hover:bg-muted/50 transition-all duration-200"
                >
                  <span className="font-medium">{range?.name}</span>
                  <span className="text-xs opacity-70">{range?.range?.[0]}-{range?.range?.[1]}m</span>
                </button>
              ))}
            </div>
          </div>

          {/* Quick Actions */}
          <div className="p-4">
            <h3 className="text-sm font-semibold text-primary mb-3">Quick Actions</h3>
            <div className="space-y-2">
              <Button variant="outline" size="sm" fullWidth iconName="RotateCcw" iconPosition="left">
                Reset View
              </Button>
              <Button variant="outline" size="sm" fullWidth iconName="Download" iconPosition="left">
                Export Image
              </Button>
              <Button variant="outline" size="sm" fullWidth iconName="Share" iconPosition="left">
                Share View
              </Button>
            </div>
          </div>
        </div>
      )}
      {/* Status */}
      <div className="border-t border-border p-4">
        <div className="flex items-center space-x-3">
          <div className="relative">
            <div className="w-3 h-3 bg-success rounded-full animate-pulse-gentle"></div>
            <div className="absolute inset-0 w-3 h-3 bg-success rounded-full animate-ping opacity-75"></div>
          </div>
          {!isCollapsed && (
            <div>
              <p className="text-xs font-medium text-primary">Rendering Active</p>
              <p className="text-xs text-text-secondary">2.3M data points</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default LayerControls;