import React, { useState, useEffect } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import Icon from '../AppIcon';
import Button from './Button';

const Sidebar = ({ isCollapsed = false, onToggle, className = '' }) => {
  const [isMobileOpen, setIsMobileOpen] = useState(false);
  const [activeSubmenu, setActiveSubmenu] = useState(null);
  const location = useLocation();
  const navigate = useNavigate();

  const navigationItems = [
    {
      name: 'Dashboard',
      path: '/main-application-dashboard',
      icon: 'BarChart3',
      description: 'Overview & Analytics'
    },
    {
      name: 'Visualization Engine',
      path: '/visualization-engine',
      icon: 'Globe',
      description: '3D Ocean Mapping',
      submenu: [
        { name: '3D Globe View', path: '/visualization-engine/globe', icon: 'Globe' },
        { name: 'Data Layers', path: '/visualization-engine/layers', icon: 'Layers' },
        { name: 'Time Series', path: '/visualization-engine/timeline', icon: 'Clock' }
      ]
    },
    {
      name: 'Data Explorer',
      path: '/data-explorer',
      icon: 'Search',
      description: 'Query & Discover',
      submenu: [
        { name: 'ARGO Floats', path: '/data-explorer/argo', icon: 'Waves' },
        { name: 'Satellite Data', path: '/data-explorer/satellite', icon: 'Satellite' },
        { name: 'Climate Models', path: '/data-explorer/models', icon: 'TrendingUp' }
      ]
    },
    {
      name: 'Research Gallery',
      path: '/research-gallery',
      icon: 'BookOpen',
      description: 'Publications & Studies'
    },
    {
      name: 'Educational Hub',
      path: '/educational-hub',
      icon: 'GraduationCap',
      description: 'Learning Resources'
    }
  ];

  const quickActions = [
    { name: 'New Query', icon: 'Plus', action: 'newQuery' },
    { name: 'Save View', icon: 'Bookmark', action: 'saveView' },
    { name: 'Export Data', icon: 'Download', action: 'exportData' },
    { name: 'Share Insight', icon: 'Share', action: 'shareInsight' }
  ];

  const isActive = (path) => location?.pathname === path || location?.pathname?.startsWith(path + '/');
  const isSubmenuActive = (submenuItems) => submenuItems?.some(item => location?.pathname === item?.path);

  const handleNavigation = (path) => {
    navigate(path);
    setIsMobileOpen(false);
  };

  const handleSubmenuToggle = (itemName) => {
    setActiveSubmenu(activeSubmenu === itemName ? null : itemName);
  };

  const handleQuickAction = (action) => {
    console.log(`Quick action: ${action}`);
    // Implement quick action handlers
  };

  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth >= 1024) {
        setIsMobileOpen(false);
      }
    };

    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  return (
    <>
      {/* Mobile Overlay */}
      {isMobileOpen && (
        <div 
          className="lg:hidden fixed inset-0 bg-black/50 backdrop-blur-sm z-40"
          onClick={() => setIsMobileOpen(false)}
        />
      )}
      {/* Sidebar */}
      <aside 
        className={`
          fixed top-16 left-0 h-[calc(100vh-4rem)] bg-card border-r border-border z-50
          transition-all duration-300 ease-ocean
          ${isCollapsed ? 'w-16' : 'w-72'}
          ${isMobileOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'}
          ${className}
        `}
      >
        <div className="flex flex-col h-full">
          {/* Sidebar Header */}
          <div className="flex items-center justify-between p-4 border-b border-border">
            {!isCollapsed && (
              <div className="flex items-center space-x-3">
                <div className="w-8 h-8 bg-gradient-to-br from-accent to-research-blue rounded-lg flex items-center justify-center">
                  <Icon name="Waves" size={16} className="text-white" />
                </div>
                <div>
                  <h2 className="text-sm font-semibold text-primary">Ocean Data</h2>
                  <p className="text-xs text-text-secondary">Live Insights</p>
                </div>
              </div>
            )}
            
            <button
              onClick={onToggle}
              className="hidden lg:flex p-2 rounded-lg text-text-secondary hover:text-primary hover:bg-muted/50 transition-colors duration-200"
            >
              <Icon name={isCollapsed ? "ChevronRight" : "ChevronLeft"} size={16} />
            </button>
          </div>

          {/* Navigation */}
          <nav className="flex-1 overflow-y-auto py-4">
            <div className="space-y-1 px-3">
              {navigationItems?.map((item) => (
                <div key={item?.path}>
                  <button
                    onClick={() => {
                      if (item?.submenu) {
                        handleSubmenuToggle(item?.name);
                      } else {
                        handleNavigation(item?.path);
                      }
                    }}
                    className={`
                      flex items-center w-full px-3 py-2.5 rounded-lg text-sm font-medium
                      transition-all duration-300 group relative
                      ${isActive(item?.path) || isSubmenuActive(item?.submenu)
                        ? 'bg-accent/10 text-accent border border-accent/20 shadow-discovery'
                        : 'text-text-secondary hover:text-primary hover:bg-muted/50'
                      }
                    `}
                  >
                    <Icon 
                      name={item?.icon} 
                      size={18} 
                      className={`${isCollapsed ? 'mx-auto' : 'mr-3'} flex-shrink-0`} 
                    />
                    
                    {!isCollapsed && (
                      <>
                        <div className="flex-1 text-left">
                          <div className="font-medium">{item?.name}</div>
                          <div className="text-xs text-text-secondary/70 mt-0.5">
                            {item?.description}
                          </div>
                        </div>
                        
                        {item?.submenu && (
                          <Icon 
                            name="ChevronDown" 
                            size={16} 
                            className={`transition-transform duration-200 ${
                              activeSubmenu === item?.name ? 'rotate-180' : ''
                            }`}
                          />
                        )}
                      </>
                    )}

                    {/* Tooltip for collapsed state */}
                    {isCollapsed && (
                      <div className="absolute left-full ml-2 px-3 py-2 bg-popover border border-border rounded-lg shadow-lg opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-300 whitespace-nowrap z-50">
                        <div className="font-medium text-sm">{item?.name}</div>
                        <div className="text-xs text-text-secondary mt-0.5">{item?.description}</div>
                      </div>
                    )}
                  </button>

                  {/* Submenu */}
                  {item?.submenu && !isCollapsed && activeSubmenu === item?.name && (
                    <div className="mt-1 ml-6 space-y-1 border-l border-border/50 pl-4">
                      {item?.submenu?.map((subItem) => (
                        <button
                          key={subItem?.path}
                          onClick={() => handleNavigation(subItem?.path)}
                          className={`
                            flex items-center w-full px-3 py-2 rounded-lg text-sm
                            transition-all duration-200
                            ${isActive(subItem?.path)
                              ? 'bg-accent/5 text-accent' :'text-text-secondary hover:text-primary hover:bg-muted/30'
                            }
                          `}
                        >
                          <Icon name={subItem?.icon} size={16} className="mr-3 flex-shrink-0" />
                          <span>{subItem?.name}</span>
                        </button>
                      ))}
                    </div>
                  )}
                </div>
              ))}
            </div>
          </nav>

          {/* Quick Actions */}
          {!isCollapsed && (
            <div className="border-t border-border p-4">
              <h3 className="text-xs font-semibold text-text-secondary uppercase tracking-wider mb-3">
                Quick Actions
              </h3>
              <div className="grid grid-cols-2 gap-2">
                {quickActions?.map((action) => (
                  <button
                    key={action?.action}
                    onClick={() => handleQuickAction(action?.action)}
                    className="flex flex-col items-center p-3 rounded-lg text-text-secondary hover:text-primary hover:bg-muted/50 transition-all duration-200 group"
                  >
                    <Icon name={action?.icon} size={16} className="mb-1 group-hover:scale-110 transition-transform duration-200" />
                    <span className="text-xs font-medium">{action?.name}</span>
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* Status Indicator */}
          <div className={`border-t border-border p-4 ${isCollapsed ? 'px-2' : ''}`}>
            <div className={`flex items-center ${isCollapsed ? 'justify-center' : 'space-x-3'}`}>
              <div className="relative">
                <div className="w-3 h-3 bg-success rounded-full animate-pulse-gentle"></div>
                <div className="absolute inset-0 w-3 h-3 bg-success rounded-full animate-ping opacity-75"></div>
              </div>
              {!isCollapsed && (
                <div>
                  <p className="text-xs font-medium text-primary">System Online</p>
                  <p className="text-xs text-text-secondary">2.3M data points active</p>
                </div>
              )}
            </div>
          </div>
        </div>
      </aside>
      {/* Mobile Toggle Button */}
      <button
        onClick={() => setIsMobileOpen(true)}
        className="lg:hidden fixed top-20 left-4 z-40 p-2 bg-card border border-border rounded-lg shadow-md text-text-secondary hover:text-primary transition-colors duration-200"
      >
        <Icon name="Menu" size={20} />
      </button>
    </>
  );
};

export default Sidebar;