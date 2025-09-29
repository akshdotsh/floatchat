import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';
import Input from '../../../components/ui/Input';
import Select from '../../../components/ui/Select';
import { Checkbox } from '../../../components/ui/Checkbox';

const SearchFilters = ({ filters, onFiltersChange, onReset, onSaveSearch }) => {
  const [isExpanded, setIsExpanded] = useState(true);

  const parameterOptions = [
    { value: 'temperature', label: 'Temperature (°C)' },
    { value: 'salinity', label: 'Salinity (PSU)' },
    { value: 'pressure', label: 'Pressure (dbar)' },
    { value: 'oxygen', label: 'Dissolved Oxygen (μmol/kg)' },
    { value: 'ph', label: 'pH' },
    { value: 'nitrate', label: 'Nitrate (μmol/kg)' }
  ];

  const qualityOptions = [
    { value: 'excellent', label: 'Excellent (QC=1)' },
    { value: 'good', label: 'Good (QC=2)' },
    { value: 'questionable', label: 'Questionable (QC=3)' },
    { value: 'bad', label: 'Bad (QC=4)' }
  ];

  const regionOptions = [
    { value: 'north_atlantic', label: 'North Atlantic' },
    { value: 'south_atlantic', label: 'South Atlantic' },
    { value: 'north_pacific', label: 'North Pacific' },
    { value: 'south_pacific', label: 'South Pacific' },
    { value: 'indian_ocean', label: 'Indian Ocean' },
    { value: 'arctic', label: 'Arctic Ocean' },
    { value: 'southern', label: 'Southern Ocean' }
  ];

  const handleFilterChange = (key, value) => {
    onFiltersChange({
      ...filters,
      [key]: value
    });
  };

  return (
    <div className="bg-card border border-border rounded-lg shadow-sm">
      <div className="flex items-center justify-between p-4 border-b border-border">
        <div className="flex items-center space-x-3">
          <Icon name="Filter" size={20} className="text-accent" />
          <h3 className="text-lg font-semibold text-primary">Search Filters</h3>
        </div>
        <div className="flex items-center space-x-2">
          <Button
            variant="ghost"
            size="sm"
            iconName="RotateCcw"
            onClick={onReset}
          >
            Reset
          </Button>
          <Button
            variant="ghost"
            size="sm"
            iconName={isExpanded ? "ChevronUp" : "ChevronDown"}
            onClick={() => setIsExpanded(!isExpanded)}
          />
        </div>
      </div>
      {isExpanded && (
        <div className="p-4 space-y-6">
          {/* Geographic Filters */}
          <div className="space-y-4">
            <h4 className="text-sm font-semibold text-primary flex items-center">
              <Icon name="Globe" size={16} className="mr-2 text-accent" />
              Geographic Location
            </h4>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <Select
                label="Ocean Region"
                options={regionOptions}
                value={filters?.region}
                onChange={(value) => handleFilterChange('region', value)}
                placeholder="Select region"
                searchable
              />
              <div className="space-y-2">
                <label className="text-sm font-medium text-primary">Custom Coordinates</label>
                <div className="grid grid-cols-2 gap-2">
                  <Input
                    type="number"
                    placeholder="Min Lat"
                    value={filters?.minLat}
                    onChange={(e) => handleFilterChange('minLat', e?.target?.value)}
                  />
                  <Input
                    type="number"
                    placeholder="Max Lat"
                    value={filters?.maxLat}
                    onChange={(e) => handleFilterChange('maxLat', e?.target?.value)}
                  />
                  <Input
                    type="number"
                    placeholder="Min Lon"
                    value={filters?.minLon}
                    onChange={(e) => handleFilterChange('minLon', e?.target?.value)}
                  />
                  <Input
                    type="number"
                    placeholder="Max Lon"
                    value={filters?.maxLon}
                    onChange={(e) => handleFilterChange('maxLon', e?.target?.value)}
                  />
                </div>
              </div>
            </div>
          </div>

          {/* Depth Range */}
          <div className="space-y-4">
            <h4 className="text-sm font-semibold text-primary flex items-center">
              <Icon name="Waves" size={16} className="mr-2 text-accent" />
              Depth Range (meters)
            </h4>
            <div className="grid grid-cols-2 gap-4">
              <Input
                type="number"
                label="Minimum Depth"
                placeholder="0"
                value={filters?.minDepth}
                onChange={(e) => handleFilterChange('minDepth', e?.target?.value)}
              />
              <Input
                type="number"
                label="Maximum Depth"
                placeholder="2000"
                value={filters?.maxDepth}
                onChange={(e) => handleFilterChange('maxDepth', e?.target?.value)}
              />
            </div>
          </div>

          {/* Date Range */}
          <div className="space-y-4">
            <h4 className="text-sm font-semibold text-primary flex items-center">
              <Icon name="Calendar" size={16} className="mr-2 text-accent" />
              Measurement Period
            </h4>
            <div className="grid grid-cols-2 gap-4">
              <Input
                type="date"
                label="Start Date"
                value={filters?.startDate}
                onChange={(e) => handleFilterChange('startDate', e?.target?.value)}
              />
              <Input
                type="date"
                label="End Date"
                value={filters?.endDate}
                onChange={(e) => handleFilterChange('endDate', e?.target?.value)}
              />
            </div>
          </div>

          {/* Parameters */}
          <div className="space-y-4">
            <h4 className="text-sm font-semibold text-primary flex items-center">
              <Icon name="Activity" size={16} className="mr-2 text-accent" />
              Measurement Parameters
            </h4>
            <Select
              label="Available Parameters"
              options={parameterOptions}
              value={filters?.parameters}
              onChange={(value) => handleFilterChange('parameters', value)}
              multiple
              searchable
              placeholder="Select parameters"
            />
          </div>

          {/* Data Quality */}
          <div className="space-y-4">
            <h4 className="text-sm font-semibold text-primary flex items-center">
              <Icon name="Shield" size={16} className="mr-2 text-accent" />
              Data Quality
            </h4>
            <Select
              label="Quality Control Flags"
              options={qualityOptions}
              value={filters?.quality}
              onChange={(value) => handleFilterChange('quality', value)}
              multiple
              placeholder="Select quality levels"
            />
          </div>

          {/* Float ID */}
          <div className="space-y-4">
            <h4 className="text-sm font-semibold text-primary flex items-center">
              <Icon name="Hash" size={16} className="mr-2 text-accent" />
              Float Identification
            </h4>
            <Input
              label="Float ID(s)"
              placeholder="e.g., 1901393, 6900772"
              description="Enter comma-separated float IDs"
              value={filters?.floatIds}
              onChange={(e) => handleFilterChange('floatIds', e?.target?.value)}
            />
          </div>

          {/* Advanced Options */}
          <div className="space-y-4">
            <h4 className="text-sm font-semibold text-primary flex items-center">
              <Icon name="Settings" size={16} className="mr-2 text-accent" />
              Advanced Options
            </h4>
            <div className="space-y-3">
              <Checkbox
                label="Include real-time data"
                description="Include data that hasn't been delayed-mode processed"
                checked={filters?.includeRealTime}
                onChange={(e) => handleFilterChange('includeRealTime', e?.target?.checked)}
              />
              <Checkbox
                label="Exclude adjusted parameters"
                description="Only show original measurements"
                checked={filters?.excludeAdjusted}
                onChange={(e) => handleFilterChange('excludeAdjusted', e?.target?.checked)}
              />
              <Checkbox
                label="High-resolution profiles only"
                description="Filter for profiles with &gt;50 measurement levels"
                checked={filters?.highResOnly}
                onChange={(e) => handleFilterChange('highResOnly', e?.target?.checked)}
              />
            </div>
          </div>

          {/* Save Search */}
          <div className="pt-4 border-t border-border">
            <Button
              variant="outline"
              fullWidth
              iconName="Bookmark"
              onClick={onSaveSearch}
            >
              Save Search Query
            </Button>
          </div>
        </div>
      )}
    </div>
  );
};

export default SearchFilters;