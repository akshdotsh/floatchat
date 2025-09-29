import React, { useState } from 'react';
import Header from '../../../components/ui/Header';
import Sidebar from '../../../components/ui/Sidebar';
import Button from '../../../components/ui/Button';
import Icon from '../../../components/AppIcon';

const ArgoFloats = () => {
  const [isSidebarCollapsed, setIsSidebarCollapsed] = useState(false);
  const [selectedRegion, setSelectedRegion] = useState('');
  const [dateRange, setDateRange] = useState({ start: '', end: '' });
  const [depthRange, setDepthRange] = useState({ min: 0, max: 2000 });

  const regions = [
    { value: 'global', label: 'Global' },
    { value: 'north-atlantic', label: 'North Atlantic' },
    { value: 'south-atlantic', label: 'South Atlantic' },
    { value: 'north-pacific', label: 'North Pacific' },
    { value: 'south-pacific', label: 'South Pacific' },
    { value: 'indian-ocean', label: 'Indian Ocean' },
    { value: 'southern-ocean', label: 'Southern Ocean' },
    { value: 'arctic', label: 'Arctic' }
  ];

  const sampleData = [
    {
      id: '6901234',
      name: 'ARGO Float 6901234',
      location: 'North Atlantic',
      coordinates: { lat: 45.2, lon: -25.8 },
      depth: 1000,
      temperature: 4.2,
      salinity: 34.8,
      lastUpdate: '2024-01-15',
      status: 'active'
    },
    {
      id: '6901235',
      name: 'ARGO Float 6901235',
      location: 'South Pacific',
      coordinates: { lat: -35.1, lon: 165.3 },
      depth: 1500,
      temperature: 2.8,
      salinity: 35.1,
      lastUpdate: '2024-01-14',
      status: 'active'
    },
    {
      id: '6901236',
      name: 'ARGO Float 6901236',
      location: 'Indian Ocean',
      coordinates: { lat: -15.7, lon: 75.4 },
      depth: 800,
      temperature: 8.5,
      salinity: 34.2,
      lastUpdate: '2024-01-13',
      status: 'maintenance'
    }
  ];

  const handleSearch = () => {
    console.log('Searching ARGO data:', { selectedRegion, dateRange, depthRange });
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
                <div className="w-12 h-12 bg-gradient-to-br from-accent to-primary rounded-lg flex items-center justify-center">
                  <Icon name="Waves" size={24} className="text-white" />
                </div>
                <div>
                  <h1 className="text-3xl font-bold text-foreground">ARGO Floats</h1>
                  <p className="text-muted-foreground">Real-time ocean profiling data from autonomous floats</p>
                </div>
              </div>
            </div>

            {/* Search Filters */}
            <div className="bg-card border border-border rounded-lg p-6 mb-6">
              <h2 className="text-xl font-semibold text-foreground mb-4">Search Filters</h2>
              
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-4">
                <div>
                  <label className="block text-sm font-medium text-foreground mb-2">Ocean Region</label>
                  <select
                    value={selectedRegion}
                    onChange={(e) => setSelectedRegion(e.target.value)}
                    className="w-full px-3 py-2 border border-border rounded-md bg-input text-foreground focus:outline-none focus:ring-2 focus:ring-ring"
                  >
                    <option value="">Select region</option>
                    {regions.map(region => (
                      <option key={region.value} value={region.value}>
                        {region.label}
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
                  <label className="block text-sm font-medium text-foreground mb-2">Depth Range (m)</label>
                  <div className="flex space-x-2">
                    <input
                      type="number"
                      placeholder="Min"
                      value={depthRange.min}
                      onChange={(e) => setDepthRange(prev => ({ ...prev, min: parseInt(e.target.value) || 0 }))}
                      className="flex-1 px-3 py-2 border border-border rounded-md bg-input text-foreground focus:outline-none focus:ring-2 focus:ring-ring"
                    />
                    <input
                      type="number"
                      placeholder="Max"
                      value={depthRange.max}
                      onChange={(e) => setDepthRange(prev => ({ ...prev, max: parseInt(e.target.value) || 2000 }))}
                      className="flex-1 px-3 py-2 border border-border rounded-md bg-input text-foreground focus:outline-none focus:ring-2 focus:ring-ring"
                    />
                  </div>
                </div>
              </div>
              
              <div className="flex space-x-3">
                <Button onClick={handleSearch} className="bg-accent hover:bg-accent/90 text-accent-foreground">
                  <Icon name="Search" size={16} className="mr-2" />
                  Search ARGO Data
                </Button>
                <Button variant="outline" onClick={() => {
                  setSelectedRegion('');
                  setDateRange({ start: '', end: '' });
                  setDepthRange({ min: 0, max: 2000 });
                }}>
                  Reset Filters
                </Button>
              </div>
            </div>

            {/* Data Table */}
            <div className="bg-card border border-border rounded-lg overflow-hidden">
              <div className="p-4 border-b border-border">
                <h2 className="text-xl font-semibold text-foreground">ARGO Float Data</h2>
                <p className="text-muted-foreground">Live data from {sampleData.length} active floats</p>
              </div>
              
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead className="bg-muted/50">
                    <tr>
                      <th className="px-4 py-3 text-left text-sm font-medium text-foreground">Float ID</th>
                      <th className="px-4 py-3 text-left text-sm font-medium text-foreground">Location</th>
                      <th className="px-4 py-3 text-left text-sm font-medium text-foreground">Coordinates</th>
                      <th className="px-4 py-3 text-left text-sm font-medium text-foreground">Depth (m)</th>
                      <th className="px-4 py-3 text-left text-sm font-medium text-foreground">Temperature (°C)</th>
                      <th className="px-4 py-3 text-left text-sm font-medium text-foreground">Salinity (PSU)</th>
                      <th className="px-4 py-3 text-left text-sm font-medium text-foreground">Last Update</th>
                      <th className="px-4 py-3 text-left text-sm font-medium text-foreground">Status</th>
                      <th className="px-4 py-3 text-left text-sm font-medium text-foreground">Actions</th>
                    </tr>
                  </thead>
                  <tbody>
                    {sampleData.map((float) => (
                      <tr key={float.id} className="border-b border-border hover:bg-muted/30">
                        <td className="px-4 py-3 text-sm text-foreground font-mono">{float.id}</td>
                        <td className="px-4 py-3 text-sm text-foreground">{float.location}</td>
                        <td className="px-4 py-3 text-sm text-muted-foreground">
                          {float.coordinates.lat}°, {float.coordinates.lon}°
                        </td>
                        <td className="px-4 py-3 text-sm text-foreground">{float.depth}</td>
                        <td className="px-4 py-3 text-sm text-foreground">{float.temperature}</td>
                        <td className="px-4 py-3 text-sm text-foreground">{float.salinity}</td>
                        <td className="px-4 py-3 text-sm text-muted-foreground">{float.lastUpdate}</td>
                        <td className="px-4 py-3">
                          <span className={`inline-flex items-center px-2 py-1 rounded-full text-xs font-medium ${
                            float.status === 'active' 
                              ? 'bg-success/10 text-success' 
                              : 'bg-warning/10 text-warning'
                          }`}>
                            {float.status}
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
                    <p className="text-sm text-muted-foreground">Total Floats</p>
                    <p className="text-2xl font-bold text-foreground">3,847</p>
                  </div>
                  <Icon name="Waves" size={24} className="text-accent" />
                </div>
              </div>
              
              <div className="bg-card border border-border rounded-lg p-4">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm text-muted-foreground">Active Floats</p>
                    <p className="text-2xl font-bold text-foreground">3,234</p>
                  </div>
                  <Icon name="CheckCircle" size={24} className="text-success" />
                </div>
              </div>
              
              <div className="bg-card border border-border rounded-lg p-4">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm text-muted-foreground">Data Points</p>
                    <p className="text-2xl font-bold text-foreground">2.1M</p>
                  </div>
                  <Icon name="Database" size={24} className="text-primary" />
                </div>
              </div>
              
              <div className="bg-card border border-border rounded-lg p-4">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm text-muted-foreground">Coverage</p>
                    <p className="text-2xl font-bold text-foreground">89%</p>
                  </div>
                  <Icon name="Globe" size={24} className="text-warning" />
                </div>
              </div>
            </div>
          </div>
        </main>
      </div>
    </div>
  );
};

export default ArgoFloats;
