import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';
import Input from '../../../components/ui/Input';

const ExportPanel = ({ isOpen, onClose, currentView, activeLayers }) => {
  const [exportFormat, setExportFormat] = useState('png');
  const [resolution, setResolution] = useState('1920x1080');
  const [includeData, setIncludeData] = useState(false);
  const [animationDuration, setAnimationDuration] = useState(10);
  const [isExporting, setIsExporting] = useState(false);

  const exportFormats = [
    { id: 'png', name: 'PNG Image', icon: 'Image', description: 'High-quality static image' },
    { id: 'jpg', name: 'JPEG Image', icon: 'Image', description: 'Compressed static image' },
    { id: 'gif', name: 'Animated GIF', icon: 'Film', description: 'Animated sequence' },
    { id: 'mp4', name: 'MP4 Video', icon: 'Video', description: 'High-quality video' },
    { id: 'svg', name: 'SVG Vector', icon: 'Layers', description: 'Scalable vector graphics' }
  ];

  const resolutionOptions = [
    { value: '1280x720', label: 'HD (1280×720)' },
    { value: '1920x1080', label: 'Full HD (1920×1080)' },
    { value: '2560x1440', label: '2K (2560×1440)' },
    { value: '3840x2160', label: '4K (3840×2160)' },
    { value: 'custom', label: 'Custom Resolution' }
  ];

  const handleExport = async () => {
    setIsExporting(true);
    
    // Simulate export process
    await new Promise(resolve => setTimeout(resolve, 3000));
    
    // Mock download
    const link = document.createElement('a');
    link.href = 'data:text/plain;charset=utf-8,Mock export file';
    link.download = `ocean-visualization-${Date.now()}.${exportFormat}`;
    link?.click();
    
    setIsExporting(false);
    onClose();
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4">
      <div className="bg-card border border-border rounded-xl shadow-2xl w-full max-w-2xl max-h-[90vh] overflow-y-auto">
        {/* Header */}
        <div className="flex items-center justify-between p-6 border-b border-border">
          <div className="flex items-center space-x-3">
            <div className="w-10 h-10 bg-gradient-to-br from-accent to-research-blue rounded-lg flex items-center justify-center">
              <Icon name="Download" size={20} className="text-white" />
            </div>
            <div>
              <h2 className="text-lg font-semibold text-primary">Export Visualization</h2>
              <p className="text-sm text-text-secondary">Save your current view and data</p>
            </div>
          </div>
          <Button variant="ghost" size="icon" onClick={onClose}>
            <Icon name="X" size={20} />
          </Button>
        </div>

        <div className="p-6 space-y-6">
          {/* Export Format Selection */}
          <div>
            <h3 className="text-sm font-semibold text-primary mb-3">Export Format</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
              {exportFormats?.map((format) => (
                <button
                  key={format?.id}
                  onClick={() => setExportFormat(format?.id)}
                  className={`flex items-start space-x-3 p-4 rounded-lg border transition-all duration-200 ${
                    exportFormat === format?.id
                      ? 'border-accent bg-accent/5 text-accent' :'border-border hover:border-accent/50 text-text-secondary hover:text-primary'
                  }`}
                >
                  <Icon name={format?.icon} size={20} className="mt-0.5 flex-shrink-0" />
                  <div className="text-left">
                    <div className="font-medium">{format?.name}</div>
                    <div className="text-xs opacity-70">{format?.description}</div>
                  </div>
                </button>
              ))}
            </div>
          </div>

          {/* Resolution Settings */}
          <div>
            <h3 className="text-sm font-semibold text-primary mb-3">Resolution</h3>
            <div className="grid grid-cols-2 gap-3">
              {resolutionOptions?.map((option) => (
                <button
                  key={option?.value}
                  onClick={() => setResolution(option?.value)}
                  className={`p-3 rounded-lg border text-sm transition-all duration-200 ${
                    resolution === option?.value
                      ? 'border-accent bg-accent/5 text-accent' :'border-border hover:border-accent/50 text-text-secondary hover:text-primary'
                  }`}
                >
                  {option?.label}
                </button>
              ))}
            </div>
            
            {resolution === 'custom' && (
              <div className="mt-3 grid grid-cols-2 gap-3">
                <Input
                  label="Width"
                  type="number"
                  placeholder="1920"
                  className="text-sm"
                />
                <Input
                  label="Height"
                  type="number"
                  placeholder="1080"
                  className="text-sm"
                />
              </div>
            )}
          </div>

          {/* Animation Settings */}
          {(exportFormat === 'gif' || exportFormat === 'mp4') && (
            <div>
              <h3 className="text-sm font-semibold text-primary mb-3">Animation Settings</h3>
              <div className="space-y-4">
                <Input
                  label="Duration (seconds)"
                  type="number"
                  value={animationDuration}
                  onChange={(e) => setAnimationDuration(parseInt(e?.target?.value))}
                  min="1"
                  max="60"
                  className="text-sm"
                />
                
                <div className="grid grid-cols-2 gap-3">
                  <button className="p-3 rounded-lg border border-border hover:border-accent/50 text-sm text-text-secondary hover:text-primary transition-colors duration-200">
                    Rotate Globe
                  </button>
                  <button className="p-3 rounded-lg border border-border hover:border-accent/50 text-sm text-text-secondary hover:text-primary transition-colors duration-200">
                    Time Progression
                  </button>
                </div>
              </div>
            </div>
          )}

          {/* Data Export Options */}
          <div>
            <h3 className="text-sm font-semibold text-primary mb-3">Data Options</h3>
            <div className="space-y-3">
              <label className="flex items-center space-x-3 p-3 rounded-lg border border-border hover:bg-muted/30 cursor-pointer transition-colors duration-200">
                <input
                  type="checkbox"
                  checked={includeData}
                  onChange={(e) => setIncludeData(e?.target?.checked)}
                  className="w-4 h-4 text-accent bg-background border-border rounded focus:ring-accent focus:ring-2"
                />
                <div>
                  <div className="text-sm font-medium text-primary">Include Raw Data</div>
                  <div className="text-xs text-text-secondary">Export CSV file with visualization data</div>
                </div>
              </label>
              
              <div className="bg-muted/30 rounded-lg p-4">
                <h4 className="text-sm font-medium text-primary mb-2">Current View Summary</h4>
                <div className="space-y-1 text-xs text-text-secondary">
                  <div>• Active Layers: {activeLayers?.length}</div>
                  <div>• Data Points: 2.3M</div>
                  <div>• Time Range: Aug 2024</div>
                  <div>• Geographic Bounds: Global</div>
                </div>
              </div>
            </div>
          </div>

          {/* Export Actions */}
          <div className="flex items-center justify-between pt-4 border-t border-border">
            <div className="text-sm text-text-secondary">
              Estimated file size: ~{exportFormat === 'mp4' ? '15-25' : exportFormat === 'gif' ? '5-10' : '2-5'} MB
            </div>
            
            <div className="flex items-center space-x-3">
              <Button variant="outline" onClick={onClose} disabled={isExporting}>
                Cancel
              </Button>
              <Button
                variant="default"
                onClick={handleExport}
                loading={isExporting}
                className="bg-accent hover:bg-accent/90 text-accent-foreground"
                iconName="Download"
                iconPosition="left"
              >
                {isExporting ? 'Exporting...' : 'Export'}
              </Button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ExportPanel;