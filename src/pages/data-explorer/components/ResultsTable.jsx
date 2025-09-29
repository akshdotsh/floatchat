import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';
import { Checkbox } from '../../../components/ui/Checkbox';
import Select from '../../../components/ui/Select';

const ResultsTable = ({ results, selectedItems, onSelectionChange, onSort, sortConfig, onExport }) => {
  const navigate = useNavigate();
  const [currentPage, setCurrentPage] = useState(1);
  const [itemsPerPage, setItemsPerPage] = useState(25);
  const [expandedRows, setExpandedRows] = useState(new Set());

  const itemsPerPageOptions = [
    { value: 10, label: '10 per page' },
    { value: 25, label: '25 per page' },
    { value: 50, label: '50 per page' },
    { value: 100, label: '100 per page' }
  ];

  const totalPages = Math.ceil(results?.length / itemsPerPage);
  const startIndex = (currentPage - 1) * itemsPerPage;
  const endIndex = startIndex + itemsPerPage;
  const currentResults = results?.slice(startIndex, endIndex);

  const handleSelectAll = (checked) => {
    if (checked) {
      const allIds = currentResults?.map(item => item?.id);
      onSelectionChange([...new Set([...selectedItems, ...allIds])]);
    } else {
      const currentIds = new Set(currentResults.map(item => item.id));
      onSelectionChange(selectedItems?.filter(id => !currentIds?.has(id)));
    }
  };

  const handleSelectItem = (id, checked) => {
    if (checked) {
      onSelectionChange([...selectedItems, id]);
    } else {
      onSelectionChange(selectedItems?.filter(item => item !== id));
    }
  };

  const toggleRowExpansion = (id) => {
    const newExpanded = new Set(expandedRows);
    if (newExpanded?.has(id)) {
      newExpanded?.delete(id);
    } else {
      newExpanded?.add(id);
    }
    setExpandedRows(newExpanded);
  };

  const getSortIcon = (column) => {
    if (sortConfig?.key !== column) return 'ArrowUpDown';
    return sortConfig?.direction === 'asc' ? 'ArrowUp' : 'ArrowDown';
  };

  const getQualityBadge = (quality) => {
    const qualityConfig = {
      1: { label: 'Excellent', color: 'bg-success/10 text-success border-success/20' },
      2: { label: 'Good', color: 'bg-blue-500/10 text-blue-600 border-blue-500/20' },
      3: { label: 'Questionable', color: 'bg-warning/10 text-warning border-warning/20' },
      4: { label: 'Bad', color: 'bg-error/10 text-error border-error/20' }
    };

    const config = qualityConfig?.[quality] || qualityConfig?.[2];
    return (
      <span className={`px-2 py-1 text-xs font-medium rounded-full border ${config?.color}`}>
        {config?.label}
      </span>
    );
  };

  const formatValue = (value, unit) => {
    if (typeof value === 'number') {
      return `${value?.toFixed(2)} ${unit}`;
    }
    return value;
  };

  const isAllSelected = currentResults?.length > 0 && currentResults?.every(item => selectedItems?.includes(item?.id));
  const isIndeterminate = currentResults?.some(item => selectedItems?.includes(item?.id)) && !isAllSelected;

  return (
    <div className="bg-card border border-border rounded-lg shadow-sm">
      {/* Table Header */}
      <div className="flex items-center justify-between p-4 border-b border-border">
        <div className="flex items-center space-x-4">
          <h3 className="text-lg font-semibold text-primary">
            Search Results ({results?.length?.toLocaleString()} records)
          </h3>
          {selectedItems?.length > 0 && (
            <span className="px-3 py-1 bg-accent/10 text-accent text-sm font-medium rounded-full">
              {selectedItems?.length} selected
            </span>
          )}
        </div>
        
        <div className="flex items-center space-x-2">
          <Button
            variant="outline"
            size="sm"
            iconName="Globe"
            onClick={() => navigate('/visualization-engine')}
            className="hover:bg-accent/10 hover:border-accent/50 transition-all duration-200"
          >
            3D View
          </Button>
          <Select
            options={itemsPerPageOptions}
            value={itemsPerPage}
            onChange={setItemsPerPage}
            className="w-32"
          />
          <Button
            variant="outline"
            size="sm"
            iconName="Download"
            onClick={onExport}
            disabled={selectedItems?.length === 0}
          >
            Export Selected
          </Button>
        </div>
      </div>
      {/* Table */}
      <div className="overflow-x-auto">
        <table className="w-full">
          <thead className="bg-muted/30 border-b border-border">
            <tr>
              <th className="w-12 p-3">
                <Checkbox
                  checked={isAllSelected}
                  indeterminate={isIndeterminate}
                  onChange={(e) => handleSelectAll(e?.target?.checked)}
                />
              </th>
              <th className="w-12 p-3"></th>
              <th className="text-left p-3">
                <button
                  onClick={() => onSort('floatId')}
                  className="flex items-center space-x-2 text-sm font-semibold text-primary hover:text-accent transition-colors"
                >
                  <span>Float ID</span>
                  <Icon name={getSortIcon('floatId')} size={14} />
                </button>
              </th>
              <th className="text-left p-3">
                <button
                  onClick={() => onSort('date')}
                  className="flex items-center space-x-2 text-sm font-semibold text-primary hover:text-accent transition-colors"
                >
                  <span>Date</span>
                  <Icon name={getSortIcon('date')} size={14} />
                </button>
              </th>
              <th className="text-left p-3">
                <button
                  onClick={() => onSort('location')}
                  className="flex items-center space-x-2 text-sm font-semibold text-primary hover:text-accent transition-colors"
                >
                  <span>Location</span>
                  <Icon name={getSortIcon('location')} size={14} />
                </button>
              </th>
              <th className="text-left p-3">
                <button
                  onClick={() => onSort('depth')}
                  className="flex items-center space-x-2 text-sm font-semibold text-primary hover:text-accent transition-colors"
                >
                  <span>Max Depth</span>
                  <Icon name={getSortIcon('depth')} size={14} />
                </button>
              </th>
              <th className="text-left p-3">Parameters</th>
              <th className="text-left p-3">Quality</th>
              <th className="text-left p-3">Trend</th>
            </tr>
          </thead>
          <tbody>
            {currentResults?.map((item) => (
              <React.Fragment key={item?.id}>
                <tr className="border-b border-border hover:bg-muted/20 transition-colors">
                  <td className="p-3">
                    <Checkbox
                      checked={selectedItems?.includes(item?.id)}
                      onChange={(e) => handleSelectItem(item?.id, e?.target?.checked)}
                    />
                  </td>
                  <td className="p-3">
                    <button
                      onClick={() => toggleRowExpansion(item?.id)}
                      className="p-1 rounded hover:bg-muted/50 transition-colors"
                    >
                      <Icon
                        name={expandedRows?.has(item?.id) ? "ChevronDown" : "ChevronRight"}
                        size={16}
                        className="text-text-secondary"
                      />
                    </button>
                  </td>
                  <td className="p-3">
                    <div className="font-mono text-sm font-medium text-primary">
                      {item?.floatId}
                    </div>
                    <div className="text-xs text-text-secondary">
                      Cycle {item?.cycle}
                    </div>
                  </td>
                  <td className="p-3">
                    <div className="text-sm text-primary">
                      {new Date(item.date)?.toLocaleDateString()}
                    </div>
                    <div className="text-xs text-text-secondary">
                      {new Date(item.date)?.toLocaleTimeString()}
                    </div>
                  </td>
                  <td className="p-3">
                    <div className="text-sm font-mono text-primary">
                      {item?.latitude?.toFixed(3)}°, {item?.longitude?.toFixed(3)}°
                    </div>
                    <div className="text-xs text-text-secondary">
                      {item?.region}
                    </div>
                  </td>
                  <td className="p-3">
                    <div className="text-sm font-mono text-primary">
                      {formatValue(item?.maxDepth, 'm')}
                    </div>
                    <div className="text-xs text-text-secondary">
                      {item?.profiles} profiles
                    </div>
                  </td>
                  <td className="p-3">
                    <div className="flex flex-wrap gap-1">
                      {item?.parameters?.slice(0, 3)?.map((param) => (
                        <span
                          key={param}
                          className="px-2 py-1 bg-accent/10 text-accent text-xs rounded-full"
                        >
                          {param}
                        </span>
                      ))}
                      {item?.parameters?.length > 3 && (
                        <span className="px-2 py-1 bg-muted text-text-secondary text-xs rounded-full">
                          +{item?.parameters?.length - 3}
                        </span>
                      )}
                    </div>
                  </td>
                  <td className="p-3">
                    {getQualityBadge(item?.quality)}
                  </td>
                  <td className="p-3">
                    <div className="w-16 h-8 bg-muted/50 rounded flex items-center justify-center">
                      <svg width="48" height="24" className="text-accent">
                        <polyline
                          points={item?.trendData}
                          fill="none"
                          stroke="currentColor"
                          strokeWidth="1.5"
                        />
                      </svg>
                    </div>
                  </td>
                </tr>
                
                {/* Expanded Row Details */}
                {expandedRows?.has(item?.id) && (
                  <tr className="bg-muted/10">
                    <td colSpan="9" className="p-4">
                      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                        <div>
                          <h4 className="text-sm font-semibold text-primary mb-2">Measurements</h4>
                          <div className="space-y-1 text-sm">
                            <div className="flex justify-between">
                              <span className="text-text-secondary">Temperature:</span>
                              <span className="font-mono">{formatValue(item?.temperature, '°C')}</span>
                            </div>
                            <div className="flex justify-between">
                              <span className="text-text-secondary">Salinity:</span>
                              <span className="font-mono">{formatValue(item?.salinity, 'PSU')}</span>
                            </div>
                            <div className="flex justify-between">
                              <span className="text-text-secondary">Pressure:</span>
                              <span className="font-mono">{formatValue(item?.pressure, 'dbar')}</span>
                            </div>
                          </div>
                        </div>
                        
                        <div>
                          <h4 className="text-sm font-semibold text-primary mb-2">Data Quality</h4>
                          <div className="space-y-1 text-sm">
                            <div className="flex justify-between">
                              <span className="text-text-secondary">QC Flag:</span>
                              <span>{item?.quality}</span>
                            </div>
                            <div className="flex justify-between">
                              <span className="text-text-secondary">Uncertainty:</span>
                              <span>±{item?.uncertainty}%</span>
                            </div>
                            <div className="flex justify-between">
                              <span className="text-text-secondary">Processing:</span>
                              <span>{item?.processing}</span>
                            </div>
                          </div>
                        </div>
                        
                        <div>
                          <h4 className="text-sm font-semibold text-primary mb-2">Actions</h4>
                          <div className="space-y-2">
                            <Button 
                              variant="outline" 
                              size="sm" 
                              fullWidth 
                              iconName="Globe"
                              onClick={() => navigate('/visualization-engine')}
                              className="hover:bg-accent/10 hover:border-accent/50 transition-all duration-200"
                            >
                              3D Globe View
                            </Button>
                            <Button variant="outline" size="sm" fullWidth iconName="ExternalLink">
                              View Details
                            </Button>
                            <Button variant="outline" size="sm" fullWidth iconName="Download">
                              Download Data
                            </Button>
                          </div>
                        </div>
                      </div>
                    </td>
                  </tr>
                )}
              </React.Fragment>
            ))}
          </tbody>
        </table>
      </div>
      {/* Pagination */}
      {totalPages > 1 && (
        <div className="flex items-center justify-between p-4 border-t border-border">
          <div className="text-sm text-text-secondary">
            Showing {startIndex + 1}-{Math.min(endIndex, results?.length)} of {results?.length?.toLocaleString()} results
          </div>
          
          <div className="flex items-center space-x-2">
            <Button
              variant="outline"
              size="sm"
              iconName="ChevronLeft"
              onClick={() => setCurrentPage(Math.max(1, currentPage - 1))}
              disabled={currentPage === 1}
            />
            
            <div className="flex items-center space-x-1">
              {Array.from({ length: Math.min(5, totalPages) }, (_, i) => {
                const page = i + Math.max(1, currentPage - 2);
                if (page > totalPages) return null;
                
                return (
                  <button
                    key={page}
                    onClick={() => setCurrentPage(page)}
                    className={`px-3 py-1 text-sm rounded transition-colors ${
                      page === currentPage
                        ? 'bg-accent text-accent-foreground'
                        : 'text-text-secondary hover:text-primary hover:bg-muted/50'
                    }`}
                  >
                    {page}
                  </button>
                );
              })}
            </div>
            
            <Button
              variant="outline"
              size="sm"
              iconName="ChevronRight"
              onClick={() => setCurrentPage(Math.min(totalPages, currentPage + 1))}
              disabled={currentPage === totalPages}
            />
          </div>
        </div>
      )}
    </div>
  );
};

export default ResultsTable;