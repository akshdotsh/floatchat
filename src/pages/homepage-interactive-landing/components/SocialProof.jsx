import React, { useState, useEffect } from 'react';
import Icon from '../../../components/AppIcon';

const SocialProof = () => {
  const [liveMetrics, setLiveMetrics] = useState({
    dataPoints: 2347892,
    queriesProcessed: 15847,
    activeResearchers: 1247
  });

  const institutions = [
    {
      name: 'NOAA Climate Research',
      logo: 'Building',
      partnership: 'Data Integration Partner',
      description: 'Real-time ARGO float data integration'
    },
    {
      name: 'Woods Hole Oceanographic',
      logo: 'Waves',
      partnership: 'Research Collaboration',
      description: 'Deep ocean current analysis'
    },
    {
      name: 'Scripps Institution',
      logo: 'Globe',
      partnership: 'Academic Partner',
      description: 'Climate model validation'
    },
    {
      name: 'European Climate Centre',
      logo: 'Satellite',
      partnership: 'Data Provider',
      description: 'Satellite oceanography data'
    },
    {
      name: 'Antarctic Research Division',
      logo: 'Snowflake',
      partnership: 'Field Research Partner',
      description: 'Polar ocean monitoring'
    },
    {
      name: 'Pacific Marine Lab',
      logo: 'Fish',
      partnership: 'Ecosystem Research',
      description: 'Marine biodiversity studies'
    }
  ];

  const testimonials = [
    {
      quote: "FloatChat transformed our research workflow. What used to take weeks of data analysis now happens in minutes through natural conversation.",
      author: "Dr. Maria Santos",
      role: "Lead Oceanographer",
      institution: "Brazilian Ocean Research Institute",
      avatar: "https://images.unsplash.com/photo-1494790108755-2616b612b786?w=150&h=150&fit=crop&crop=face"
    },
    {
      quote: "The ability to query decades of ARGO data conversationally has revolutionized how we approach climate research and policy recommendations.",
      author: "Prof. David Kim",
      role: "Climate Policy Researcher",
      institution: "Seoul National University",
      avatar: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150&h=150&fit=crop&crop=face"
    },
    {
      quote: "Our students can now explore complex oceanographic concepts intuitively. FloatChat makes advanced climate science accessible to the next generation.",
      author: "Dr. Jennifer Walsh",
      role: "Marine Science Professor",
      institution: "University of Miami",
      avatar: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=150&h=150&fit=crop&crop=face"
    }
  ];

  const mediaFeatures = [
    {
      outlet: 'Nature Climate Change',
      title: 'AI-Powered Ocean Data Analysis Shows Promise',
      date: '2024-11-15',
      type: 'Research Publication'
    },
    {
      outlet: 'Science Magazine',
      title: 'Conversational Interfaces Transform Scientific Discovery',
      date: '2024-10-28',
      type: 'Feature Article'
    },
    {
      outlet: 'Climate Central',
      title: 'New Tool Makes Ocean Data Accessible to All',
      date: '2024-12-01',
      type: 'News Coverage'
    }
  ];

  useEffect(() => {
    // Simulate live metric updates
    const interval = setInterval(() => {
      setLiveMetrics(prev => ({
        dataPoints: prev?.dataPoints + Math.floor(Math.random() * 100),
        queriesProcessed: prev?.queriesProcessed + Math.floor(Math.random() * 5),
        activeResearchers: prev?.activeResearchers + Math.floor(Math.random() * 3) - 1
      }));
    }, 3000);

    return () => clearInterval(interval);
  }, []);

  return (
    <section className="py-20 bg-card">
      <div className="container mx-auto px-6">
        <div className="max-w-6xl mx-auto">
          {/* Section Header */}
          <div className="text-center mb-16">
            <div className="inline-flex items-center space-x-2 bg-success/10 border border-success/20 rounded-full px-4 py-2 mb-6">
              <Icon name="Shield" size={16} className="text-success" />
              <span className="text-success font-medium text-sm">Trusted Worldwide</span>
            </div>
            
            <h2 className="text-4xl md:text-5xl font-bold text-primary mb-6">
              Powering Research
              <span className="text-success"> Globally</span>
            </h2>
            
            <p className="text-xl text-text-secondary max-w-3xl mx-auto">
              Leading oceanographic institutions and researchers worldwide trust FloatChat 
              to accelerate their climate science discoveries.
            </p>
          </div>

          {/* Live Metrics */}
          <div className="grid md:grid-cols-3 gap-8 mb-16">
            <div className="text-center p-8 bg-gradient-to-br from-accent/5 to-research-blue/5 rounded-2xl border border-accent/10">
              <div className="w-16 h-16 bg-gradient-to-br from-accent to-research-blue rounded-xl flex items-center justify-center mx-auto mb-4">
                <Icon name="Database" size={28} className="text-white" />
              </div>
              <div className="text-3xl font-bold text-primary mb-2">
                {liveMetrics?.dataPoints?.toLocaleString()}
              </div>
              <p className="text-text-secondary">Ocean Data Points Processed</p>
              <div className="flex items-center justify-center space-x-1 mt-2">
                <div className="w-2 h-2 bg-success rounded-full animate-pulse-gentle"></div>
                <span className="text-xs text-success">Live</span>
              </div>
            </div>

            <div className="text-center p-8 bg-gradient-to-br from-research-blue/5 to-breakthrough-orange/5 rounded-2xl border border-research-blue/10">
              <div className="w-16 h-16 bg-gradient-to-br from-research-blue to-breakthrough-orange rounded-xl flex items-center justify-center mx-auto mb-4">
                <Icon name="MessageSquare" size={28} className="text-white" />
              </div>
              <div className="text-3xl font-bold text-primary mb-2">
                {liveMetrics?.queriesProcessed?.toLocaleString()}
              </div>
              <p className="text-text-secondary">Research Queries Today</p>
              <div className="flex items-center justify-center space-x-1 mt-2">
                <div className="w-2 h-2 bg-success rounded-full animate-pulse-gentle"></div>
                <span className="text-xs text-success">Live</span>
              </div>
            </div>

            <div className="text-center p-8 bg-gradient-to-br from-breakthrough-orange/5 to-accent/5 rounded-2xl border border-breakthrough-orange/10">
              <div className="w-16 h-16 bg-gradient-to-br from-breakthrough-orange to-accent rounded-xl flex items-center justify-center mx-auto mb-4">
                <Icon name="Users" size={28} className="text-white" />
              </div>
              <div className="text-3xl font-bold text-primary mb-2">
                {liveMetrics?.activeResearchers?.toLocaleString()}
              </div>
              <p className="text-text-secondary">Active Researchers</p>
              <div className="flex items-center justify-center space-x-1 mt-2">
                <div className="w-2 h-2 bg-success rounded-full animate-pulse-gentle"></div>
                <span className="text-xs text-success">Online</span>
              </div>
            </div>
          </div>

          {/* Institutional Partners */}
          <div className="mb-16">
            <h3 className="text-2xl font-bold text-primary text-center mb-8">
              Trusted by Leading Institutions
            </h3>
            <div className="grid md:grid-cols-3 lg:grid-cols-6 gap-6">
              {institutions?.map((institution, index) => (
                <div
                  key={index}
                  className="group text-center p-6 bg-muted/30 hover:bg-accent/5 rounded-xl border border-border hover:border-accent/20 transition-all duration-300"
                >
                  <div className="w-12 h-12 bg-gradient-to-br from-accent/20 to-research-blue/20 rounded-lg flex items-center justify-center mx-auto mb-3 group-hover:scale-110 transition-transform duration-300">
                    <Icon name={institution?.logo} size={20} className="text-accent" />
                  </div>
                  <h4 className="font-semibold text-primary text-sm mb-1">{institution?.name}</h4>
                  <p className="text-xs text-accent mb-2">{institution?.partnership}</p>
                  <p className="text-xs text-text-secondary">{institution?.description}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Testimonials */}
          <div className="mb-16">
            <h3 className="text-2xl font-bold text-primary text-center mb-8">
              What Researchers Say
            </h3>
            <div className="grid md:grid-cols-3 gap-8">
              {testimonials?.map((testimonial, index) => (
                <div
                  key={index}
                  className="bg-background border border-border rounded-2xl p-8 relative"
                >
                  <Icon name="Quote" size={24} className="text-accent/30 mb-4" />
                  <blockquote className="text-text-secondary mb-6 leading-relaxed">
                    "{testimonial?.quote}"
                  </blockquote>
                  <div className="flex items-center space-x-4">
                    <div className="w-12 h-12 bg-gradient-to-br from-accent to-research-blue rounded-full overflow-hidden">
                      <img
                        src={testimonial?.avatar}
                        alt={testimonial?.author}
                        className="w-full h-full object-cover"
                        onError={(e) => {
                          e.target.src = '/assets/images/no_image.png';
                        }}
                      />
                    </div>
                    <div>
                      <p className="font-semibold text-primary">{testimonial?.author}</p>
                      <p className="text-sm text-text-secondary">{testimonial?.role}</p>
                      <p className="text-xs text-accent">{testimonial?.institution}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Media Coverage */}
          <div className="text-center">
            <h3 className="text-2xl font-bold text-primary mb-8">
              Featured In
            </h3>
            <div className="grid md:grid-cols-3 gap-6">
              {mediaFeatures?.map((feature, index) => (
                <div
                  key={index}
                  className="p-6 bg-muted/30 rounded-xl border border-border hover:border-accent/20 transition-all duration-300"
                >
                  <div className="flex items-center space-x-2 mb-3">
                    <Icon name="Newspaper" size={16} className="text-accent" />
                    <span className="text-sm font-medium text-accent">{feature?.outlet}</span>
                  </div>
                  <h4 className="font-semibold text-primary mb-2 text-left">{feature?.title}</h4>
                  <div className="flex items-center justify-between text-xs text-text-secondary">
                    <span>{feature?.type}</span>
                    <span>{feature?.date}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default SocialProof;