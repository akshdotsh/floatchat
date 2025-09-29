import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import Header from '../../components/ui/Header';
import Sidebar from '../../components/ui/Sidebar';
import Icon from '../../components/AppIcon';
import Button from '../../components/ui/Button';
import SearchFilters from './components/SearchFilters';
import QueryBuilder from './components/QueryBuilder';
import ResultsTable from './components/ResultsTable';
import SavedSearches from './components/SavedSearches';
import ExportModal from './components/ExportModal';

const DataExplorer = () => {
  const navigate = useNavigate();
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);
  const [activeTab, setActiveTab] = useState('filters');
  const [isLoading, setIsLoading] = useState(false);
  const [showExportModal, setShowExportModal] = useState(false);
  const [selectedItems, setSelectedItems] = useState([]);
  const [sortConfig, setSortConfig] = useState({ key: 'date', direction: 'desc' });

  // Mock data for ARGO floats
  const [results, setResults] = useState([]);
  const [filters, setFilters] = useState({
    region: '',
    minLat: '',
    maxLat: '',
    minLon: '',
    maxLon: '',
    minDepth: '',
    maxDepth: '',
    startDate: '2023-01-01',
    endDate: '2023-12-31',
    parameters: [],
    quality: [],
    floatIds: '',
    includeRealTime: true,
    excludeAdjusted: false,
    highResOnly: false
  });

  const [query, setQuery] = useState({
    conditions: []
  });

  // Mock ARGO float data
  const mockResults = [
    {
      id: 1,
      floatId: '1901393',
      cycle: 245,
      date: '2023-12-08T14:30:00Z',
      latitude: 45.123,
      longitude: -30.456,
      region: 'North Atlantic',
      maxDepth: 2000,
      profiles: 156,
      parameters: ['Temperature', 'Salinity', 'Pressure', 'Oxygen'],
      quality: 1,
      temperature: 15.2,
      salinity: 35.1,
      pressure: 1985.3,
      uncertainty: 0.02,
      processing: 'Delayed Mode',
      trendData: '2,8 8,12 14,6 20,10 26,14 32,8 38,16 44,12'
    },
    {
      id: 2,
      floatId: '6900772',
      cycle: 189,
      date: '2023-12-07T09:15:00Z',
      latitude: -23.789,
      longitude: 15.234,
      region: 'South Atlantic',
      maxDepth: 1500,
      profiles: 203,
      parameters: ['Temperature', 'Salinity', 'Pressure'],
      quality: 2,
      temperature: 18.7,
      salinity: 36.2,
      pressure: 1456.8,
      uncertainty: 0.05,
      processing: 'Real Time',
      trendData: '2,10 8,14 14,8 20,12 26,16 32,10 38,18 44,14'
    },
    {
      id: 3,
      floatId: '2902123',
      cycle: 78,
      date: '2023-12-06T16:45:00Z',
      latitude: 35.567,
      longitude: 140.123,
      region: 'North Pacific',
      maxDepth: 2500,
      profiles: 89,
      parameters: ['Temperature', 'Salinity', 'Pressure', 'pH', 'Oxygen'],
      quality: 1,
      temperature: 12.4,
      salinity: 34.8,
      pressure: 2487.1,
      uncertainty: 0.01,
      processing: 'Delayed Mode',
      trendData: '2,6 8,10 14,4 20,8 26,12 32,6 38,14 44,10'
    },
    {
      id: 4,
      floatId: '5904567',
      cycle: 312,
      date: '2023-12-05T11:20:00Z',
      latitude: -45.234,
      longitude: 78.901,
      region: 'Indian Ocean',
      maxDepth: 1800,
      profiles: 267,
      parameters: ['Temperature', 'Salinity', 'Pressure', 'Nitrate'],
      quality: 2,
      temperature: 8.9,
      salinity: 34.2,
      pressure: 1789.5,
      uncertainty: 0.03,
      processing: 'Delayed Mode',
      trendData: '2,12 8,16 14,10 20,14 26,18 32,12 38,20 44,16'
    },
    {
      id: 5,
      floatId: '3901234',
      cycle: 156,
      date: '2023-12-04T07:30:00Z',
      latitude: 60.123,
      longitude: -150.456,
      region: 'North Pacific',
      maxDepth: 1200,
      profiles: 134,
      parameters: ['Temperature', 'Salinity', 'Pressure'],
      quality: 3,
      temperature: 4.2,
      salinity: 32.9,
      pressure: 1187.3,
      uncertainty: 0.08,
      processing: 'Real Time',
      trendData: '2,4 8,6 14,2 20,4 26,8 32,4 38,10 44,6'
    }
  ];

  const savedSearches = [
    {
      id: 1,
      name: 'North Atlantic Temperature Profiles',
      description: 'High-quality temperature measurements from North Atlantic region, 2020-2023',
      type: 'temperature',
      createdAt: '2023-11-15T10:30:00Z',
      lastUsed: '2023-12-08T14:20:00Z',
      resultCount: 1247,
      hasAlert: true,
      queryPreview: 'Region: North Atlantic AND Temperature > 10°C AND Quality: Excellent'
    },
    {
      id: 2,
      name: 'Deep Ocean Salinity Study',
      description: 'Salinity measurements below 1500m depth across all oceans',
      type: 'salinity',
      createdAt: '2023-10-22T16:45:00Z',
      lastUsed: '2023-12-05T09:15:00Z',
      resultCount: 892,
      hasAlert: false,
      queryPreview: 'Depth > 1500m AND Parameters: Salinity AND Quality: Good,Excellent'
    },
    {
      id: 3,
      name: 'Pacific Oxygen Minimum Zones',
      description: 'Low oxygen regions in Pacific Ocean for climate research',
      type: 'general',
      createdAt: '2023-09-18T12:00:00Z',
      lastUsed: '2023-11-28T15:30:00Z',
      resultCount: 456,
      hasAlert: true,
      queryPreview: 'Region: Pacific AND Oxygen < 50 μmol/kg AND Depth: 200-800m'
    }
  ];

  useEffect(() => {
    // Simulate initial data load
    setResults(mockResults);
  }, []);

  const handleSearch = async () => {
    setIsLoading(true);
    // Simulate API call
    setTimeout(() => {
      setResults(mockResults);
      setIsLoading(false);
    }, 1500);
  };

  const handleFiltersChange = (newFilters) => {
    setFilters(newFilters);
  };

  const handleResetFilters = () => {
    setFilters({
      region: '',
      minLat: '',
      maxLat: '',
      minLon: '',
      maxLon: '',
      minDepth: '',
      maxDepth: '',
      startDate: '2023-01-01',
      endDate: '2023-12-31',
      parameters: [],
      quality: [],
      floatIds: '',
      includeRealTime: true,
      excludeAdjusted: false,
      highResOnly: false
    });
  };

  const handleSaveSearch = () => {
    console.log('Saving search with filters:', filters);
    // Implement save search functionality
  };

  const handleQueryChange = (newQuery) => {
    setQuery(newQuery);
  };

  const handleExecuteQuery = async () => {
    setIsLoading(true);
    // Simulate query execution
    setTimeout(() => {
      setResults(mockResults);
      setIsLoading(false);
    }, 2000);
  };

  const handleSort = (key) => {
    setSortConfig(prevConfig => ({
      key,
      direction: prevConfig?.key === key && prevConfig?.direction === 'asc' ? 'desc' : 'asc'
    }));
  };

  const handleLoadSearch = (search) => {
    console.log('Loading saved search:', search);
    // Implement load search functionality
  };

  const handleDeleteSearch = (searchId) => {
    console.log('Deleting search:', searchId);
    // Implement delete search functionality
  };

  const handleCreateAlert = (search) => {
    console.log('Creating alert for search:', search);
    // Implement create alert functionality
  };

  const handleExport = (exportConfig) => {
    console.log('Exporting data with config:', exportConfig);
    // Implement export functionality
  };

  return (
    <div className="min-h-screen bg-background">
      <Header />
      <Sidebar 
        isCollapsed={sidebarCollapsed} 
        onToggle={() => setSidebarCollapsed(!sidebarCollapsed)} 
      />
      
      <main className={`pt-16 transition-all duration-300 ${sidebarCollapsed ? 'lg:ml-16' : 'lg:ml-72'}`}>
        <div className="p-6">
          {/* Page Header */}
          <div className="mb-8">
            <div className="flex items-center justify-between">
              <div>
                <h1 className="text-3xl font-bold text-primary mb-2">Data Explorer</h1>
                <p className="text-text-secondary">
                  Advanced search and filtering interface for ARGO oceanographic datasets
                </p>
              </div>
              
              <div className="flex items-center space-x-3">
                <Button
                  variant="outline"
                  iconName="Globe"
                  onClick={() => navigate('/visualization-engine')}
                  className="hover:bg-accent/10 hover:border-accent/50 transition-all duration-200"
                >
                  3D Globe View
                </Button>
                <Button
                  variant="outline"
                  iconName="HelpCircle"
                  onClick={() => window.open('/help/data-explorer', '_blank')}
                >
                  Help
                </Button>
                <Button
                  variant="default"
                  iconName="Search"
                  onClick={handleSearch}
                  loading={isLoading}
                  className="bg-accent hover:bg-accent/90 text-accent-foreground"
                >
                  Search Data
                </Button>
              </div>
            </div>
          </div>

          {/* Search Interface Tabs */}
          <div className="mb-6">
            <div className="flex items-center space-x-1 bg-muted/30 p-1 rounded-lg w-fit">
              <button
                onClick={() => setActiveTab('filters')}
                className={`px-4 py-2 text-sm font-medium rounded-md transition-all duration-200 ${
                  activeTab === 'filters' ?'bg-card text-primary shadow-sm' :'text-text-secondary hover:text-primary'
                }`}
              >
                <Icon name="Filter" size={16} className="mr-2 inline" />
                Filters
              </button>
              <button
                onClick={() => setActiveTab('builder')}
                className={`px-4 py-2 text-sm font-medium rounded-md transition-all duration-200 ${
                  activeTab === 'builder' ?'bg-card text-primary shadow-sm' :'text-text-secondary hover:text-primary'
                }`}
              >
                <Icon name="Code" size={16} className="mr-2 inline" />
                Query Builder
              </button>
              <button
                onClick={() => setActiveTab('saved')}
                className={`px-4 py-2 text-sm font-medium rounded-md transition-all duration-200 ${
                  activeTab === 'saved' ?'bg-card text-primary shadow-sm' :'text-text-secondary hover:text-primary'
                }`}
              >
                <Icon name="Bookmark" size={16} className="mr-2 inline" />
                Saved Searches
              </button>
            </div>
          </div>

          {/* Search Interface Content */}
          <div className="grid grid-cols-1 xl:grid-cols-3 gap-6 mb-8">
            <div className="xl:col-span-2">
              {activeTab === 'filters' && (
                <SearchFilters
                  filters={filters}
                  onFiltersChange={handleFiltersChange}
                  onReset={handleResetFilters}
                  onSaveSearch={handleSaveSearch}
                />
              )}
              
              {activeTab === 'builder' && (
                <QueryBuilder
                  query={query}
                  onQueryChange={handleQueryChange}
                  onExecute={handleExecuteQuery}
                  isLoading={isLoading}
                />
              )}
              
              {activeTab === 'saved' && (
                <SavedSearches
                  savedSearches={savedSearches}
                  onLoadSearch={handleLoadSearch}
                  onDeleteSearch={handleDeleteSearch}
                  onCreateAlert={handleCreateAlert}
                />
              )}
            </div>

            {/* Quick Stats */}
            <div className="space-y-4">
              <div className="bg-card border border-border rounded-lg p-4">
                <h3 className="text-sm font-semibold text-primary mb-3 flex items-center">
                  <Icon name="BarChart3" size={16} className="mr-2 text-accent" />
                  Dataset Overview
                </h3>
                <div className="space-y-3">
                  <div className="flex justify-between items-center">
                    <span className="text-sm text-text-secondary">Total Floats</span>
                    <span className="text-sm font-mono font-medium">4,247</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-sm text-text-secondary">Active Profiles</span>
                    <span className="text-sm font-mono font-medium">892,156</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-sm text-text-secondary">Last Update</span>
                    <span className="text-sm font-mono font-medium">2 hours ago</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-sm text-text-secondary">Coverage</span>
                    <span className="text-sm font-mono font-medium">Global</span>
                  </div>
                </div>
                <div className="mt-4 pt-3 border-t border-border">
                  <Button
                    variant="outline"
                    size="sm"
                    iconName="Globe"
                    onClick={() => navigate('/visualization-engine')}
                    className="w-full hover:bg-accent/10 hover:border-accent/50 transition-all duration-200"
                  >
                    View in 3D Globe
                  </Button>
                </div>
              </div>

              <div className="bg-card border border-border rounded-lg p-4">
                <h3 className="text-sm font-semibold text-primary mb-3 flex items-center">
                  <Icon name="Activity" size={16} className="mr-2 text-accent" />
                  Recent Activity
                </h3>
                <div className="space-y-2 text-sm">
                  <div className="flex items-center space-x-2">
                    <div className="w-2 h-2 bg-success rounded-full"></div>
                    <span className="text-text-secondary">New data: 156 profiles</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <div className="w-2 h-2 bg-warning rounded-full"></div>
                    <span className="text-text-secondary">QC update: 23 floats</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <div className="w-2 h-2 bg-accent rounded-full"></div>
                    <span className="text-text-secondary">System maintenance</span>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Results Section */}
          <div className="space-y-6">
            {isLoading ? (
              <div className="bg-card border border-border rounded-lg p-12 text-center">
                <div className="animate-spin w-8 h-8 border-2 border-accent border-t-transparent rounded-full mx-auto mb-4"></div>
                <p className="text-lg font-medium text-primary mb-2">Searching Ocean Data</p>
                <p className="text-text-secondary">Processing your query across global ARGO datasets...</p>
              </div>
            ) : (
              <ResultsTable
                results={results}
                selectedItems={selectedItems}
                onSelectionChange={setSelectedItems}
                onSort={handleSort}
                sortConfig={sortConfig}
                onExport={() => setShowExportModal(true)}
              />
            )}
          </div>
        </div>
      </main>

      {/* Export Modal */}
      <ExportModal
        isOpen={showExportModal}
        onClose={() => setShowExportModal(false)}
        selectedItems={selectedItems}
        onExport={handleExport}
      />
    </div>
  );
};

export default DataExplorer;