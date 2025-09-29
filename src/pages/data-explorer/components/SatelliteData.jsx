import React, { useState } from 'react';
import Header from '../../../components/ui/Header';
import Sidebar from '../../../components/ui/Sidebar';
import Button from '../../../components/ui/Button';
import Icon from '../../../components/AppIcon';

const SatelliteData = () => {
  const [isSidebarCollapsed, setIsSidebarCollapsed] = useState(false);
  const [selectedSatellite, setSelectedSatellite] = useState('');
  const [selectedParameter, setSelectedParameter] = useState('');
  const [dateRange, setDateRange] = useState({ start: '', end: '' });
  const [resolution, setResolution] = useState('25km');

  const satellites = [
    { value: 'sentinel-3', label: 'Sentinel-3', description: 'Sea surface temperature, ocean color' },
    { value: 'jason-3', label: 'Jason-3', description: 'Sea level, wave height' },
    { value: 'aqua', label: 'Aqua', description: 'Sea surface temperature, ocean color' },
    { value: 'terra', label: 'Terra', description: 'Ocean color, aerosols' },
    { value: 'metop', label: 'MetOp', description: 'Sea surface temperature, wind' },
    { value: 'gcom-w', label: 'GCOM-W', description: 'Sea surface temperature, precipitation' }
  ];

  const parameters = [
    { value: 'sst', label: 'Sea Surface Temperature', unit: '°C' },
    { value: 'chlorophyll', label: 'Chlorophyll-a', unit: 'mg/m³' },
    { value: 'sea-level', label: 'Sea Level Anomaly', unit: 'cm' },
    { value: 'wind-speed', label: 'Wind Speed', unit: 'm/s' },
    { value: 'wave-height', label: 'Significant Wave Height', unit: 'm' },
    { value: 'precipitation', label: 'Precipitation', unit: 'mm/h' }
  ];

  const sampleData = [
    {
      id: 'S3A_20240115_001',
      satellite: 'Sentinel-3A',
      parameter: 'Sea Surface Temperature',
      value: 18.5,
      unit: '°C',
      location: 'North Atlantic',
      coordinates: { lat: 45.2, lon: -25.8 },
      timestamp: '2024-01-15T12:00:00Z',
      resolution: '1km',
      quality: 'high'
    },
    {
      id: 'J3_20240115_002',
      satellite: 'Jason-3',
      parameter: 'Sea Level Anomaly',
      value: 12.3,
      unit: 'cm',
      location: 'South Pacific',
      coordinates: { lat: -35.1, lon: 165.3 },
      timestamp: '2024-01-15T14:30:00Z',
      resolution: '25km',
      quality: 'high'
    },
    {
      id: 'AQUA_20240115_003',
      satellite: 'Aqua',
      parameter: 'Chlorophyll-a',
      value: 0.8,
      unit: 'mg/m³',
      location: 'Indian Ocean',
      coordinates: { lat: -15.7, lon: 75.4 },
      timestamp: '2024-01-15T16:45:00Z',
      resolution: '4km',
      quality: 'medium'
    }
  ];

  const handleSearch = () => {
    console.log('Searching satellite data:', { selectedSatellite, selectedParameter, dateRange, resolution });
  };

  return (
    <div className="min-h-screen bg-background">
      <Header />
      
      <div className="flex pt-16">
        <Sidebar 
          isCollapsed={isSidebarCollapsed} 
          onToggle={() => setIsSidebarCollapsed(!isSidebarCollapsed)} 
        />
        
        <main className={`flex-1 transition-all duration-300 ${isSidebarCollapsed ? 'ml-16' : 'ml-64'}`}>
          <div className="p-6">
            {/* Page Header */}
            <div className="mb-8">
              <div className="flex items-center space-x-3 mb-4">
                <div className="w-12 h-12 bg-gradient-to-br from-primary to-accent rounded-lg flex items-center justify-center">
                  <Icon name="Satellite" size={24} className="text-white" />
                </div>
                <div>
                  <h1 className="text-3xl font-bold text-foreground">Satellite Data</h1>
                  <p className="text-muted-foreground">Earth observation data from space-based sensors</p>
                </div>
              </div>
            </div>

            {/* Search Filters */}
            <div className="bg-card border border-border rounded-lg p-6 mb-6">
              <h2 className="text-xl font-semibold text-foreground mb-4">Search Filters</h2>
              
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-4">
                <div>
                  <label className="block text-sm font-medium text-foreground mb-2">Satellite</label>
                  <select
                    value={selectedSatellite}
                    onChange={(e) => setSelectedSatellite(e.target.value)}
                    className="w-full px-3 py-2 border border-border rounded-md bg-input text-foreground focus:outline-none focus:ring-2 focus:ring-ring"
                  >
                    <option value="">Select satellite</option>
                    {satellites.map(sat => (
                      <option key={sat.value} value={sat.value}>
                        {sat.label}
                      </option>
                    ))}
                  </select>
                </div>
                
                <div>
                  <label className="block text-sm font-medium text-foreground mb-2">Parameter</label>
                  <select
                    value={selectedParameter}
                    onChange={(e) => setSelectedParameter(e.target.value)}
                    className="w-full px-3 py-2 border border-border rounded-md bg-input text-foreground focus:outline-none focus:ring-2 focus:ring-ring"
                  >
                    <option value="">Select parameter</option>
                    {parameters.map(param => (
                      <option key={param.value} value={param.value}>
                        {param.label}
                      </option>
                    ))}
                  </select>
                </div>
                
                <div>
                  <label className="block text-sm font-medium text-foreground mb-2">Date Range</label>
                  <div className="flex space-x-2">
                    <input
                      type="date"
                      value={dateRange.start}
                      onChange={(e) => setDateRange(prev => ({ ...prev, start: e.target.value }))}
                      className="flex-1 px-3 py-2 border border-border rounded-md bg-input text-foreground focus:outline-none focus:ring-2 focus:ring-ring"
                    />
                    <input
                      type="date"
                      value={dateRange.end}
                      onChange={(e) => setDateRange(prev => ({ ...prev, end: e.target.value }))}
                      className="flex-1 px-3 py-2 border border-border rounded-md bg-input text-foreground focus:outline-none focus:ring-2 focus:ring-ring"
                    />
                  </div>
                </div>
                
                <div>
                  <label className="block text-sm font-medium text-foreground mb-2">Resolution</label>
                  <select
                    value={resolution}
                    onChange={(e) => setResolution(e.target.value)}
                    className="w-full px-3 py-2 border border-border rounded-md bg-input text-foreground focus:outline-none focus:ring-2 focus:ring-ring"
                  >
                    <option value="1km">1km</option>
                    <option value="4km">4km</option>
                    <option value="25km">25km</option>
                    <option value="50km">50km</option>
                  </select>
                </div>
              </div>
              
              <div className="flex space-x-3">
                <Button onClick={handleSearch} className="bg-accent hover:bg-accent/90 text-accent-foreground">
                  <Icon name="Search" size={16} className="mr-2" />
                  Search Satellite Data
                </Button>
                <Button variant="outline" onClick={() => {
                  setSelectedSatellite('');
                  setSelectedParameter('');
                  setDateRange({ start: '', end: '' });
                  setResolution('25km');
                }}>
                  Reset Filters
                </Button>
              </div>
            </div>

            {/* Data Table */}
            <div className="bg-card border border-border rounded-lg overflow-hidden">
              <div className="p-4 border-b border-border">
                <h2 className="text-xl font-semibold text-foreground">Satellite Observations</h2>
                <p className="text-muted-foreground">Recent data from {sampleData.length} satellite passes</p>
              </div>
              
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead className="bg-muted/50">
                    <tr>
                      <th className="px-4 py-3 text-left text-sm font-medium text-foreground">Data ID</th>
                      <th className="px-4 py-3 text-left text-sm font-medium text-foreground">Satellite</th>
                      <th className="px-4 py-3 text-left text-sm font-medium text-foreground">Parameter</th>
                      <th className="px-4 py-3 text-left text-sm font-medium text-foreground">Value</th>
                      <th className="px-4 py-3 text-left text-sm font-medium text-foreground">Location</th>
                      <th className="px-4 py-3 text-left text-sm font-medium text-foreground">Coordinates</th>
                      <th className="px-4 py-3 text-left text-sm font-medium text-foreground">Timestamp</th>
                      <th className="px-4 py-3 text-left text-sm font-medium text-foreground">Resolution</th>
                      <th className="px-4 py-3 text-left text-sm font-medium text-foreground">Quality</th>
                      <th className="px-4 py-3 text-left text-sm font-medium text-foreground">Actions</th>
                    </tr>
                  </thead>
                  <tbody>
                    {sampleData.map((data) => (
                      <tr key={data.id} className="border-b border-border hover:bg-muted/30">
                        <td className="px-4 py-3 text-sm text-foreground font-mono">{data.id}</td>
                        <td className="px-4 py-3 text-sm text-foreground">{data.satellite}</td>
                        <td className="px-4 py-3 text-sm text-foreground">{data.parameter}</td>
                        <td className="px-4 py-3 text-sm text-foreground font-semibold">
                          {data.value} {data.unit}
                        </td>
                        <td className="px-4 py-3 text-sm text-foreground">{data.location}</td>
                        <td className="px-4 py-3 text-sm text-muted-foreground">
                          {data.coordinates.lat}°, {data.coordinates.lon}°
                        </td>
                        <td className="px-4 py-3 text-sm text-muted-foreground">
                          {new Date(data.timestamp).toLocaleString()}
                        </td>
                        <td className="px-4 py-3 text-sm text-foreground">{data.resolution}</td>
                        <td className="px-4 py-3">
                          <span className={`inline-flex items-center px-2 py-1 rounded-full text-xs font-medium ${
                            data.quality === 'high' 
                              ? 'bg-success/10 text-success' 
                              : 'bg-warning/10 text-warning'
                          }`}>
                            {data.quality}
                          </span>
                        </td>
                        <td className="px-4 py-3">
                          <div className="flex space-x-2">
                            <Button size="sm" variant="outline">
                              <Icon name="Eye" size={14} />
                            </Button>
                            <Button size="sm" variant="outline">
                              <Icon name="Download" size={14} />
                            </Button>
                            <Button size="sm" variant="outline">
                              <Icon name="Map" size={14} />
                            </Button>
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>

            {/* Statistics Cards */}
            <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mt-6">
              <div className="bg-card border border-border rounded-lg p-4">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm text-muted-foreground">Active Satellites</p>
                    <p className="text-2xl font-bold text-foreground">12</p>
                  </div>
                  <Icon name="Satellite" size={24} className="text-accent" />
                </div>
              </div>
              
              <div className="bg-card border border-border rounded-lg p-4">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm text-muted-foreground">Daily Passes</p>
                    <p className="text-2xl font-bold text-foreground">847</p>
                  </div>
                  <Icon name="Activity" size={24} className="text-success" />
                </div>
              </div>
              
              <div className="bg-card border border-border rounded-lg p-4">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm text-muted-foreground">Data Products</p>
                    <p className="text-2xl font-bold text-foreground">24</p>
                  </div>
                  <Icon name="Package" size={24} className="text-primary" />
                </div>
              </div>
              
              <div className="bg-card border border-border rounded-lg p-4">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm text-muted-foreground">Coverage</p>
                    <p className="text-2xl font-bold text-foreground">Global</p>
                  </div>
                  <Icon name="Globe" size={24} className="text-warning" />
                </div>
              </div>
            </div>

            {/* Satellite Information */}
            <div className="mt-6 bg-card border border-border rounded-lg p-6">
              <h2 className="text-xl font-semibold text-foreground mb-4">Available Satellites</h2>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                {satellites.map(satellite => (
                  <div key={satellite.value} className="border border-border rounded-lg p-4">
                    <h3 className="font-semibold text-foreground mb-2">{satellite.label}</h3>
                    <p className="text-sm text-muted-foreground mb-3">{satellite.description}</p>
                    <div className="flex space-x-2">
                      <Button size="sm" variant="outline">
                        <Icon name="Info" size={14} className="mr-1" />
                        Details
                      </Button>
                      <Button size="sm" variant="outline">
                        <Icon name="Calendar" size={14} className="mr-1" />
                        Schedule
                      </Button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </main>
      </div>
    </div>
  );
};

export default SatelliteData;
