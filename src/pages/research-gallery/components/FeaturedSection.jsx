import React from 'react';
import Icon from '../../../components/AppIcon';
import Image from '../../../components/AppImage';
import Button from '../../../components/ui/Button';

const FeaturedSection = () => {
  const featuredDiscoveries = [
    {
      id: 1,
      title: "Antarctic Deep Water Temperature Anomaly Detection",
      researcher: "Dr. Sarah Chen",
      institution: "Woods Hole Oceanographic Institution",
      date: "2025-09-10",
      category: "Climate Change",
      type: "3D Models",
      thumbnail: "https://images.unsplash.com/photo-1544551763-46a013bb70d5?w=800&h=600&fit=crop",
      description: "Revolutionary 3D visualization revealing unprecedented warming patterns in Antarctic deep waters using 15 years of ARGO float data.",
      metrics: {
        views: 12500,
        likes: 847,
        citations: 23,
        shares: 156
      },
      tags: ["Antarctic", "Deep Water", "Temperature", "Climate Change"],
      isBreakthrough: true
    },
    {
      id: 2,
      title: "Gulf Stream Velocity Patterns: 2010-2025 Analysis",
      researcher: "Prof. Michael Rodriguez",
      institution: "University of Miami",
      date: "2025-09-08",
      category: "Ocean Currents",
      type: "Time Series",
      thumbnail: "https://images.unsplash.com/photo-1559827260-dc66d52bef19?w=800&h=600&fit=crop",
      description: "Comprehensive time-series analysis showing Gulf Stream velocity changes and their correlation with North Atlantic climate patterns.",
      metrics: {
        views: 8900,
        likes: 623,
        citations: 18,
        shares: 89
      },
      tags: ["Gulf Stream", "Velocity", "Time Series", "North Atlantic"],
      isBreakthrough: false
    },
    {
      id: 3,
      title: "Coral Reef Temperature Stress Visualization",
      researcher: "Dr. Emma Thompson",
      institution: "Australian Institute of Marine Science",
      date: "2025-09-05",
      category: "Marine Ecosystems",
      type: "Heatmaps",
      thumbnail: "https://images.unsplash.com/photo-1583212292454-1fe6229603b7?w=800&h=600&fit=crop",
      description: "Interactive heatmap visualization showing temperature stress patterns across major coral reef systems worldwide.",
      metrics: {
        views: 15200,
        likes: 1024,
        citations: 31,
        shares: 203
      },
      tags: ["Coral Reefs", "Temperature Stress", "Marine Biology", "Conservation"],
      isBreakthrough: true
    }
  ];

  const handleViewDiscovery = (id) => {
    console.log(`Viewing discovery ${id}`);
  };

  const handleLikeDiscovery = (id) => {
    console.log(`Liking discovery ${id}`);
  };

  const handleShareDiscovery = (id) => {
    console.log(`Sharing discovery ${id}`);
  };

  return (
    <div className="mb-12">
      <div className="flex items-center justify-between mb-8">
        <div>
          <h2 className="text-2xl font-bold text-primary mb-2">Featured Discoveries</h2>
          <p className="text-text-secondary">
            Breakthrough research and visualizations making waves in the scientific community
          </p>
        </div>
        <Button variant="outline" iconName="ArrowRight" iconPosition="right">
          View All Featured
        </Button>
      </div>
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {featuredDiscoveries?.map((discovery) => (
          <div
            key={discovery?.id}
            className="group bg-card border border-border rounded-xl overflow-hidden shadow-sm hover:shadow-lg transition-all duration-300 hover:-translate-y-1"
          >
            {/* Thumbnail */}
            <div className="relative h-48 overflow-hidden">
              <Image
                src={discovery?.thumbnail}
                alt={discovery?.title}
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
              />
              
              {/* Overlay Badges */}
              <div className="absolute top-3 left-3 flex items-center space-x-2">
                {discovery?.isBreakthrough && (
                  <span className="px-2 py-1 bg-breakthrough-orange text-white text-xs font-medium rounded-full">
                    Breakthrough
                  </span>
                )}
                <span className="px-2 py-1 bg-accent/90 text-accent-foreground text-xs font-medium rounded-full">
                  {discovery?.type}
                </span>
              </div>

              {/* Quick Actions */}
              <div className="absolute top-3 right-3 flex items-center space-x-2 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                <button
                  onClick={() => handleLikeDiscovery(discovery?.id)}
                  className="p-2 bg-background/90 backdrop-blur-sm rounded-full text-text-secondary hover:text-error transition-colors duration-200"
                >
                  <Icon name="Heart" size={16} />
                </button>
                <button
                  onClick={() => handleShareDiscovery(discovery?.id)}
                  className="p-2 bg-background/90 backdrop-blur-sm rounded-full text-text-secondary hover:text-primary transition-colors duration-200"
                >
                  <Icon name="Share" size={16} />
                </button>
              </div>
            </div>

            {/* Content */}
            <div className="p-6">
              {/* Category and Date */}
              <div className="flex items-center justify-between mb-3">
                <span className="text-sm font-medium text-accent">{discovery?.category}</span>
                <span className="text-sm text-text-secondary">
                  {new Date(discovery.date)?.toLocaleDateString('en-US', { 
                    month: 'short', 
                    day: 'numeric',
                    year: 'numeric'
                  })}
                </span>
              </div>

              {/* Title */}
              <h3 className="text-lg font-semibold text-primary mb-3 line-clamp-2 group-hover:text-accent transition-colors duration-200">
                {discovery?.title}
              </h3>

              {/* Description */}
              <p className="text-text-secondary text-sm mb-4 line-clamp-3">
                {discovery?.description}
              </p>

              {/* Researcher Info */}
              <div className="flex items-center space-x-3 mb-4">
                <div className="w-8 h-8 bg-gradient-to-br from-accent to-research-blue rounded-full flex items-center justify-center">
                  <Icon name="User" size={14} className="text-white" />
                </div>
                <div>
                  <p className="text-sm font-medium text-primary">{discovery?.researcher}</p>
                  <p className="text-xs text-text-secondary">{discovery?.institution}</p>
                </div>
              </div>

              {/* Tags */}
              <div className="flex flex-wrap gap-2 mb-4">
                {discovery?.tags?.slice(0, 3)?.map((tag, index) => (
                  <span
                    key={index}
                    className="px-2 py-1 bg-muted text-text-secondary text-xs rounded-full"
                  >
                    {tag}
                  </span>
                ))}
                {discovery?.tags?.length > 3 && (
                  <span className="px-2 py-1 bg-muted text-text-secondary text-xs rounded-full">
                    +{discovery?.tags?.length - 3}
                  </span>
                )}
              </div>

              {/* Metrics */}
              <div className="flex items-center justify-between text-xs text-text-secondary mb-4">
                <div className="flex items-center space-x-4">
                  <span className="flex items-center space-x-1">
                    <Icon name="Eye" size={12} />
                    <span>{discovery?.metrics?.views?.toLocaleString()}</span>
                  </span>
                  <span className="flex items-center space-x-1">
                    <Icon name="Heart" size={12} />
                    <span>{discovery?.metrics?.likes}</span>
                  </span>
                  <span className="flex items-center space-x-1">
                    <Icon name="BookOpen" size={12} />
                    <span>{discovery?.metrics?.citations}</span>
                  </span>
                </div>
              </div>

              {/* Action Button */}
              <Button
                variant="outline"
                fullWidth
                iconName="ArrowRight"
                iconPosition="right"
                onClick={() => handleViewDiscovery(discovery?.id)}
                className="group-hover:bg-accent group-hover:text-accent-foreground group-hover:border-accent transition-all duration-200"
              >
                View Discovery
              </Button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default FeaturedSection;