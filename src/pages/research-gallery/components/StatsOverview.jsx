import React from 'react';
import Icon from '../../../components/AppIcon';

const StatsOverview = () => {
  const stats = [
    {
      id: 1,
      title: "Total Discoveries",
      value: "2,847",
      change: "+156",
      changeType: "increase",
      icon: "Telescope",
      description: "Research visualizations created",
      color: "text-accent"
    },
    {
      id: 2,
      title: "Active Researchers",
      value: "1,234",
      change: "+89",
      changeType: "increase",
      icon: "Users",
      description: "Contributing scientists worldwide",
      color: "text-research-blue"
    },
    {
      id: 3,
      title: "Citations Generated",
      value: "456",
      change: "+23",
      changeType: "increase",
      icon: "BookOpen",
      description: "Academic papers referencing discoveries",
      color: "text-breakthrough-orange"
    },
    {
      id: 4,
      title: "Data Points Analyzed",
      value: "12.3M",
      change: "+2.1M",
      changeType: "increase",
      icon: "Database",
      description: "ARGO float measurements processed",
      color: "text-success"
    },
    {
      id: 5,
      title: "Institutions",
      value: "187",
      change: "+12",
      changeType: "increase",
      icon: "Building",
      description: "Research institutions participating",
      color: "text-primary"
    },
    {
      id: 6,
      title: "Countries",
      value: "45",
      change: "+3",
      changeType: "increase",
      icon: "Globe",
      description: "Nations contributing to research",
      color: "text-text-secondary"
    }
  ];

  const topInstitutions = [
    {
      name: "Woods Hole Oceanographic Institution",
      country: "United States",
      discoveries: 234,
      flag: "🇺🇸"
    },
    {
      name: "Scripps Institution of Oceanography",
      country: "United States", 
      discoveries: 198,
      flag: "🇺🇸"
    },
    {
      name: "Alfred Wegener Institute",
      country: "Germany",
      discoveries: 156,
      flag: "🇩🇪"
    },
    {
      name: "Australian Institute of Marine Science",
      country: "Australia",
      discoveries: 142,
      flag: "🇦🇺"
    },
    {
      name: "NOAA Pacific Marine Environmental Laboratory",
      country: "United States",
      discoveries: 128,
      flag: "🇺🇸"
    }
  ];

  return (
    <div className="mb-12">
      <div className="flex items-center justify-between mb-8">
        <div>
          <h2 className="text-2xl font-bold text-primary mb-2">Community Impact</h2>
          <p className="text-text-secondary">
            Real-time statistics showing the global reach and impact of FloatChat discoveries
          </p>
        </div>
      </div>
      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6 gap-6 mb-8">
        {stats?.map((stat) => (
          <div
            key={stat?.id}
            className="bg-card border border-border rounded-xl p-6 hover:shadow-lg transition-all duration-300 hover:-translate-y-1 group"
          >
            <div className="flex items-center justify-between mb-4">
              <div className={`w-12 h-12 rounded-lg bg-gradient-to-br from-muted to-muted/50 flex items-center justify-center group-hover:scale-110 transition-transform duration-300`}>
                <Icon name={stat?.icon} size={20} className={stat?.color} />
              </div>
              <div className={`flex items-center space-x-1 text-sm font-medium ${
                stat?.changeType === 'increase' ? 'text-success' : 'text-error'
              }`}>
                <Icon 
                  name={stat?.changeType === 'increase' ? 'TrendingUp' : 'TrendingDown'} 
                  size={14} 
                />
                <span>{stat?.change}</span>
              </div>
            </div>
            
            <div>
              <h3 className="text-2xl font-bold text-primary mb-1">{stat?.value}</h3>
              <p className="text-sm font-medium text-text-primary mb-1">{stat?.title}</p>
              <p className="text-xs text-text-secondary">{stat?.description}</p>
            </div>
          </div>
        ))}
      </div>
      {/* Top Institutions */}
      <div className="bg-card border border-border rounded-xl p-6">
        <div className="flex items-center justify-between mb-6">
          <div>
            <h3 className="text-lg font-semibold text-primary mb-1">Leading Research Institutions</h3>
            <p className="text-sm text-text-secondary">
              Top contributors to the FloatChat research community
            </p>
          </div>
          <Icon name="Award" size={20} className="text-breakthrough-orange" />
        </div>

        <div className="space-y-4">
          {topInstitutions?.map((institution, index) => (
            <div
              key={index}
              className="flex items-center justify-between p-4 bg-muted/30 rounded-lg hover:bg-muted/50 transition-colors duration-200"
            >
              <div className="flex items-center space-x-4">
                <div className="flex items-center justify-center w-8 h-8 bg-gradient-to-br from-accent to-research-blue rounded-full text-white font-bold text-sm">
                  {index + 1}
                </div>
                <div className="flex items-center space-x-3">
                  <span className="text-2xl">{institution?.flag}</span>
                  <div>
                    <h4 className="font-medium text-primary">{institution?.name}</h4>
                    <p className="text-sm text-text-secondary">{institution?.country}</p>
                  </div>
                </div>
              </div>
              
              <div className="text-right">
                <p className="text-lg font-semibold text-primary">{institution?.discoveries}</p>
                <p className="text-xs text-text-secondary">discoveries</p>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-6 pt-6 border-t border-border">
          <div className="flex items-center justify-center space-x-6 text-sm text-text-secondary">
            <div className="flex items-center space-x-2">
              <div className="w-3 h-3 bg-success rounded-full animate-pulse-gentle"></div>
              <span>Live data updates every 5 minutes</span>
            </div>
            <div className="flex items-center space-x-2">
              <Icon name="Clock" size={14} />
              <span>Last updated: {new Date()?.toLocaleTimeString('en-US', { 
                hour: '2-digit', 
                minute: '2-digit' 
              })}</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default StatsOverview;