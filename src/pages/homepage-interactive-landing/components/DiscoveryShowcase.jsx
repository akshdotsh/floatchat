import React, { useState, useEffect } from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const DiscoveryShowcase = () => {
  const [currentDiscovery, setCurrentDiscovery] = useState(0);
  const [isAutoPlaying, setIsAutoPlaying] = useState(true);

  const discoveries = [
    {
      id: 'arctic-anomaly',
      title: 'Temperature Anomalies Detected in Arctic Currents',
      researcher: 'Dr. Sarah Chen, Arctic Research Institute',
      date: '2024-12-08',
      query: 'Show temperature variations in Arctic Ocean currents from 2020-2024',
      insight: 'Discovered 2.3°C warming trend in Beaufort Gyre circulation patterns, indicating accelerated ice melt dynamics.',
      impact: 'High',
      dataPoints: '847,392',
      visualization: {
        type: 'heatmap',
        region: 'Arctic Ocean',
        color: 'from-blue-500 to-red-500'
      },
      tags: ['Climate Change', 'Arctic Research', 'Temperature Analysis']
    },
    {
      id: 'pacific-salinity',
      title: 'Pacific Salinity Gradient Shifts Reveal El Niño Patterns',
      researcher: 'Prof. Miguel Rodriguez, NOAA Climate Center',
      date: '2024-12-10',
      query: 'Analyze salinity changes in equatorial Pacific over last 3 years',
      insight: 'Identified early indicators of La Niña transition through salinity gradient analysis, 6 months ahead of traditional models.',
      impact: 'Critical',
      dataPoints: '1,234,567',
      visualization: {
        type: 'trajectory',
        region: 'Pacific Ocean',
        color: 'from-green-500 to-blue-500'
      },
      tags: ['El Niño', 'Climate Prediction', 'Salinity Mapping']
    },
    {
      id: 'southern-ocean',
      title: 'Deep Water Formation Changes in Southern Ocean',
      researcher: 'Dr. Emma Thompson, Antarctic Climate Lab',
      date: '2024-12-11',
      query: 'Track deep water mass formation around Antarctica since 2019',
      insight: 'Documented 15% reduction in Antarctic Bottom Water formation, affecting global thermohaline circulation.',
      impact: 'Critical',
      dataPoints: '2,156,789',
      visualization: {
        type: 'depth-profile',
        region: 'Southern Ocean',
        color: 'from-purple-500 to-blue-500'
      },
      tags: ['Deep Water', 'Global Circulation', 'Antarctic Research']
    },
    {
      id: 'gulf-stream',
      title: 'Gulf Stream Velocity Fluctuations Impact European Climate',
      researcher: 'Dr. James Wilson, European Climate Observatory',
      date: '2024-12-09',
      query: 'Examine Gulf Stream current speeds and temperature transport 2022-2024',
      insight: 'Detected 8% slowdown in Gulf Stream transport, correlating with unusual European weather patterns.',
      impact: 'High',
      dataPoints: '956,432',
      visualization: {
        type: 'current-flow',
        region: 'North Atlantic',
        color: 'from-orange-500 to-red-500'
      },
      tags: ['Gulf Stream', 'European Climate', 'Ocean Currents']
    }
  ];

  useEffect(() => {
    if (isAutoPlaying) {
      const interval = setInterval(() => {
        setCurrentDiscovery((prev) => (prev + 1) % discoveries?.length);
      }, 6000);
      return () => clearInterval(interval);
    }
  }, [isAutoPlaying, discoveries?.length]);

  const handleDiscoveryChange = (index) => {
    setCurrentDiscovery(index);
    setIsAutoPlaying(false);
    setTimeout(() => setIsAutoPlaying(true), 10000);
  };

  const currentItem = discoveries?.[currentDiscovery];

  const getImpactColor = (impact) => {
    switch (impact) {
      case 'Critical': return 'text-red-500 bg-red-500/10 border-red-500/20';
      case 'High': return 'text-orange-500 bg-orange-500/10 border-orange-500/20';
      default: return 'text-blue-500 bg-blue-500/10 border-blue-500/20';
    }
  };

  return (
    <section className="py-20 bg-gradient-to-br from-muted/30 to-background">
      <div className="container mx-auto px-6">
        <div className="max-w-6xl mx-auto">
          {/* Section Header */}
          <div className="text-center mb-16">
            <div className="inline-flex items-center space-x-2 bg-breakthrough-orange/10 border border-breakthrough-orange/20 rounded-full px-4 py-2 mb-6">
              <Icon name="Lightbulb" size={16} className="text-breakthrough-orange" />
              <span className="text-breakthrough-orange font-medium text-sm">Recent Discoveries</span>
            </div>
            
            <h2 className="text-4xl md:text-5xl font-bold text-primary mb-6">
              Real Research,
              <span className="text-breakthrough-orange"> Real Impact</span>
            </h2>
            
            <p className="text-xl text-text-secondary max-w-3xl mx-auto">
              See how researchers worldwide are using FloatChat to uncover critical insights 
              about our changing oceans and climate systems.
            </p>
          </div>

          {/* Main Discovery Display */}
          <div className="bg-card border border-border rounded-3xl overflow-hidden shadow-xl">
            <div className="grid lg:grid-cols-2 gap-0">
              {/* Discovery Content */}
              <div className="p-8 lg:p-12">
                <div className="flex items-start justify-between mb-6">
                  <div className={`inline-flex items-center space-x-2 px-3 py-1 rounded-full border text-xs font-medium ${getImpactColor(currentItem?.impact)}`}>
                    <Icon name="TrendingUp" size={12} />
                    <span>{currentItem?.impact} Impact</span>
                  </div>
                  <span className="text-sm text-text-secondary">{currentItem?.date}</span>
                </div>

                <h3 className="text-2xl lg:text-3xl font-bold text-primary mb-4 leading-tight">
                  {currentItem?.title}
                </h3>

                <div className="flex items-center space-x-3 mb-6">
                  <div className="w-10 h-10 bg-gradient-to-br from-accent to-research-blue rounded-full flex items-center justify-center">
                    <Icon name="User" size={16} className="text-white" />
                  </div>
                  <div>
                    <p className="font-medium text-primary">{currentItem?.researcher}</p>
                    <p className="text-sm text-text-secondary">Research Lead</p>
                  </div>
                </div>

                {/* Query Display */}
                <div className="bg-muted/50 border border-border rounded-xl p-4 mb-6">
                  <div className="flex items-start space-x-3">
                    <Icon name="MessageCircle" size={16} className="text-accent mt-0.5 flex-shrink-0" />
                    <div>
                      <p className="text-sm text-text-secondary mb-1">Original Query:</p>
                      <p className="text-primary font-medium italic">"{currentItem?.query}"</p>
                    </div>
                  </div>
                </div>

                {/* Key Insight */}
                <div className="mb-6">
                  <h4 className="font-semibold text-primary mb-2">Key Insight:</h4>
                  <p className="text-text-secondary leading-relaxed">{currentItem?.insight}</p>
                </div>

                {/* Data Stats */}
                <div className="flex items-center space-x-6 mb-6">
                  <div className="flex items-center space-x-2">
                    <Icon name="Database" size={16} className="text-accent" />
                    <span className="text-sm text-text-secondary">
                      {currentItem?.dataPoints?.toLocaleString()} data points
                    </span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <Icon name="MapPin" size={16} className="text-accent" />
                    <span className="text-sm text-text-secondary">{currentItem?.visualization?.region}</span>
                  </div>
                </div>

                {/* Tags */}
                <div className="flex flex-wrap gap-2 mb-8">
                  {currentItem?.tags?.map((tag, index) => (
                    <span
                      key={index}
                      className="px-3 py-1 bg-accent/10 text-accent text-xs font-medium rounded-full border border-accent/20"
                    >
                      {tag}
                    </span>
                  ))}
                </div>

                <Button
                  onClick={() => window.location.href = '/research-gallery'}
                  variant="outline"
                  className="border-accent/30 text-accent hover:bg-accent/10"
                  iconName="ExternalLink"
                  iconPosition="right"
                >
                  View Full Research
                </Button>
              </div>

              {/* Visualization Preview */}
              <div className="bg-gradient-to-br from-primary/5 to-accent/5 p-8 lg:p-12 flex items-center justify-center">
                <div className="w-full max-w-sm">
                  <div className={`h-64 bg-gradient-to-br ${currentItem?.visualization?.color} rounded-2xl relative overflow-hidden shadow-lg`}>
                    <div className="absolute inset-0 bg-black/10"></div>
                    <div className="absolute inset-0 flex items-center justify-center">
                      <div className="text-center text-white">
                        <Icon name="Activity" size={48} className="mx-auto mb-4 animate-pulse-gentle" />
                        <p className="text-sm font-medium mb-1">{currentItem?.visualization?.type?.replace('-', ' ')?.toUpperCase()}</p>
                        <p className="text-xs opacity-80">{currentItem?.visualization?.region}</p>
                      </div>
                    </div>
                    
                    {/* Animated Data Points */}
                    <div className="absolute inset-0">
                      {Array.from({ length: 8 }, (_, i) => (
                        <div
                          key={i}
                          className="absolute w-2 h-2 bg-white/60 rounded-full animate-pulse-gentle"
                          style={{
                            left: `${20 + (i * 10)}%`,
                            top: `${30 + (i % 3) * 20}%`,
                            animationDelay: `${i * 0.5}s`
                          }}
                        ></div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Discovery Navigation */}
          <div className="flex items-center justify-center mt-12 space-x-4">
            {discoveries?.map((_, index) => (
              <button
                key={index}
                onClick={() => handleDiscoveryChange(index)}
                className={`w-3 h-3 rounded-full transition-all duration-300 ${
                  index === currentDiscovery
                    ? 'bg-accent scale-125' :'bg-border hover:bg-accent/50'
                }`}
              />
            ))}
          </div>

          {/* Auto-play Control */}
          <div className="text-center mt-6">
            <button
              onClick={() => setIsAutoPlaying(!isAutoPlaying)}
              className="inline-flex items-center space-x-2 text-sm text-text-secondary hover:text-accent transition-colors duration-200"
            >
              <Icon name={isAutoPlaying ? "Pause" : "Play"} size={14} />
              <span>{isAutoPlaying ? 'Pause' : 'Play'} Auto-rotation</span>
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default DiscoveryShowcase;