import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';
import Input from '../../../components/ui/Input';

const SavedSearches = ({ savedSearches, onLoadSearch, onDeleteSearch, onCreateAlert }) => {
  const [searchTerm, setSearchTerm] = useState('');
  const [isExpanded, setIsExpanded] = useState(false);

  const filteredSearches = savedSearches?.filter(search =>
    search?.name?.toLowerCase()?.includes(searchTerm?.toLowerCase()) ||
    search?.description?.toLowerCase()?.includes(searchTerm?.toLowerCase())
  );

  const formatDate = (date) => {
    return new Date(date)?.toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric'
    });
  };

  const getSearchIcon = (type) => {
    const icons = {
      'temperature': 'Thermometer',
      'salinity': 'Droplets',
      'depth': 'Waves',
      'location': 'MapPin',
      'quality': 'Shield',
      'general': 'Search'
    };
    return icons?.[type] || 'Search';
  };

  return (
    <div className="bg-card border border-border rounded-lg shadow-sm">
      <div className="flex items-center justify-between p-4 border-b border-border">
        <div className="flex items-center space-x-3">
          <Icon name="Bookmark" size={20} className="text-accent" />
          <h3 className="text-lg font-semibold text-primary">Saved Searches</h3>
          <span className="px-2 py-1 bg-muted text-text-secondary text-xs rounded-full">
            {savedSearches?.length}
          </span>
        </div>
        <Button
          variant="ghost"
          size="sm"
          iconName={isExpanded ? "ChevronUp" : "ChevronDown"}
          onClick={() => setIsExpanded(!isExpanded)}
        />
      </div>
      {isExpanded && (
        <div className="p-4">
          {/* Search Bar */}
          <div className="mb-4">
            <Input
              type="search"
              placeholder="Search saved queries..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e?.target?.value)}
              className="w-full"
            />
          </div>

          {/* Saved Searches List */}
          {filteredSearches?.length === 0 ? (
            <div className="text-center py-8 text-text-secondary">
              <Icon name="Search" size={48} className="mx-auto mb-4 opacity-50" />
              <p className="text-lg font-medium mb-2">
                {searchTerm ? 'No matching searches found' : 'No saved searches yet'}
              </p>
              <p className="text-sm">
                {searchTerm ? 'Try adjusting your search terms' : 'Save your first search to get started'}
              </p>
            </div>
          ) : (
            <div className="space-y-3">
              {filteredSearches?.map((search) => (
                <div
                  key={search?.id}
                  className="p-4 border border-border rounded-lg hover:border-accent/50 transition-colors group"
                >
                  <div className="flex items-start justify-between">
                    <div className="flex-1">
                      <div className="flex items-center space-x-3 mb-2">
                        <Icon
                          name={getSearchIcon(search?.type)}
                          size={18}
                          className="text-accent"
                        />
                        <h4 className="text-sm font-semibold text-primary">
                          {search?.name}
                        </h4>
                        {search?.hasAlert && (
                          <span className="px-2 py-1 bg-warning/10 text-warning text-xs rounded-full flex items-center">
                            <Icon name="Bell" size={12} className="mr-1" />
                            Alert Active
                          </span>
                        )}
                      </div>
                      
                      <p className="text-sm text-text-secondary mb-3">
                        {search?.description}
                      </p>
                      
                      <div className="flex items-center space-x-4 text-xs text-text-secondary">
                        <span className="flex items-center">
                          <Icon name="Calendar" size={12} className="mr-1" />
                          Created {formatDate(search?.createdAt)}
                        </span>
                        <span className="flex items-center">
                          <Icon name="Clock" size={12} className="mr-1" />
                          Last used {formatDate(search?.lastUsed)}
                        </span>
                        <span className="flex items-center">
                          <Icon name="BarChart3" size={12} className="mr-1" />
                          {search?.resultCount?.toLocaleString()} results
                        </span>
                      </div>
                      
                      {/* Query Preview */}
                      <div className="mt-3 p-2 bg-muted/30 rounded text-xs font-mono text-text-secondary">
                        {search?.queryPreview}
                      </div>
                    </div>
                    
                    <div className="flex items-center space-x-2 ml-4 opacity-0 group-hover:opacity-100 transition-opacity">
                      <Button
                        variant="ghost"
                        size="sm"
                        iconName="Play"
                        onClick={() => onLoadSearch(search)}
                      >
                        Load
                      </Button>
                      
                      {!search?.hasAlert && (
                        <Button
                          variant="ghost"
                          size="sm"
                          iconName="Bell"
                          onClick={() => onCreateAlert(search)}
                        >
                          Alert
                        </Button>
                      )}
                      
                      <Button
                        variant="ghost"
                        size="sm"
                        iconName="Trash2"
                        onClick={() => onDeleteSearch(search?.id)}
                        className="text-error hover:text-error"
                      />
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      )}
    </div>
  );
};

export default SavedSearches;