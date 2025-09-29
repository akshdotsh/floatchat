import React, { useState, useEffect } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import Icon from '../AppIcon';
import Button from './Button';
import ThemeToggle from './ThemeToggle';
import { useAuth } from '../../contexts/AuthContext';

const Header = ({ className = '' }) => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();
  const { user, loading, signOut } = useAuth();

  const getDisplayName = () => {
    const meta = user?.user_metadata || {};
    return (
      meta.full_name ||
      meta.name ||
      meta.displayName ||
      (user?.email ? user.email.split('@')[0] : '')
    );
  };

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 10);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navigationItems = [
    { name: 'Dashboard', path: '/main-application-dashboard', icon: 'BarChart3' },
    { name: 'Visualization', path: '/visualization-engine', icon: 'Globe' },
    { name: 'Data Explorer', path: '/data-explorer', icon: 'Search' },
    { name: 'Research', path: '/research-gallery', icon: 'BookOpen' },
    { name: 'Education', path: '/educational-hub', icon: 'GraduationCap' }
  ];

  const secondaryItems = [
    { name: 'Settings', path: '/settings', icon: 'Settings' },
    { name: 'Help', path: '/help', icon: 'HelpCircle' },
    { name: 'Profile', path: '/profile', icon: 'User' }
  ];

  const isActive = (path) => location?.pathname === path;

  const handleNavigation = (path) => {
    navigate(path);
    setIsMobileMenuOpen(false);
  };

  const toggleMobileMenu = () => {
    setIsMobileMenuOpen(!isMobileMenuOpen);
  };

  return (
    <header 
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled 
          ? 'bg-background/95 backdrop-blur-md border-b border-border shadow-sm' 
          : 'bg-background/80 backdrop-blur-sm'
      } ${className}`}
    >
      <div className="w-full">
        <div className="flex items-center justify-between h-16 px-6">
          {/* Logo */}
          <div className="flex items-center space-x-3">
            <div className="relative">
              <div className="w-10 h-10 bg-gradient-to-br from-primary to-ocean-surface rounded-lg flex items-center justify-center shadow-ocean">
                <svg 
                  width="24" 
                  height="24" 
                  viewBox="0 0 24 24" 
                  fill="none" 
                  className="text-white"
                >
                  <path 
                    d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-1 17.93c-3.94-.49-7-3.85-7-7.93 0-.62.08-1.21.21-1.79L9 15v1c0 1.1.9 2 2 2v1.93zm6.9-2.54c-.26-.81-1-1.39-1.9-1.39h-1v-3c0-.55-.45-1-1-1H8v-2h2c.55 0 1-.45 1-1V7h2c1.1 0 2-.9 2-2v-.41c2.93 1.19 5 4.06 5 7.41 0 2.08-.8 3.97-2.1 5.39z" 
                    fill="currentColor"
                  />
                  <circle cx="12" cy="12" r="2" fill="var(--color-discovery-teal)" className="animate-pulse-gentle" />
                </svg>
              </div>
              <div className="absolute -bottom-1 -right-1 w-4 h-4 bg-discovery-teal rounded-full animate-pulse-gentle"></div>
            </div>
            <div className="flex flex-col">
              <span className="text-xl font-bold text-primary font-inter">FloatChat</span>
              <span className="text-xs text-text-secondary font-inter">Ocean Intelligence</span>
            </div>
          </div>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center space-x-1">
            {navigationItems?.map((item) => (
              <button
                key={item?.path}
                onClick={() => handleNavigation(item?.path)}
                className={`flex items-center space-x-2 px-4 py-2 rounded-lg text-sm font-medium transition-all duration-300 ${
                  isActive(item?.path)
                    ? 'bg-accent/10 text-accent border border-accent/20 shadow-discovery'
                    : 'text-text-secondary hover:text-primary hover:bg-muted/50'
                }`}
              >
                <Icon name={item?.icon} size={16} />
                <span>{item?.name}</span>
              </button>
            ))}
            
            {/* More Menu */}
            <div className="relative group">
              <button className="flex items-center space-x-2 px-4 py-2 rounded-lg text-sm font-medium text-text-secondary hover:text-primary hover:bg-muted/50 transition-all duration-300">
                <Icon name="MoreHorizontal" size={16} />
                <span>More</span>
              </button>
              
              <div className="absolute right-0 top-full mt-2 w-48 bg-popover border border-border rounded-lg shadow-lg opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-300 transform translate-y-2 group-hover:translate-y-0">
                <div className="py-2">
                  {secondaryItems?.map((item) => (
                    <button
                      key={item?.path}
                      onClick={() => handleNavigation(item?.path)}
                      className="flex items-center space-x-3 w-full px-4 py-2 text-sm text-text-secondary hover:text-primary hover:bg-muted/50 transition-colors duration-200"
                    >
                      <Icon name={item?.icon} size={16} />
                      <span>{item?.name}</span>
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </nav>

          {/* CTA Button / User Menu */}
          <div className="hidden lg:flex items-center space-x-4">
            <ThemeToggle size="sm" />
            {!loading && !user && (
              <>
                <Button 
                  variant="outline" 
                  size="sm"
                  onClick={() => handleNavigation('/login')}
                >
                  Sign In
                </Button>
                <Button 
                  variant="default" 
                  size="sm"
                  className="bg-accent hover:bg-accent/90 text-accent-foreground shadow-discovery"
                  onClick={() => handleNavigation('/signup')}
                >
                  Start Exploring
                </Button>
              </>
            )}
            {!loading && user && (
              <>
                <div className="flex items-center space-x-2 max-w-[180px]">
                  <div className="w-6 h-6 rounded-full bg-accent flex items-center justify-center text-[10px] text-accent-foreground">
                    <Icon name="User" size={12} />
                  </div>
                  <span className="text-sm text-text-secondary truncate">{getDisplayName()}</span>
                </div>
                <Button 
                  variant="outline" 
                  size="sm"
                  onClick={async () => { await signOut(); handleNavigation('/'); }}
                >
                  Sign Out
                </Button>
              </>
            )}
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={toggleMobileMenu}
            className="lg:hidden p-2 rounded-lg text-text-secondary hover:text-primary hover:bg-muted/50 transition-colors duration-200"
          >
            <Icon name={isMobileMenuOpen ? "X" : "Menu"} size={24} />
          </button>
        </div>

        {/* Mobile Menu */}
        {isMobileMenuOpen && (
          <div className="lg:hidden bg-background/95 backdrop-blur-md border-t border-border">
            <div className="px-6 py-4 space-y-2">
              {navigationItems?.map((item) => (
                <button
                  key={item?.path}
                  onClick={() => handleNavigation(item?.path)}
                  className={`flex items-center space-x-3 w-full px-4 py-3 rounded-lg text-sm font-medium transition-all duration-300 ${
                    isActive(item?.path)
                      ? 'bg-accent/10 text-accent border border-accent/20' :'text-text-secondary hover:text-primary hover:bg-muted/50'
                  }`}
                >
                  <Icon name={item?.icon} size={18} />
                  <span>{item?.name}</span>
                </button>
              ))}
              
              <div className="border-t border-border pt-4 mt-4">
                {secondaryItems?.map((item) => (
                  <button
                    key={item?.path}
                    onClick={() => handleNavigation(item?.path)}
                    className="flex items-center space-x-3 w-full px-4 py-3 rounded-lg text-sm font-medium text-text-secondary hover:text-primary hover:bg-muted/50 transition-colors duration-200"
                  >
                    <Icon name={item?.icon} size={18} />
                    <span>{item?.name}</span>
                  </button>
                ))}
              </div>
              
              <div className="border-t border-border pt-4 mt-4 space-y-2">
                <div className="flex justify-center">
                  <ThemeToggle size="sm" />
                </div>
                {!loading && !user && (
                  <>
                    <Button 
                      variant="outline" 
                      fullWidth
                      onClick={() => handleNavigation('/login')}
                    >
                      Sign In
                    </Button>
                    <Button 
                      variant="default" 
                      fullWidth
                      className="bg-accent hover:bg-accent/90 text-accent-foreground"
                      onClick={() => handleNavigation('/signup')}
                    >
                      Start Exploring
                    </Button>
                  </>
                )}
                {!loading && user && (
                  <>
                    <div className="flex items-center justify-between px-3 py-2 rounded-lg bg-muted/50">
                      <div className="flex items-center space-x-2 min-w-0">
                        <div className="w-6 h-6 rounded-full bg-accent flex items-center justify-center text-[10px] text-accent-foreground">
                          <Icon name="User" size={12} />
                        </div>
                        <span className="text-sm text-text-secondary truncate">{getDisplayName()}</span>
                      </div>
                    </div>
                    <Button 
                      variant="outline" 
                      fullWidth
                      onClick={async () => { await signOut(); handleNavigation('/'); }}
                    >
                      Sign Out
                    </Button>
                  </>
                )}
              </div>
            </div>
          </div>
        )}
      </div>
    </header>
  );
};

export default Header;