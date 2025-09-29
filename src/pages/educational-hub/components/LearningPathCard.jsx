import React from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const LearningPathCard = ({ path, onStart, className = '' }) => {
  const getDifficultyColor = (level) => {
    switch (level) {
      case 'Beginner':
        return 'text-success bg-success/10 border-success/20';
      case 'Intermediate':
        return 'text-warning bg-warning/10 border-warning/20';
      case 'Advanced':
        return 'text-error bg-error/10 border-error/20';
      default:
        return 'text-text-secondary bg-muted border-border';
    }
  };

  return (
    <div className={`bg-card border border-border rounded-xl p-6 hover:shadow-lg transition-all duration-300 group ${className}`}>
      <div className="flex items-start justify-between mb-4">
        <div className={`p-3 rounded-lg bg-gradient-to-br ${path?.gradient} shadow-md`}>
          <Icon name={path?.icon} size={24} className="text-white" />
        </div>
        <span className={`px-3 py-1 rounded-full text-xs font-medium border ${getDifficultyColor(path?.difficulty)}`}>
          {path?.difficulty}
        </span>
      </div>
      <h3 className="text-xl font-semibold text-primary mb-2 group-hover:text-accent transition-colors duration-200">
        {path?.title}
      </h3>
      <p className="text-text-secondary text-sm mb-4 line-clamp-3">
        {path?.description}
      </p>
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center space-x-4 text-xs text-text-secondary">
          <div className="flex items-center space-x-1">
            <Icon name="Clock" size={14} />
            <span>{path?.duration}</span>
          </div>
          <div className="flex items-center space-x-1">
            <Icon name="BookOpen" size={14} />
            <span>{path?.modules} modules</span>
          </div>
          <div className="flex items-center space-x-1">
            <Icon name="Users" size={14} />
            <span>{path?.enrolled}</span>
          </div>
        </div>
      </div>
      <div className="mb-4">
        <div className="flex items-center justify-between text-xs text-text-secondary mb-2">
          <span>Progress</span>
          <span>{path?.progress}%</span>
        </div>
        <div className="w-full bg-muted rounded-full h-2">
          <div 
            className="bg-accent rounded-full h-2 transition-all duration-500"
            style={{ width: `${path?.progress}%` }}
          />
        </div>
      </div>
      <div className="flex items-center justify-between">
        <div className="flex items-center space-x-2">
          {path?.badges?.map((badge, index) => (
            <div key={index} className="w-6 h-6 bg-accent/20 rounded-full flex items-center justify-center">
              <Icon name="Award" size={12} className="text-accent" />
            </div>
          ))}
          {path?.badges?.length > 0 && (
            <span className="text-xs text-text-secondary">
              {path?.badges?.length} badge{path?.badges?.length !== 1 ? 's' : ''}
            </span>
          )}
        </div>

        <Button
          variant={path?.progress > 0 ? "outline" : "default"}
          size="sm"
          onClick={() => onStart(path?.id)}
          className={path?.progress === 0 ? "bg-accent hover:bg-accent/90 text-accent-foreground" : ""}
        >
          {path?.progress > 0 ? 'Continue' : 'Start Learning'}
        </Button>
      </div>
    </div>
  );
};

export default LearningPathCard;