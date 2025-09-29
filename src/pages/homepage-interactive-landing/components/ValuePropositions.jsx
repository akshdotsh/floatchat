import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';

const ValuePropositions = () => {
  const [hoveredCard, setHoveredCard] = useState(null);

  const propositions = [
    {
      id: 'natural-language',
      icon: 'MessageSquare',
      title: 'Natural Language Queries',
      description: 'Ask complex oceanographic questions in plain English and get instant, accurate responses.',
      features: [
        'Conversational AI interface',
        'Context-aware responses',
        'Multi-parameter queries',
        'Scientific terminology support'
      ],
      example: 'Show me temperature changes in the Gulf Stream over the past 5 years',
      color: 'from-accent to-research-blue'
    },
    {
      id: '3d-visualization',
      icon: 'Globe',
      title: '3D Ocean Visualization',
      description: 'Explore ocean data through interactive 3D globe with real-time ARGO float trajectories.',
      features: [
        'Interactive 3D globe',
        'Real-time data layers',
        'Trajectory mapping',
        'Depth profile visualization'
      ],
      example: 'Visualize ARGO float paths in the Southern Ocean with temperature gradients',
      color: 'from-research-blue to-accent'
    },
    {
      id: 'research-grade',
      icon: 'Database',
      title: 'Research-Grade Data',
      description: 'Access decades of peer-reviewed oceanographic data from global research institutions.',
      features: [
        'ARGO float network data',
        'Satellite observations',
        'Climate model outputs',
        'Publication-ready exports'
      ],
      example: 'Export salinity data from 2020-2024 for peer review publication',
      color: 'from-breakthrough-orange to-accent'
    }
  ];

  return (
    <section className="py-20 bg-background">
      <div className="container mx-auto px-6">
        <div className="max-w-6xl mx-auto">
          {/* Section Header */}
          <div className="text-center mb-16">
            <div className="inline-flex items-center space-x-2 bg-accent/10 border border-accent/20 rounded-full px-4 py-2 mb-6">
              <Icon name="Zap" size={16} className="text-accent" />
              <span className="text-accent font-medium text-sm">Core Capabilities</span>
            </div>
            
            <h2 className="text-4xl md:text-5xl font-bold text-primary mb-6">
              Where Science Meets
              <span className="text-accent"> Conversation</span>
            </h2>
            
            <p className="text-xl text-text-secondary max-w-3xl mx-auto">
              FloatChat transforms decades of complex oceanographic research into accessible, 
              interactive experiences that empower discovery and understanding.
            </p>
          </div>

          {/* Value Proposition Cards */}
          <div className="grid md:grid-cols-3 gap-8">
            {propositions?.map((prop, index) => (
              <div
                key={prop?.id}
                className={`group relative bg-card border border-border rounded-2xl p-8 transition-all duration-500 hover:shadow-xl hover:border-accent/30 ${
                  hoveredCard === prop?.id ? 'transform -translate-y-2' : ''
                }`}
                onMouseEnter={() => setHoveredCard(prop?.id)}
                onMouseLeave={() => setHoveredCard(null)}
              >
                {/* Background Gradient */}
                <div className={`absolute inset-0 bg-gradient-to-br ${prop?.color} opacity-0 group-hover:opacity-5 rounded-2xl transition-opacity duration-500`}></div>
                
                {/* Icon */}
                <div className={`relative w-16 h-16 bg-gradient-to-br ${prop?.color} rounded-xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300`}>
                  <Icon name={prop?.icon} size={28} className="text-white" />
                </div>

                {/* Content */}
                <div className="relative z-10">
                  <h3 className="text-2xl font-bold text-primary mb-4 group-hover:text-accent transition-colors duration-300">
                    {prop?.title}
                  </h3>
                  
                  <p className="text-text-secondary mb-6 leading-relaxed">
                    {prop?.description}
                  </p>

                  {/* Features List */}
                  <ul className="space-y-2 mb-6">
                    {prop?.features?.map((feature, featureIndex) => (
                      <li key={featureIndex} className="flex items-center space-x-3">
                        <div className="w-1.5 h-1.5 bg-accent rounded-full"></div>
                        <span className="text-sm text-text-secondary">{feature}</span>
                      </li>
                    ))}
                  </ul>

                  {/* Example Query */}
                  <div className={`bg-muted/50 border border-border rounded-lg p-4 transition-all duration-300 ${
                    hoveredCard === prop?.id ? 'border-accent/30 bg-accent/5' : ''
                  }`}>
                    <div className="flex items-start space-x-3">
                      <Icon name="Quote" size={16} className="text-accent mt-0.5 flex-shrink-0" />
                      <p className="text-sm text-text-secondary italic leading-relaxed">
                        "{prop?.example}"
                      </p>
                    </div>
                  </div>
                </div>

                {/* Hover Effect Border */}
                <div className="absolute inset-0 border-2 border-transparent group-hover:border-accent/20 rounded-2xl transition-all duration-300"></div>
              </div>
            ))}
          </div>

          {/* Bottom CTA */}
          <div className="text-center mt-16">
            <div className="inline-flex items-center space-x-4 bg-card border border-border rounded-full px-6 py-3">
              <div className="flex -space-x-2">
                <div className="w-8 h-8 bg-gradient-to-br from-accent to-research-blue rounded-full border-2 border-white"></div>
                <div className="w-8 h-8 bg-gradient-to-br from-research-blue to-breakthrough-orange rounded-full border-2 border-white"></div>
                <div className="w-8 h-8 bg-gradient-to-br from-breakthrough-orange to-accent rounded-full border-2 border-white"></div>
              </div>
              <span className="text-text-secondary text-sm">
                Trusted by oceanographers worldwide
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ValuePropositions;