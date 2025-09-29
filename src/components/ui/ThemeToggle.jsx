import React from 'react';
import { useTheme } from '../../contexts/ThemeContext';
import Icon from '../AppIcon';

const ThemeToggle = ({ className = '', size = 'default', showAccessibility = true }) => {
  const { theme, toggleTheme, isDark, accessibilityMode, toggleAccessibilityMode } = useTheme();

  const sizeClasses = {
    sm: 'w-8 h-8',
    default: 'w-10 h-10',
    lg: 'w-12 h-12'
  };

  const iconSizes = {
    sm: 16,
    default: 20,
    lg: 24
  };

  return (
    <div className={`flex items-center space-x-2 ${className}`}>
      {/* Theme Toggle Button */}
      <button
        onClick={toggleTheme}
        className={`
          ${sizeClasses[size]}
          relative overflow-hidden
          rounded-lg
          bg-muted/50 hover:bg-muted
          border border-border
          flex items-center justify-center
          transition-all duration-300 ease-in-out
          hover:scale-105 active:scale-95
          group
        `}
        aria-label={`Switch to ${isDark ? 'light' : 'dark'} mode`}
        title={`Switch to ${isDark ? 'light' : 'dark'} mode`}
      >
      {/* Sun Icon */}
      <div
        className={`
          absolute inset-0 flex items-center justify-center
          transition-all duration-500 ease-in-out
          ${isDark 
            ? 'opacity-0 rotate-180 scale-0' 
            : 'opacity-100 rotate-0 scale-100'
          }
        `}
      >
        <Icon 
          name="Sun" 
          size={iconSizes[size]} 
          className="text-warning group-hover:text-warning/80 transition-colors duration-200" 
        />
      </div>

      {/* Moon Icon */}
      <div
        className={`
          absolute inset-0 flex items-center justify-center
          transition-all duration-500 ease-in-out
          ${isDark 
            ? 'opacity-100 rotate-0 scale-100' 
            : 'opacity-0 -rotate-180 scale-0'
          }
        `}
      >
        <Icon 
          name="Moon" 
          size={iconSizes[size]} 
          className="text-accent group-hover:text-accent/80 transition-colors duration-200" 
        />
      </div>

      {/* Animated background glow */}
      <div
        className={`
          absolute inset-0 rounded-lg
          transition-all duration-500 ease-in-out
          ${isDark 
            ? 'bg-accent/10 shadow-discovery' 
            : 'bg-warning/10 shadow-sm'
          }
          opacity-0 group-hover:opacity-100
        `}
      />

      {/* Ripple effect on click */}
      <div
        className={`
          absolute inset-0 rounded-lg
          transition-all duration-300 ease-in-out
          ${isDark 
            ? 'bg-accent/20' 
            : 'bg-warning/20'
          }
          scale-0 group-active:scale-100
          opacity-0 group-active:opacity-100
        `}
      />
    </button>

    {/* Accessibility Toggle Button */}
    {showAccessibility && (
      <button
        onClick={toggleAccessibilityMode}
        className={`
          ${sizeClasses[size]}
          relative overflow-hidden
          rounded-lg
          ${accessibilityMode 
            ? 'bg-accent/20 border-accent' 
            : 'bg-muted/50 border-border'
          }
          hover:bg-muted
          border
          flex items-center justify-center
          transition-all duration-300 ease-in-out
          hover:scale-105 active:scale-95
          group
        `}
        aria-label={`${accessibilityMode ? 'Disable' : 'Enable'} high contrast accessibility mode`}
        title={`${accessibilityMode ? 'Disable' : 'Enable'} high contrast accessibility mode`}
      >
        {/* Accessibility Icon */}
        <div className="absolute inset-0 flex items-center justify-center">
          <Icon 
            name="Eye" 
            size={iconSizes[size]} 
            className={`transition-colors duration-200 ${
              accessibilityMode 
                ? 'text-accent group-hover:text-accent/80' 
                : 'text-muted-foreground group-hover:text-foreground'
            }`} 
          />
        </div>

        {/* Animated background glow */}
        <div
          className={`
            absolute inset-0 rounded-lg
            transition-all duration-500 ease-in-out
            ${accessibilityMode 
              ? 'bg-accent/10 shadow-discovery' 
              : 'bg-muted/10'
            }
            opacity-0 group-hover:opacity-100
          `}
        />

        {/* Ripple effect on click */}
        <div
          className={`
            absolute inset-0 rounded-lg
            transition-all duration-300 ease-in-out
            ${accessibilityMode 
              ? 'bg-accent/20' 
              : 'bg-muted/20'
            }
            scale-0 group-active:scale-100
            opacity-0 group-active:opacity-100
          `}
        />
      </button>
    )}
  </div>
  );
};

export default ThemeToggle;
