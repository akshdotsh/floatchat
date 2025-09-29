import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';
import Image from '../../../components/AppImage';
import Button from '../../../components/ui/Button';

const GalleryGrid = ({ viewMode, activeTab, searchQuery }) => {
  const [likedItems, setLikedItems] = useState(new Set());

  const galleryItems = [
    {
      id: 1,
      title: "Pacific Ocean Temperature Gradient Analysis",
      researcher: "Dr. James Wilson",
      institution: "Scripps Institution of Oceanography",
      date: "2025-09-11",
      category: "Temperature Analysis",
      type: "3D Models",
      thumbnail: "https://images.unsplash.com/photo-1559827260-dc66d52bef19?w=600&h=400&fit=crop",
      description: "Comprehensive 3D visualization of Pacific Ocean temperature gradients revealing seasonal patterns and climate change indicators across multiple depth layers.",
      query: "Show me temperature gradients in the Pacific Ocean from 2020 to 2025 at depths between 0-2000 meters",
      metrics: {
        views: 8420,
        likes: 567,
        citations: 12,
        shares: 89,
        reproductions: 23
      },
      tags: ["Pacific Ocean", "Temperature", "3D Visualization", "Climate Change"],
      region: "Pacific",
      depth: "0-2000m",
      timespan: "5 years",
      difficulty: "Advanced",
      isNew: true
    },
    {
      id: 2,
      title: "Arctic Sea Ice Thickness Trends",
      researcher: "Prof. Anna Kowalski",
      institution: "Alfred Wegener Institute",
      date: "2025-09-09",
      category: "Climate Change",
      type: "Time Series",
      thumbnail: "https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=600&h=400&fit=crop",
      description: "Time-series analysis showing dramatic changes in Arctic sea ice thickness over the past decade using satellite and ARGO float data integration.",
      query: "Compare Arctic sea ice thickness data from 2015 to 2025 and show seasonal variations",
      metrics: {
        views: 12300,
        likes: 892,
        citations: 28,
        shares: 156,
        reproductions: 45
      },
      tags: ["Arctic", "Sea Ice", "Climate Change", "Time Series"],
      region: "Arctic",
      depth: "Surface",
      timespan: "10 years",
      difficulty: "Intermediate",
      isNew: false
    },
    {
      id: 3,
      title: "Mediterranean Salinity Anomalies",
      researcher: "Dr. Maria Rossi",
      institution: "CNR Institute of Marine Sciences",
      date: "2025-09-07",
      category: "Salinity Studies",
      type: "Heatmaps",
      thumbnail: "https://images.unsplash.com/photo-1583212292454-1fe6229603b7?w=600&h=400&fit=crop",
      description: "Interactive heatmap visualization revealing unusual salinity patterns in the Mediterranean Sea and their correlation with climate oscillations.",
      query: "Generate heatmap of Mediterranean Sea salinity anomalies for the past 3 years",
      metrics: {
        views: 6780,
        likes: 423,
        citations: 15,
        shares: 67,
        reproductions: 18
      },
      tags: ["Mediterranean", "Salinity", "Anomalies", "Heatmap"],
      region: "Mediterranean",
      depth: "0-1000m",
      timespan: "3 years",
      difficulty: "Beginner",
      isNew: false
    },
    {
      id: 4,
      title: "Deep Ocean Current Velocity Mapping",
      researcher: "Dr. Robert Chen",
      institution: "NOAA Pacific Marine Environmental Laboratory",
      date: "2025-09-06",
      category: "Ocean Currents",
      type: "Trajectory Maps",
      thumbnail: "https://images.unsplash.com/photo-1544551763-46a013bb70d5?w=600&h=400&fit=crop",
      description: "Advanced trajectory mapping of deep ocean currents showing velocity patterns and their impact on global thermohaline circulation.",
      query: "Map deep ocean current velocities below 1000m depth globally and show circulation patterns",
      metrics: {
        views: 9560,
        likes: 634,
        citations: 22,
        shares: 98,
        reproductions: 31
      },
      tags: ["Deep Ocean", "Currents", "Velocity", "Global Circulation"],
      region: "Global",
      depth: "1000m+",
      timespan: "2 years",
      difficulty: "Advanced",
      isNew: true
    },
    {
      id: 5,
      title: "Coral Bleaching Event Tracking",
      researcher: "Dr. Lisa Patel",
      institution: "Australian Institute of Marine Science",
      date: "2025-09-04",
      category: "Marine Ecosystems",
      type: "Comparative Analysis",
      thumbnail: "https://images.unsplash.com/photo-1583212292454-1fe6229603b7?w=600&h=400&fit=crop",
      description: "Comparative analysis of coral bleaching events across major reef systems, correlating temperature spikes with ecosystem health indicators.",
      query: "Compare temperature data during coral bleaching events in Great Barrier Reef, Caribbean, and Red Sea",
      metrics: {
        views: 11200,
        likes: 756,
        citations: 19,
        shares: 134,
        reproductions: 27
      },
      tags: ["Coral Bleaching", "Marine Ecosystems", "Temperature", "Conservation"],
      region: "Multiple",
      depth: "0-50m",
      timespan: "5 years",
      difficulty: "Intermediate",
      isNew: false
    },
    {
      id: 6,
      title: "Antarctic Circumpolar Current Analysis",
      researcher: "Prof. David Thompson",
      institution: "British Antarctic Survey",
      date: "2025-09-02",
      category: "Ocean Currents",
      type: "3D Models",
      thumbnail: "https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=600&h=400&fit=crop",
      description: "3D visualization of the Antarctic Circumpolar Current showing its role in global ocean circulation and heat transport mechanisms.",
      query: "Create 3D model of Antarctic Circumpolar Current showing velocity and temperature distribution",
      metrics: {
        views: 7890,
        likes: 512,
        citations: 16,
        shares: 73,
        reproductions: 22
      },
      tags: ["Antarctic", "Circumpolar Current", "3D Model", "Global Circulation"],
      region: "Antarctic",
      depth: "0-4000m",
      timespan: "1 year",
      difficulty: "Advanced",
      isNew: false
    }
  ];

  const handleLike = (itemId) => {
    setLikedItems(prev => {
      const newLiked = new Set(prev);
      if (newLiked?.has(itemId)) {
        newLiked?.delete(itemId);
      } else {
        newLiked?.add(itemId);
      }
      return newLiked;
    });
  };

  const handleViewItem = (itemId) => {
    console.log(`Viewing item ${itemId}`);
  };

  const handleReproduce = (itemId) => {
    console.log(`Reproducing analysis ${itemId}`);
  };

  const handleShare = (itemId) => {
    console.log(`Sharing item ${itemId}`);
  };

  const getDifficultyColor = (difficulty) => {
    switch (difficulty) {
      case 'Beginner': return 'bg-success/10 text-success';
      case 'Intermediate': return 'bg-warning/10 text-warning';
      case 'Advanced': return 'bg-error/10 text-error';
      default: return 'bg-muted text-text-secondary';
    }
  };

  const filteredItems = galleryItems?.filter(item => {
    if (searchQuery && !item?.title?.toLowerCase()?.includes(searchQuery?.toLowerCase()) &&
        !item?.researcher?.toLowerCase()?.includes(searchQuery?.toLowerCase()) &&
        !item?.institution?.toLowerCase()?.includes(searchQuery?.toLowerCase())) {
      return false;
    }
    return true;
  });

  if (viewMode === 'list') {
    return (
      <div className="space-y-6">
        {filteredItems?.map((item) => (
          <div
            key={item?.id}
            className="bg-card border border-border rounded-xl p-6 hover:shadow-lg transition-all duration-300 group"
          >
            <div className="flex flex-col lg:flex-row gap-6">
              {/* Thumbnail */}
              <div className="lg:w-80 h-48 lg:h-32 rounded-lg overflow-hidden flex-shrink-0">
                <Image
                  src={item?.thumbnail}
                  alt={item?.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                />
              </div>

              {/* Content */}
              <div className="flex-1">
                <div className="flex flex-col lg:flex-row lg:items-start lg:justify-between gap-4">
                  <div className="flex-1">
                    {/* Header */}
                    <div className="flex items-start justify-between mb-3">
                      <div className="flex items-center space-x-3">
                        <h3 className="text-lg font-semibold text-primary group-hover:text-accent transition-colors duration-200">
                          {item?.title}
                        </h3>
                        {item?.isNew && (
                          <span className="px-2 py-1 bg-accent/10 text-accent text-xs font-medium rounded-full">
                            New
                          </span>
                        )}
                      </div>
                      <span className="text-sm text-text-secondary whitespace-nowrap">
                        {new Date(item.date)?.toLocaleDateString('en-US', { 
                          month: 'short', 
                          day: 'numeric'
                        })}
                      </span>
                    </div>

                    {/* Description */}
                    <p className="text-text-secondary text-sm mb-4 line-clamp-2">
                      {item?.description}
                    </p>

                    {/* Researcher Info */}
                    <div className="flex items-center space-x-3 mb-4">
                      <div className="w-8 h-8 bg-gradient-to-br from-accent to-research-blue rounded-full flex items-center justify-center">
                        <Icon name="User" size={14} className="text-white" />
                      </div>
                      <div>
                        <p className="text-sm font-medium text-primary">{item?.researcher}</p>
                        <p className="text-xs text-text-secondary">{item?.institution}</p>
                      </div>
                    </div>

                    {/* Tags and Metadata */}
                    <div className="flex flex-wrap items-center gap-2 mb-4">
                      <span className="px-2 py-1 bg-accent/10 text-accent text-xs font-medium rounded-full">
                        {item?.type}
                      </span>
                      <span className={`px-2 py-1 text-xs font-medium rounded-full ${getDifficultyColor(item?.difficulty)}`}>
                        {item?.difficulty}
                      </span>
                      <span className="px-2 py-1 bg-muted text-text-secondary text-xs rounded-full">
                        {item?.region}
                      </span>
                      <span className="px-2 py-1 bg-muted text-text-secondary text-xs rounded-full">
                        {item?.timespan}
                      </span>
                    </div>
                  </div>

                  {/* Actions */}
                  <div className="flex lg:flex-col items-center lg:items-end space-x-4 lg:space-x-0 lg:space-y-3">
                    {/* Metrics */}
                    <div className="flex lg:flex-col items-center lg:items-end space-x-4 lg:space-x-0 lg:space-y-2 text-xs text-text-secondary">
                      <span className="flex items-center space-x-1">
                        <Icon name="Eye" size={12} />
                        <span>{item?.metrics?.views?.toLocaleString()}</span>
                      </span>
                      <span className="flex items-center space-x-1">
                        <Icon name="Heart" size={12} />
                        <span>{item?.metrics?.likes}</span>
                      </span>
                      <span className="flex items-center space-x-1">
                        <Icon name="BookOpen" size={12} />
                        <span>{item?.metrics?.citations}</span>
                      </span>
                    </div>

                    {/* Action Buttons */}
                    <div className="flex items-center space-x-2">
                      <button
                        onClick={() => handleLike(item?.id)}
                        className={`p-2 rounded-lg transition-colors duration-200 ${
                          likedItems?.has(item?.id)
                            ? 'bg-error/10 text-error' :'bg-muted text-text-secondary hover:text-error hover:bg-error/10'
                        }`}
                      >
                        <Icon name="Heart" size={16} />
                      </button>
                      <button
                        onClick={() => handleShare(item?.id)}
                        className="p-2 rounded-lg bg-muted text-text-secondary hover:text-primary hover:bg-accent/10 transition-colors duration-200"
                      >
                        <Icon name="Share" size={16} />
                      </button>
                      <Button
                        variant="outline"
                        size="sm"
                        iconName="Play"
                        iconPosition="left"
                        onClick={() => handleViewItem(item?.id)}
                      >
                        View
                      </Button>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
      {filteredItems?.map((item) => (
        <div
          key={item?.id}
          className="bg-card border border-border rounded-xl overflow-hidden shadow-sm hover:shadow-lg transition-all duration-300 hover:-translate-y-1 group"
        >
          {/* Thumbnail */}
          <div className="relative h-48 overflow-hidden">
            <Image
              src={item?.thumbnail}
              alt={item?.title}
              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
            />
            
            {/* Overlay Badges */}
            <div className="absolute top-3 left-3 flex items-center space-x-2">
              {item?.isNew && (
                <span className="px-2 py-1 bg-accent text-accent-foreground text-xs font-medium rounded-full">
                  New
                </span>
              )}
              <span className={`px-2 py-1 text-xs font-medium rounded-full ${getDifficultyColor(item?.difficulty)}`}>
                {item?.difficulty}
              </span>
            </div>

            {/* Quick Actions */}
            <div className="absolute top-3 right-3 flex items-center space-x-2 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
              <button
                onClick={() => handleLike(item?.id)}
                className={`p-2 backdrop-blur-sm rounded-full transition-colors duration-200 ${
                  likedItems?.has(item?.id)
                    ? 'bg-error/90 text-white' :'bg-background/90 text-text-secondary hover:text-error'
                }`}
              >
                <Icon name="Heart" size={16} />
              </button>
              <button
                onClick={() => handleShare(item?.id)}
                className="p-2 bg-background/90 backdrop-blur-sm rounded-full text-text-secondary hover:text-primary transition-colors duration-200"
              >
                <Icon name="Share" size={16} />
              </button>
            </div>

            {/* Type Badge */}
            <div className="absolute bottom-3 left-3">
              <span className="px-2 py-1 bg-background/90 backdrop-blur-sm text-primary text-xs font-medium rounded-full">
                {item?.type}
              </span>
            </div>
          </div>

          {/* Content */}
          <div className="p-5">
            {/* Header */}
            <div className="flex items-start justify-between mb-3">
              <h3 className="text-lg font-semibold text-primary line-clamp-2 group-hover:text-accent transition-colors duration-200 flex-1 mr-2">
                {item?.title}
              </h3>
              <span className="text-sm text-text-secondary whitespace-nowrap">
                {new Date(item.date)?.toLocaleDateString('en-US', { 
                  month: 'short', 
                  day: 'numeric'
                })}
              </span>
            </div>

            {/* Description */}
            <p className="text-text-secondary text-sm mb-4 line-clamp-3">
              {item?.description}
            </p>

            {/* Researcher Info */}
            <div className="flex items-center space-x-3 mb-4">
              <div className="w-8 h-8 bg-gradient-to-br from-accent to-research-blue rounded-full flex items-center justify-center">
                <Icon name="User" size={14} className="text-white" />
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-sm font-medium text-primary truncate">{item?.researcher}</p>
                <p className="text-xs text-text-secondary truncate">{item?.institution}</p>
              </div>
            </div>

            {/* Metadata */}
            <div className="flex flex-wrap gap-2 mb-4">
              <span className="px-2 py-1 bg-muted text-text-secondary text-xs rounded-full">
                {item?.region}
              </span>
              <span className="px-2 py-1 bg-muted text-text-secondary text-xs rounded-full">
                {item?.depth}
              </span>
              <span className="px-2 py-1 bg-muted text-text-secondary text-xs rounded-full">
                {item?.timespan}
              </span>
            </div>

            {/* Metrics */}
            <div className="flex items-center justify-between text-xs text-text-secondary mb-4">
              <div className="flex items-center space-x-4">
                <span className="flex items-center space-x-1">
                  <Icon name="Eye" size={12} />
                  <span>{item?.metrics?.views?.toLocaleString()}</span>
                </span>
                <span className="flex items-center space-x-1">
                  <Icon name="Heart" size={12} />
                  <span>{item?.metrics?.likes}</span>
                </span>
                <span className="flex items-center space-x-1">
                  <Icon name="RotateCcw" size={12} />
                  <span>{item?.metrics?.reproductions}</span>
                </span>
              </div>
            </div>

            {/* Action Buttons */}
            <div className="flex items-center space-x-2">
              <Button
                variant="outline"
                size="sm"
                fullWidth
                iconName="Play"
                iconPosition="left"
                onClick={() => handleViewItem(item?.id)}
                className="group-hover:bg-accent group-hover:text-accent-foreground group-hover:border-accent transition-all duration-200"
              >
                View
              </Button>
              <Button
                variant="ghost"
                size="sm"
                iconName="RotateCcw"
                onClick={() => handleReproduce(item?.id)}
                className="flex-shrink-0"
              >
              </Button>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
};

export default GalleryGrid;