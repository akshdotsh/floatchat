import React, { useState, useEffect } from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const StatusBar = ({ className = '' }) => {
  const [currentTime, setCurrentTime] = useState(new Date());
  const [systemStatus, setSystemStatus] = useState('online');
  const [dataStats, setDataStats] = useState({
    activeFloats: 2347,
    lastUpdate: new Date(Date.now() - 120000),
    queriesProcessed: 1456,
    visualizationsCreated: 89
  });

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentTime(new Date());
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  const formatTime = (date) => {
    return date?.toLocaleTimeString([], { 
      hour: '2-digit', 
      minute: '2-digit',
      second: '2-digit'
    });
  };

  const formatLastUpdate = (date) => {
    const now = new Date();
    const diff = now - date;
    const minutes = Math.floor(diff / 60000);
    
    if (minutes < 1) return 'Just now';
    if (minutes === 1) return '1 min ago';
    return `${minutes} min ago`;
  };

  const getStatusColor = (status) => {
    switch (status) {
      case 'online': return 'text-success';
      case 'warning': return 'text-warning';
      case 'error': return 'text-error';
      default: return 'text-text-secondary';
    }
  };

  const getStatusIcon = (status) => {
    switch (status) {
      case 'online': return 'CheckCircle';
      case 'warning': return 'AlertTriangle';
      case 'error': return 'XCircle';
      default: return 'Circle';
    }
  };

  return (
    <div className={`bg-card border-t border-border px-4 py-2 flex items-center justify-between text-xs ${className}`}>
      {/* Left Section - System Status */}
      <div className="flex items-center space-x-6">
        <div className="flex items-center space-x-2">
          <div className="relative">
            <Icon 
              name={getStatusIcon(systemStatus)} 
              size={14} 
              className={`${getStatusColor(systemStatus)}`}
            />
            {systemStatus === 'online' && (
              <div className="absolute inset-0">
                <Icon name="CheckCircle" size={14} className="text-success animate-pulse-gentle" />
              </div>
            )}
          </div>
          <span className="text-text-secondary">
            System: <span className={`font-medium ${getStatusColor(systemStatus)}`}>
              {systemStatus?.charAt(0)?.toUpperCase() + systemStatus?.slice(1)}
            </span>
          </span>
        </div>

        <div className="flex items-center space-x-2">
          <Icon name="Database" size={14} className="text-accent" />
          <span className="text-text-secondary">
            Active Floats: <span className="font-medium text-primary">{dataStats?.activeFloats?.toLocaleString()}</span>
          </span>
        </div>

        <div className="flex items-center space-x-2">
          <Icon name="RefreshCw" size={14} className="text-research-blue" />
          <span className="text-text-secondary">
            Last Update: <span className="font-medium text-primary">{formatLastUpdate(dataStats?.lastUpdate)}</span>
          </span>
        </div>
      </div>
      {/* Center Section - Performance Stats */}
      <div className="flex items-center space-x-6">
        <div className="flex items-center space-x-2">
          <Icon name="Zap" size={14} className="text-breakthrough-orange" />
          <span className="text-text-secondary">
            Queries: <span className="font-medium text-primary">{dataStats?.queriesProcessed}</span>
          </span>
        </div>

        <div className="flex items-center space-x-2">
          <Icon name="BarChart3" size={14} className="text-accent" />
          <span className="text-text-secondary">
            Visualizations: <span className="font-medium text-primary">{dataStats?.visualizationsCreated}</span>
          </span>
        </div>

        <div className="flex items-center space-x-2">
          <Icon name="Users" size={14} className="text-research-blue" />
          <span className="text-text-secondary">
            Active Users: <span className="font-medium text-primary">127</span>
          </span>
        </div>
      </div>
      {/* Right Section - Time and Actions */}
      <div className="flex items-center space-x-4">
        <div className="flex items-center space-x-2">
          <Icon name="Clock" size={14} className="text-text-secondary" />
          <span className="font-mono text-primary">{formatTime(currentTime)}</span>
          <span className="text-text-secondary">UTC</span>
        </div>

        <div className="h-4 w-px bg-border"></div>

        <div className="flex items-center space-x-2">
          <Button
            variant="ghost"
            size="sm"
            className="h-6 px-2 text-text-secondary hover:text-primary"
          >
            <Icon name="Settings" size={12} />
          </Button>

          <Button
            variant="ghost"
            size="sm"
            className="h-6 px-2 text-text-secondary hover:text-primary"
          >
            <Icon name="HelpCircle" size={12} />
          </Button>

          <div className="relative group">
            <Button
              variant="ghost"
              size="sm"
              className="h-6 px-2 text-text-secondary hover:text-primary"
            >
              <Icon name="Bell" size={12} />
              <div className="absolute -top-1 -right-1 w-2 h-2 bg-accent rounded-full animate-pulse-gentle"></div>
            </Button>

            {/* Notification Dropdown */}
            <div className="absolute right-0 bottom-full mb-2 w-64 bg-popover border border-border rounded-lg shadow-lg opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-300 transform translate-y-2 group-hover:translate-y-0">
              <div className="p-3 border-b border-border">
                <h4 className="text-sm font-semibold text-primary">Recent Notifications</h4>
              </div>
              <div className="p-2 space-y-2 max-h-48 overflow-y-auto">
                <div className="flex items-start space-x-2 p-2 rounded hover:bg-muted/50">
                  <Icon name="Database" size={14} className="text-accent mt-0.5" />
                  <div>
                    <p className="text-xs text-primary">New data batch processed</p>
                    <p className="text-xs text-text-secondary">2 minutes ago</p>
                  </div>
                </div>
                <div className="flex items-start space-x-2 p-2 rounded hover:bg-muted/50">
                  <Icon name="AlertTriangle" size={14} className="text-warning mt-0.5" />
                  <div>
                    <p className="text-xs text-primary">Float #2847 offline</p>
                    <p className="text-xs text-text-secondary">15 minutes ago</p>
                  </div>
                </div>
                <div className="flex items-start space-x-2 p-2 rounded hover:bg-muted/50">
                  <Icon name="CheckCircle" size={14} className="text-success mt-0.5" />
                  <div>
                    <p className="text-xs text-primary">Visualization exported</p>
                    <p className="text-xs text-text-secondary">1 hour ago</p>
                  </div>
                </div>
              </div>
              <div className="p-2 border-t border-border">
                <Button variant="ghost" size="sm" fullWidth className="text-xs">
                  View All Notifications
                </Button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default StatusBar;