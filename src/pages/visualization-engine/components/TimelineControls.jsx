import React, { useState, useEffect } from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const TimelineControls = ({ onTimeChange, currentTime, isPlaying, onPlayPause }) => {
  const [selectedYear, setSelectedYear] = useState(2024);
  const [selectedMonth, setSelectedMonth] = useState(8);
  const [playbackSpeed, setPlaybackSpeed] = useState(1);

  const years = Array.from({ length: 25 }, (_, i) => 2000 + i);
  const months = [
    'Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun',
    'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'
  ];

  const speedOptions = [
    { value: 0.5, label: '0.5x' },
    { value: 1, label: '1x' },
    { value: 2, label: '2x' },
    { value: 4, label: '4x' }
  ];

  useEffect(() => {
    let interval;
    if (isPlaying) {
      interval = setInterval(() => {
        setSelectedMonth(prev => {
          const newMonth = prev + 1;
          if (newMonth > 11) {
            setSelectedYear(prevYear => prevYear + 1);
            return 0;
          }
          return newMonth;
        });
      }, 1000 / playbackSpeed);
    }
    return () => clearInterval(interval);
  }, [isPlaying, playbackSpeed]);

  const handleTimelineClick = (event) => {
    const rect = event?.currentTarget?.getBoundingClientRect();
    const x = event?.clientX - rect?.left;
    const percentage = x / rect?.width;
    const totalMonths = years?.length * 12;
    const targetMonth = Math.floor(percentage * totalMonths);
    
    const newYear = Math.floor(targetMonth / 12) + 2000;
    const newMonth = targetMonth % 12;
    
    setSelectedYear(newYear);
    setSelectedMonth(newMonth);
    onTimeChange({ year: newYear, month: newMonth });
  };

  const getCurrentProgress = () => {
    const totalMonths = years?.length * 12;
    const currentMonths = (selectedYear - 2000) * 12 + selectedMonth;
    return (currentMonths / totalMonths) * 100;
  };

  return (
    <div className="bg-card border-t border-border p-4">
      {/* Timeline Header */}
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center space-x-3">
          <Icon name="Clock" size={20} className="text-accent" />
          <div>
            <h3 className="text-sm font-semibold text-primary">Temporal Controls</h3>
            <p className="text-xs text-text-secondary">
              {months?.[selectedMonth]} {selectedYear}
            </p>
          </div>
        </div>
        
        <div className="flex items-center space-x-2">
          {speedOptions?.map((option) => (
            <button
              key={option?.value}
              onClick={() => setPlaybackSpeed(option?.value)}
              className={`px-2 py-1 rounded text-xs font-medium transition-colors duration-200 ${
                playbackSpeed === option?.value
                  ? 'bg-accent text-accent-foreground'
                  : 'text-text-secondary hover:text-primary hover:bg-muted/50'
              }`}
            >
              {option?.label}
            </button>
          ))}
        </div>
      </div>
      {/* Timeline Visualization */}
      <div className="mb-4">
        <div 
          className="relative h-12 bg-muted rounded-lg cursor-pointer overflow-hidden"
          onClick={handleTimelineClick}
        >
          {/* Background gradient */}
          <div className="absolute inset-0 bg-gradient-to-r from-blue-500/20 via-accent/30 to-orange-500/20"></div>
          
          {/* Data density indicators */}
          <div className="absolute inset-0 flex">
            {Array.from({ length: 50 }, (_, i) => (
              <div
                key={i}
                className="flex-1 border-r border-border/30 last:border-r-0"
                style={{
                  height: `${Math.random() * 60 + 40}%`,
                  backgroundColor: `rgba(100, 255, 218, ${Math.random() * 0.3 + 0.1})`,
                  alignSelf: 'flex-end'
                }}
              />
            ))}
          </div>
          
          {/* Progress indicator */}
          <div 
            className="absolute top-0 bottom-0 w-1 bg-accent shadow-lg transition-all duration-300"
            style={{ left: `${getCurrentProgress()}%` }}
          >
            <div className="absolute -top-2 -left-2 w-5 h-5 bg-accent rounded-full shadow-lg animate-pulse-gentle">
              <div className="absolute inset-1 bg-white rounded-full"></div>
            </div>
          </div>
          
          {/* Year markers */}
          <div className="absolute bottom-0 left-0 right-0 flex justify-between px-2 pb-1">
            {[2000, 2005, 2010, 2015, 2020, 2024]?.map((year) => (
              <span key={year} className="text-xs text-text-secondary font-medium">
                {year}
              </span>
            ))}
          </div>
        </div>
      </div>
      {/* Playback Controls */}
      <div className="flex items-center justify-between">
        <div className="flex items-center space-x-2">
          <Button
            variant="outline"
            size="sm"
            onClick={() => {
              if (selectedMonth === 0) {
                setSelectedYear(prev => Math.max(2000, prev - 1));
                setSelectedMonth(11);
              } else {
                setSelectedMonth(prev => prev - 1);
              }
            }}
            disabled={selectedYear === 2000 && selectedMonth === 0}
          >
            <Icon name="SkipBack" size={16} />
          </Button>
          
          <Button
            variant={isPlaying ? "default" : "outline"}
            size="sm"
            onClick={onPlayPause}
            className={isPlaying ? "bg-accent hover:bg-accent/90 text-accent-foreground" : ""}
          >
            <Icon name={isPlaying ? "Pause" : "Play"} size={16} />
          </Button>
          
          <Button
            variant="outline"
            size="sm"
            onClick={() => {
              if (selectedMonth === 11) {
                setSelectedYear(prev => Math.min(2024, prev + 1));
                setSelectedMonth(0);
              } else {
                setSelectedMonth(prev => prev + 1);
              }
            }}
            disabled={selectedYear === 2024 && selectedMonth === 11}
          >
            <Icon name="SkipForward" size={16} />
          </Button>
        </div>

        <div className="flex items-center space-x-4">
          {/* Data Statistics */}
          <div className="text-xs text-text-secondary">
            <span className="font-medium">Active Floats:</span> 3,847
          </div>
          <div className="text-xs text-text-secondary">
            <span className="font-medium">Data Points:</span> 2.3M
          </div>
          
          {/* Export Options */}
          <div className="flex items-center space-x-1">
            <Button variant="ghost" size="sm" iconName="Camera">
              Snapshot
            </Button>
            <Button variant="ghost" size="sm" iconName="Film">
              Animation
            </Button>
          </div>
        </div>
      </div>
      {/* Season Indicators */}
      <div className="mt-4 flex items-center justify-center space-x-6">
        {[
          { season: 'Spring', months: [2, 3, 4], icon: 'Leaf', color: 'text-green-500' },
          { season: 'Summer', months: [5, 6, 7], icon: 'Sun', color: 'text-yellow-500' },
          { season: 'Autumn', months: [8, 9, 10], icon: 'Leaf', color: 'text-orange-500' },
          { season: 'Winter', months: [11, 0, 1], icon: 'Snowflake', color: 'text-blue-500' }
        ]?.map((season) => (
          <div
            key={season?.season}
            className={`flex items-center space-x-2 px-3 py-1 rounded-full transition-all duration-200 ${
              season?.months?.includes(selectedMonth)
                ? 'bg-muted text-primary' :'text-text-secondary'
            }`}
          >
            <Icon name={season?.icon} size={14} className={season?.color} />
            <span className="text-xs font-medium">{season?.season}</span>
          </div>
        ))}
      </div>
    </div>
  );
};

export default TimelineControls;