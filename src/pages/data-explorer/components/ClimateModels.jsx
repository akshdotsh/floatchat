import React, { useState } from 'react';
import Header from '../../../components/ui/Header';
import Sidebar from '../../../components/ui/Sidebar';
import Button from '../../../components/ui/Button';
import Icon from '../../../components/AppIcon';

const ClimateModels = () => {
  const [isSidebarCollapsed, setIsSidebarCollapsed] = useState(false);
  const [selectedModel, setSelectedModel] = useState('');
  const [selectedScenario, setSelectedScenario] = useState('');
  const [selectedVariable, setSelectedVariable] = useState('');
  const [timeHorizon, setTimeHorizon] = useState('2050');

  const models = [
    { 
      value: 'cmip6-cesm2', 
      label: 'CESM2', 
      description: 'Community Earth System Model v2',
      resolution: '1° x 1°',
      institution: 'NCAR'
    },
    { 
      value: 'cmip6-gfdl', 
      label: 'GFDL-CM4', 
      description: 'Geophysical Fluid Dynamics Laboratory Climate Model',
      resolution: '0.5° x 0.5°',
      institution: 'NOAA GFDL'
    },
    { 
      value: 'cmip6-mpi', 
      label: 'MPI-ESM1-2', 
      description: 'Max Planck Institute Earth System Model',
      resolution: '1.5° x 1.5°',
      institution: 'MPI-M'
    },
    { 
      value: 'cmip6-ipsl', 
      label: 'IPSL-CM6A', 
      description: 'Institut Pierre-Simon Laplace Climate Model',
      resolution: '2° x 2°',
      institution: 'IPSL'
    },
    { 
      value: 'cmip6-miroc', 
      label: 'MIROC6', 
      description: 'Model for Interdisciplinary Research on Climate',
      resolution: '1.4° x 1.4°',
      institution: 'JAMSTEC'
    }
  ];

  const scenarios = [
    { value: 'ssp126', label: 'SSP1-2.6', description: 'Low emissions scenario' },
    { value: 'ssp245', label: 'SSP2-4.5', description: 'Intermediate emissions scenario' },
    { value: 'ssp370', label: 'SSP3-7.0', description: 'High emissions scenario' },
    { value: 'ssp585', label: 'SSP5-8.5', description: 'Very high emissions scenario' }
  ];

  const variables = [
    { value: 'tas', label: 'Surface Air Temperature', unit: '°C' },
    { value: 'pr', label: 'Precipitation', unit: 'mm/day' },
    { value: 'tos', label: 'Sea Surface Temperature', unit: '°C' },
    { value: 'zos', label: 'Sea Surface Height', unit: 'm' },
    { value: 'siconc', label: 'Sea Ice Concentration', unit: '%' },
    { value: 'ph', label: 'Ocean pH', unit: 'pH units' }
  ];

  const sampleData = [
    {
      id: 'CESM2_SSP245_2050',
      model: 'CESM2',
      scenario: 'SSP2-4.5',
      variable: 'Sea Surface Temperature',
      value: 19.2,
      unit: '°C',
      change: '+1.8',
      region: 'Global Average',
      timeHorizon: '2050',
      confidence: 'high'
    },
    {
      id: 'GFDL_SSP585_2100',
      model: 'GFDL-CM4',
      scenario: 'SSP5-8.5',
      variable: 'Sea Level Rise',
      value: 0.65,
      unit: 'm',
      change: '+0.45',
      region: 'Global Average',
      timeHorizon: '2100',
      confidence: 'medium'
    },
    {
      id: 'MPI_SSP126_2050',
      model: 'MPI-ESM1-2',
      scenario: 'SSP1-2.6',
      variable: 'Ocean pH',
      value: 7.95,
      unit: 'pH units',
      change: '-0.15',
      region: 'Global Average',
      timeHorizon: '2050',
      confidence: 'high'
    }
  ];

  const handleSearch = () => {
    console.log('Searching climate models:', { selectedModel, selectedScenario, selectedVariable, timeHorizon });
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
                <div className="w-12 h-12 bg-gradient-to-br from-warning to-primary rounded-lg flex items-center justify-center">
                  <Icon name="TrendingUp" size={24} className="text-white" />
                </div>
                <div>
                  <h1 className="text-3xl font-bold text-foreground">Climate Models</h1>
                  <p className="text-muted-foreground">Future climate projections from global circulation models</p>
                </div>
              </div>
            </div>

            {/* Search Filters */}
            <div className="bg-card border border-border rounded-lg p-6 mb-6">
              <h2 className="text-xl font-semibold text-foreground mb-4">Model Selection</h2>
              
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-4">
                <div>
                  <label className="block text-sm font-medium text-foreground mb-2">Climate Model</label>
                  <select
                    value={selectedModel}
                    onChange={(e) => setSelectedModel(e.target.value)}
                    className="w-full px-3 py-2 border border-border rounded-md bg-input text-foreground focus:outline-none focus:ring-2 focus:ring-ring"
                  >
                    <option value="">Select model</option>
                    {models.map(model => (
                      <option key={model.value} value={model.value}>
                        {model.label}
                      </option>
                    ))}
                  </select>
                </div>
                
                <div>
                  <label className="block text-sm font-medium text-foreground mb-2">Scenario</label>
                  <select
                    value={selectedScenario}
                    onChange={(e) => setSelectedScenario(e.target.value)}
                    className="w-full px-3 py-2 border border-border rounded-md bg-input text-foreground focus:outline-none focus:ring-2 focus:ring-ring"
                  >
                    <option value="">Select scenario</option>
                    {scenarios.map(scenario => (
                      <option key={scenario.value} value={scenario.value}>
                        {scenario.label}
                      </option>
                    ))}
                  </select>
                </div>
                
                <div>
                  <label className="block text-sm font-medium text-foreground mb-2">Variable</label>
                  <select
                    value={selectedVariable}
                    onChange={(e) => setSelectedVariable(e.target.value)}
                    className="w-full px-3 py-2 border border-border rounded-md bg-input text-foreground focus:outline-none focus:ring-2 focus:ring-ring"
                  >
                    <option value="">Select variable</option>
                    {variables.map(variable => (
                      <option key={variable.value} value={variable.value}>
                        {variable.label}
                      </option>
                    ))}
                  </select>
                </div>
                
                <div>
                  <label className="block text-sm font-medium text-foreground mb-2">Time Horizon</label>
                  <select
                    value={timeHorizon}
                    onChange={(e) => setTimeHorizon(e.target.value)}
                    className="w-full px-3 py-2 border border-border rounded-md bg-input text-foreground focus:outline-none focus:ring-2 focus:ring-ring"
                  >
                    <option value="2030">2030</option>
                    <option value="2050">2050</option>
                    <option value="2070">2070</option>
                    <option value="2100">2100</option>
                  </select>
                </div>
              </div>
              
              <div className="flex space-x-3">
                <Button onClick={handleSearch} className="bg-accent hover:bg-accent/90 text-accent-foreground">
                  <Icon name="Search" size={16} className="mr-2" />
                  Run Climate Projection
                </Button>
                <Button variant="outline" onClick={() => {
                  setSelectedModel('');
                  setSelectedScenario('');
                  setSelectedVariable('');
                  setTimeHorizon('2050');
                }}>
                  Reset Selection
                </Button>
              </div>
            </div>

            {/* Model Results */}
            <div className="bg-card border border-border rounded-lg overflow-hidden">
              <div className="p-4 border-b border-border">
                <h2 className="text-xl font-semibold text-foreground">Climate Projections</h2>
                <p className="text-muted-foreground">Model outputs for {sampleData.length} climate scenarios</p>
              </div>
              
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead className="bg-muted/50">
                    <tr>
                      <th className="px-4 py-3 text-left text-sm font-medium text-foreground">Model</th>
                      <th className="px-4 py-3 text-left text-sm font-medium text-foreground">Scenario</th>
                      <th className="px-4 py-3 text-left text-sm font-medium text-foreground">Variable</th>
                      <th className="px-4 py-3 text-left text-sm font-medium text-foreground">Projected Value</th>
                      <th className="px-4 py-3 text-left text-sm font-medium text-foreground">Change from 2020</th>
                      <th className="px-4 py-3 text-left text-sm font-medium text-foreground">Region</th>
                      <th className="px-4 py-3 text-left text-sm font-medium text-foreground">Time Horizon</th>
                      <th className="px-4 py-3 text-left text-sm font-medium text-foreground">Confidence</th>
                      <th className="px-4 py-3 text-left text-sm font-medium text-foreground">Actions</th>
                    </tr>
                  </thead>
                  <tbody>
                    {sampleData.map((result) => (
                      <tr key={result.id} className="border-b border-border hover:bg-muted/30">
                        <td className="px-4 py-3 text-sm text-foreground font-semibold">{result.model}</td>
                        <td className="px-4 py-3 text-sm text-foreground">{result.scenario}</td>
                        <td className="px-4 py-3 text-sm text-foreground">{result.variable}</td>
                        <td className="px-4 py-3 text-sm text-foreground font-semibold">
                          {result.value} {result.unit}
                        </td>
                        <td className="px-4 py-3 text-sm text-foreground">
                          <span className={`font-semibold ${
                            result.change.startsWith('+') ? 'text-error' : 'text-success'
                          }`}>
                            {result.change} {result.unit}
                          </span>
                        </td>
                        <td className="px-4 py-3 text-sm text-foreground">{result.region}</td>
                        <td className="px-4 py-3 text-sm text-foreground">{result.timeHorizon}</td>
                        <td className="px-4 py-3">
                          <span className={`inline-flex items-center px-2 py-1 rounded-full text-xs font-medium ${
                            result.confidence === 'high' 
                              ? 'bg-success/10 text-success' 
                              : 'bg-warning/10 text-warning'
                          }`}>
                            {result.confidence}
                          </span>
                        </td>
                        <td className="px-4 py-3">
                          <div className="flex space-x-2">
                            <Button size="sm" variant="outline">
                              <Icon name="BarChart3" size={14} />
                            </Button>
                            <Button size="sm" variant="outline">
                              <Icon name="Download" size={14} />
                            </Button>
                            <Button size="sm" variant="outline">
                              <Icon name="Share" size={14} />
                            </Button>
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>

            {/* Model Information */}
            <div className="mt-6 bg-card border border-border rounded-lg p-6">
              <h2 className="text-xl font-semibold text-foreground mb-4">Available Climate Models</h2>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                {models.map(model => (
                  <div key={model.value} className="border border-border rounded-lg p-4">
                    <h3 className="font-semibold text-foreground mb-2">{model.label}</h3>
                    <p className="text-sm text-muted-foreground mb-2">{model.description}</p>
                    <div className="text-xs text-muted-foreground mb-3">
                      <p>Resolution: {model.resolution}</p>
                      <p>Institution: {model.institution}</p>
                    </div>
                    <div className="flex space-x-2">
                      <Button size="sm" variant="outline">
                        <Icon name="Info" size={14} className="mr-1" />
                        Details
                      </Button>
                      <Button size="sm" variant="outline">
                        <Icon name="BarChart3" size={14} className="mr-1" />
                        Results
                      </Button>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Statistics Cards */}
            <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mt-6">
              <div className="bg-card border border-border rounded-lg p-4">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm text-muted-foreground">Available Models</p>
                    <p className="text-2xl font-bold text-foreground">{models.length}</p>
                  </div>
                  <Icon name="Cpu" size={24} className="text-accent" />
                </div>
              </div>
              
              <div className="bg-card border border-border rounded-lg p-4">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm text-muted-foreground">Scenarios</p>
                    <p className="text-2xl font-bold text-foreground">{scenarios.length}</p>
                  </div>
                  <Icon name="TrendingUp" size={24} className="text-success" />
                </div>
              </div>
              
              <div className="bg-card border border-border rounded-lg p-4">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm text-muted-foreground">Variables</p>
                    <p className="text-2xl font-bold text-foreground">{variables.length}</p>
                  </div>
                  <Icon name="Layers" size={24} className="text-primary" />
                </div>
              </div>
              
              <div className="bg-card border border-border rounded-lg p-4">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm text-muted-foreground">Time Range</p>
                    <p className="text-2xl font-bold text-foreground">2020-2100</p>
                  </div>
                  <Icon name="Clock" size={24} className="text-warning" />
                </div>
              </div>
            </div>
          </div>
        </main>
      </div>
    </div>
  );
};

export default ClimateModels;
