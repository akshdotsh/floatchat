import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';
import Input from '../../../components/ui/Input';
import Select from '../../../components/ui/Select';

const GalleryHeader = ({ 
  searchQuery, 
  onSearchChange, 
  selectedCategory, 
  onCategoryChange,
  selectedType,
  onTypeChange,
  viewMode,
  onViewModeChange 
}) => {
  const [isFilterOpen, setIsFilterOpen] = useState(false);

  const categoryOptions = [
    { value: 'all', label: 'All Categories' },
    { value: 'climate-change', label: 'Climate Change' },
    { value: 'ocean-currents', label: 'Ocean Currents' },
    { value: 'marine-ecosystems', label: 'Marine Ecosystems' },
    { value: 'temperature-analysis', label: 'Temperature Analysis' },
    { value: 'salinity-studies', label: 'Salinity Studies' }
  ];

  const typeOptions = [
    { value: 'all', label: 'All Types' },
    { value: '3d-models', label: '3D Models' },
    { value: 'time-series', label: 'Time Series' },
    { value: 'comparative-analysis', label: 'Comparative Analysis' },
    { value: 'heatmaps', label: 'Heat Maps' },
    { value: 'trajectory-maps', label: 'Trajectory Maps' }
  ];

  return (
    <div className="bg-card border-b border-border sticky top-16 z-30">
      <div className="max-w-7xl mx-auto px-6 py-6">
        {/* Main Header */}
        <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-6 mb-6">
          <div>
            <h1 className="text-3xl font-bold text-primary mb-2">Research Gallery</h1>
            <p className="text-text-secondary">
              Discover breakthrough insights and visualizations from the FloatChat community
            </p>
          </div>
          
          <div className="flex items-center space-x-3">
            <Button
              variant="outline"
              iconName="Upload"
              iconPosition="left"
              onClick={() => console.log('Share discovery')}
            >
              Share Discovery
            </Button>
            <Button
              variant="default"
              iconName="Plus"
              iconPosition="left"
              className="bg-accent hover:bg-accent/90 text-accent-foreground"
              onClick={() => console.log('Create visualization')}
            >
              Create Visualization
            </Button>
          </div>
        </div>

        {/* Search and Filters */}
        <div className="flex flex-col lg:flex-row gap-4">
          {/* Search Bar */}
          <div className="flex-1">
            <div className="relative">
              <Input
                type="search"
                placeholder="Search discoveries, researchers, or institutions..."
                value={searchQuery}
                onChange={(e) => onSearchChange(e?.target?.value)}
                className="pl-10"
              />
              <Icon 
                name="Search" 
                size={18} 
                className="absolute left-3 top-1/2 transform -translate-y-1/2 text-text-secondary"
              />
            </div>
          </div>

          {/* Filter Controls */}
          <div className="flex items-center space-x-3">
            <Select
              options={categoryOptions}
              value={selectedCategory}
              onChange={onCategoryChange}
              placeholder="Category"
              className="w-48"
            />
            
            <Select
              options={typeOptions}
              value={selectedType}
              onChange={onTypeChange}
              placeholder="Type"
              className="w-48"
            />

            <Button
              variant="outline"
              iconName="Filter"
              onClick={() => setIsFilterOpen(!isFilterOpen)}
              className={isFilterOpen ? 'bg-accent/10 text-accent border-accent/20' : ''}
            >
              Filters
            </Button>

            {/* View Mode Toggle */}
            <div className="flex items-center bg-muted rounded-lg p-1">
              <button
                onClick={() => onViewModeChange('grid')}
                className={`p-2 rounded-md transition-colors duration-200 ${
                  viewMode === 'grid' ?'bg-background text-primary shadow-sm' :'text-text-secondary hover:text-primary'
                }`}
              >
                <Icon name="Grid3X3" size={16} />
              </button>
              <button
                onClick={() => onViewModeChange('list')}
                className={`p-2 rounded-md transition-colors duration-200 ${
                  viewMode === 'list' ?'bg-background text-primary shadow-sm' :'text-text-secondary hover:text-primary'
                }`}
              >
                <Icon name="List" size={16} />
              </button>
            </div>
          </div>
        </div>

        {/* Advanced Filters Panel */}
        {isFilterOpen && (
          <div className="mt-6 p-4 bg-muted/30 rounded-lg border border-border">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
              <Select
                label="Geographic Region"
                options={[
                  { value: 'all', label: 'All Regions' },
                  { value: 'atlantic', label: 'Atlantic Ocean' },
                  { value: 'pacific', label: 'Pacific Ocean' },
                  { value: 'indian', label: 'Indian Ocean' },
                  { value: 'arctic', label: 'Arctic Ocean' },
                  { value: 'southern', label: 'Southern Ocean' }
                ]}
                value="all"
                onChange={() => {}}
              />
              
              <Select
                label="Depth Range"
                options={[
                  { value: 'all', label: 'All Depths' },
                  { value: 'surface', label: 'Surface (0-200m)' },
                  { value: 'intermediate', label: 'Intermediate (200-1000m)' },
                  { value: 'deep', label: 'Deep (1000-4000m)' },
                  { value: 'abyssal', label: 'Abyssal (4000m+)' }
                ]}
                value="all"
                onChange={() => {}}
              />
              
              <Select
                label="Time Period"
                options={[
                  { value: 'all', label: 'All Time' },
                  { value: 'recent', label: 'Last 30 Days' },
                  { value: 'quarter', label: 'Last 3 Months' },
                  { value: 'year', label: 'Last Year' },
                  { value: 'decade', label: 'Last Decade' }
                ]}
                value="all"
                onChange={() => {}}
              />
              
              <Select
                label="Institution Type"
                options={[
                  { value: 'all', label: 'All Institutions' },
                  { value: 'university', label: 'Universities' },
                  { value: 'research', label: 'Research Centers' },
                  { value: 'government', label: 'Government Agencies' },
                  { value: 'nonprofit', label: 'Non-Profit Orgs' }
                ]}
                value="all"
                onChange={() => {}}
              />
            </div>
            
            <div className="flex justify-end mt-4 space-x-3">
              <Button variant="outline" onClick={() => setIsFilterOpen(false)}>
                Clear Filters
              </Button>
              <Button variant="default" onClick={() => setIsFilterOpen(false)}>
                Apply Filters
              </Button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default GalleryHeader;