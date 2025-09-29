import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';
import Select from '../../../components/ui/Select';
import { Checkbox } from '../../../components/ui/Checkbox';
import Input from '../../../components/ui/Input';

const ExportModal = ({ isOpen, onClose, selectedItems, onExport }) => {
  const [exportConfig, setExportConfig] = useState({
    format: 'csv',
    compression: 'none',
    includeMetadata: true,
    includeQualityFlags: true,
    dateFormat: 'iso',
    coordinateFormat: 'decimal',
    customFilename: '',
    emailNotification: false,
    email: ''
  });

  const formatOptions = [
    { value: 'csv', label: 'CSV (Comma Separated Values)', description: 'Best for spreadsheet applications' },
    { value: 'netcdf', label: 'NetCDF', description: 'Standard format for scientific data' },
    { value: 'json', label: 'JSON', description: 'Web-friendly format' },
    { value: 'matlab', label: 'MATLAB (.mat)', description: 'For MATLAB analysis' },
    { value: 'excel', label: 'Excel (.xlsx)', description: 'Microsoft Excel format' }
  ];

  const compressionOptions = [
    { value: 'none', label: 'No compression' },
    { value: 'zip', label: 'ZIP archive' },
    { value: 'gzip', label: 'GZIP compression' }
  ];

  const dateFormatOptions = [
    { value: 'iso', label: 'ISO 8601 (2023-12-09T14:30:00Z)' },
    { value: 'matlab', label: 'MATLAB datenum' },
    { value: 'unix', label: 'Unix timestamp' },
    { value: 'excel', label: 'Excel date format' }
  ];

  const coordinateFormatOptions = [
    { value: 'decimal', label: 'Decimal degrees (45.123)' },
    { value: 'dms', label: 'Degrees, minutes, seconds (45°7\'23")' }
  ];

  const handleConfigChange = (key, value) => {
    setExportConfig(prev => ({
      ...prev,
      [key]: value
    }));
  };

  const handleExport = () => {
    onExport({
      ...exportConfig,
      selectedItems
    });
    onClose();
  };

  const getEstimatedSize = () => {
    const baseSize = selectedItems?.length * 2; // KB per item
    const multiplier = exportConfig?.format === 'netcdf' ? 1.5 : 
                      exportConfig?.format === 'json' ? 1.2 : 1;
    const size = baseSize * multiplier;
    
    if (size > 1024) {
      return `${(size / 1024)?.toFixed(1)} MB`;
    }
    return `${size?.toFixed(0)} KB`;
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4">
      <div className="bg-card border border-border rounded-lg shadow-xl max-w-2xl w-full max-h-[90vh] overflow-y-auto">
        {/* Header */}
        <div className="flex items-center justify-between p-6 border-b border-border">
          <div className="flex items-center space-x-3">
            <Icon name="Download" size={24} className="text-accent" />
            <div>
              <h2 className="text-xl font-semibold text-primary">Export Data</h2>
              <p className="text-sm text-text-secondary">
                {selectedItems?.length?.toLocaleString()} items selected
              </p>
            </div>
          </div>
          <Button
            variant="ghost"
            size="sm"
            iconName="X"
            onClick={onClose}
          />
        </div>

        {/* Content */}
        <div className="p-6 space-y-6">
          {/* Format Selection */}
          <div className="space-y-4">
            <h3 className="text-lg font-semibold text-primary">Export Format</h3>
            <Select
              label="File Format"
              options={formatOptions}
              value={exportConfig?.format}
              onChange={(value) => handleConfigChange('format', value)}
              description="Choose the format that best suits your analysis needs"
            />
          </div>

          {/* Data Options */}
          <div className="space-y-4">
            <h3 className="text-lg font-semibold text-primary">Data Options</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="space-y-3">
                <Checkbox
                  label="Include metadata"
                  description="Float information, deployment details"
                  checked={exportConfig?.includeMetadata}
                  onChange={(e) => handleConfigChange('includeMetadata', e?.target?.checked)}
                />
                <Checkbox
                  label="Include quality flags"
                  description="QC indicators for each measurement"
                  checked={exportConfig?.includeQualityFlags}
                  onChange={(e) => handleConfigChange('includeQualityFlags', e?.target?.checked)}
                />
              </div>
              <div className="space-y-3">
                <Select
                  label="Date Format"
                  options={dateFormatOptions}
                  value={exportConfig?.dateFormat}
                  onChange={(value) => handleConfigChange('dateFormat', value)}
                />
                <Select
                  label="Coordinate Format"
                  options={coordinateFormatOptions}
                  value={exportConfig?.coordinateFormat}
                  onChange={(value) => handleConfigChange('coordinateFormat', value)}
                />
              </div>
            </div>
          </div>

          {/* File Options */}
          <div className="space-y-4">
            <h3 className="text-lg font-semibold text-primary">File Options</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <Select
                label="Compression"
                options={compressionOptions}
                value={exportConfig?.compression}
                onChange={(value) => handleConfigChange('compression', value)}
              />
              <Input
                label="Custom Filename"
                placeholder="ocean_data_export"
                value={exportConfig?.customFilename}
                onChange={(e) => handleConfigChange('customFilename', e?.target?.value)}
                description="Leave empty for auto-generated name"
              />
            </div>
          </div>

          {/* Notification Options */}
          <div className="space-y-4">
            <h3 className="text-lg font-semibold text-primary">Notifications</h3>
            <div className="space-y-3">
              <Checkbox
                label="Email notification when ready"
                description="Get notified when your export is complete"
                checked={exportConfig?.emailNotification}
                onChange={(e) => handleConfigChange('emailNotification', e?.target?.checked)}
              />
              {exportConfig?.emailNotification && (
                <Input
                  type="email"
                  label="Email Address"
                  placeholder="your.email@example.com"
                  value={exportConfig?.email}
                  onChange={(e) => handleConfigChange('email', e?.target?.value)}
                  required
                />
              )}
            </div>
          </div>

          {/* Export Summary */}
          <div className="p-4 bg-muted/30 rounded-lg border border-border">
            <h4 className="text-sm font-semibold text-primary mb-3">Export Summary</h4>
            <div className="grid grid-cols-2 gap-4 text-sm">
              <div>
                <span className="text-text-secondary">Records:</span>
                <span className="ml-2 font-mono">{selectedItems?.length?.toLocaleString()}</span>
              </div>
              <div>
                <span className="text-text-secondary">Format:</span>
                <span className="ml-2 font-mono uppercase">{exportConfig?.format}</span>
              </div>
              <div>
                <span className="text-text-secondary">Estimated Size:</span>
                <span className="ml-2 font-mono">{getEstimatedSize()}</span>
              </div>
              <div>
                <span className="text-text-secondary">Compression:</span>
                <span className="ml-2 font-mono">{exportConfig?.compression}</span>
              </div>
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="flex items-center justify-between p-6 border-t border-border bg-muted/20">
          <div className="text-sm text-text-secondary">
            Export will be processed in the background
          </div>
          <div className="flex items-center space-x-3">
            <Button
              variant="outline"
              onClick={onClose}
            >
              Cancel
            </Button>
            <Button
              variant="default"
              iconName="Download"
              onClick={handleExport}
              className="bg-accent hover:bg-accent/90 text-accent-foreground"
            >
              Start Export
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ExportModal;