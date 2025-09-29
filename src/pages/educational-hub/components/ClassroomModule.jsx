import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';
import Image from '../../../components/AppImage';

const ClassroomModule = ({ module, onDownload, onPreview, className = '' }) => {
  const [isExpanded, setIsExpanded] = useState(false);

  const getGradeColor = (grade) => {
    switch (grade) {
      case 'Elementary':
        return 'text-success bg-success/10 border-success/20';
      case 'Middle School':
        return 'text-warning bg-warning/10 border-warning/20';
      case 'High School':
        return 'text-error bg-error/10 border-error/20';
      case 'College':
        return 'text-research-blue bg-research-blue/10 border-research-blue/20';
      default:
        return 'text-text-secondary bg-muted border-border';
    }
  };

  const getSubjectIcon = (subject) => {
    switch (subject) {
      case 'Ocean Science':
        return 'Waves';
      case 'Climate Studies':
        return 'Thermometer';
      case 'Data Analysis':
        return 'BarChart3';
      case 'Geography':
        return 'Globe';
      default:
        return 'BookOpen';
    }
  };

  return (
    <div className={`bg-card border border-border rounded-xl overflow-hidden hover:shadow-lg transition-all duration-300 ${className}`}>
      {/* Module Header */}
      <div className="relative h-48 overflow-hidden">
        <Image
          src={module.thumbnail}
          alt={module.title}
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
        
        <div className="absolute top-4 left-4 flex items-center space-x-2">
          <span className={`px-3 py-1 rounded-full text-xs font-medium border ${getGradeColor(module.gradeLevel)}`}>
            {module.gradeLevel}
          </span>
          <span className="px-3 py-1 rounded-full text-xs font-medium bg-black/30 text-white border border-white/20">
            {module.subject}
          </span>
        </div>

        <div className="absolute bottom-4 left-4 right-4">
          <h3 className="text-xl font-semibold text-white mb-2">{module.title}</h3>
          <div className="flex items-center space-x-4 text-white/80 text-sm">
            <div className="flex items-center space-x-1">
              <Icon name="Clock" size={14} />
              <span>{module.duration}</span>
            </div>
            <div className="flex items-center space-x-1">
              <Icon name="Users" size={14} />
              <span>{module.students} students</span>
            </div>
            <div className="flex items-center space-x-1">
              <Icon name="Download" size={14} />
              <span>{module.downloads}</span>
            </div>
          </div>
        </div>
      </div>
      {/* Module Content */}
      <div className="p-6">
        <p className="text-text-secondary text-sm mb-4 line-clamp-2">
          {module.description}
        </p>

        {/* Learning Objectives */}
        <div className="mb-4">
          <h4 className="text-sm font-semibold text-primary mb-2 flex items-center">
            <Icon name="Target" size={16} className="mr-2" />
            Learning Objectives
          </h4>
          <ul className="space-y-1">
            {module.objectives?.slice(0, isExpanded ? undefined : 2)?.map((objective, index) => (
              <li key={index} className="text-xs text-text-secondary flex items-start">
                <Icon name="CheckCircle" size={12} className="mr-2 mt-0.5 text-success flex-shrink-0" />
                {objective}
              </li>
            ))}
          </ul>
          {module.objectives?.length > 2 && (
            <button
              onClick={() => setIsExpanded(!isExpanded)}
              className="text-xs text-accent hover:text-accent/80 mt-2 flex items-center"
            >
              {isExpanded ? 'Show less' : `Show ${module.objectives?.length - 2} more`}
              <Icon name={isExpanded ? "ChevronUp" : "ChevronDown"} size={12} className="ml-1" />
            </button>
          )}
        </div>

        {/* Materials Included */}
        <div className="mb-6">
          <h4 className="text-sm font-semibold text-primary mb-3 flex items-center">
            <Icon name="Package" size={16} className="mr-2" />
            Materials Included
          </h4>
          <div className="grid grid-cols-2 gap-2">
            {module.materials?.map((material, index) => (
              <div key={index} className="flex items-center space-x-2 text-xs text-text-secondary">
                <Icon name={material?.icon} size={12} className="text-accent" />
                <span>{material?.name}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Standards Alignment */}
        <div className="mb-6">
          <h4 className="text-sm font-semibold text-primary mb-2 flex items-center">
            <Icon name="Award" size={16} className="mr-2" />
            Standards Alignment
          </h4>
          <div className="flex flex-wrap gap-2">
            {module.standards?.map((standard, index) => (
              <span key={index} className="px-2 py-1 bg-muted text-xs text-text-secondary rounded-md">
                {standard}
              </span>
            ))}
          </div>
        </div>

        {/* Action Buttons */}
        <div className="flex items-center justify-between pt-4 border-t border-border">
          <div className="flex items-center space-x-2">
            <Button
              variant="outline"
              size="sm"
              onClick={() => onPreview(module.id)}
              iconName="Eye"
              iconPosition="left"
            >
              Preview
            </Button>
            <Button
              variant="default"
              size="sm"
              onClick={() => onDownload(module.id)}
              iconName="Download"
              iconPosition="left"
              className="bg-accent hover:bg-accent/90 text-accent-foreground"
            >
              Download
            </Button>
          </div>

          <div className="flex items-center space-x-1">
            {[1, 2, 3, 4, 5]?.map((star) => (
              <Icon
                key={star}
                name="Star"
                size={14}
                className={star <= module.rating ? "text-warning fill-current" : "text-muted"}
              />
            ))}
            <span className="text-xs text-text-secondary ml-2">({module.reviews})</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ClassroomModule;