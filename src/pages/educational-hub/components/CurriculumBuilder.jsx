import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';
import Input from '../../../components/ui/Input';
import Select from '../../../components/ui/Select';

const CurriculumBuilder = ({ onSave, className = '' }) => {
  const [curriculum, setCurriculum] = useState({
    title: '',
    description: '',
    gradeLevel: '',
    duration: '',
    modules: []
  });

  const [newModule, setNewModule] = useState({
    title: '',
    type: '',
    dataset: '',
    activities: []
  });

  const gradeOptions = [
    { value: 'elementary', label: 'Elementary (K-5)' },
    { value: 'middle', label: 'Middle School (6-8)' },
    { value: 'high', label: 'High School (9-12)' },
    { value: 'college', label: 'College/University' }
  ];

  const moduleTypes = [
    { value: 'interactive', label: 'Interactive Tutorial' },
    { value: 'data-exploration', label: 'Data Exploration' },
    { value: 'visualization', label: 'Visualization Exercise' },
    { value: 'assessment', label: 'Assessment' }
  ];

  const availableDatasets = [
    { value: 'temperature', label: 'Ocean Temperature Data' },
    { value: 'salinity', label: 'Salinity Measurements' },
    { value: 'currents', label: 'Ocean Currents' },
    { value: 'climate', label: 'Climate Indicators' }
  ];

  const handleAddModule = () => {
    if (newModule?.title && newModule?.type) {
      setCurriculum(prev => ({
        ...prev,
        modules: [...prev?.modules, { ...newModule, id: Date.now() }]
      }));
      setNewModule({ title: '', type: '', dataset: '', activities: [] });
    }
  };

  const handleRemoveModule = (moduleId) => {
    setCurriculum(prev => ({
      ...prev,
      modules: prev?.modules?.filter(module => module.id !== moduleId)
    }));
  };

  const handleSaveCurriculum = () => {
    if (curriculum?.title && curriculum?.modules?.length > 0) {
      onSave(curriculum);
    }
  };

  return (
    <div className={`bg-card border border-border rounded-xl p-6 ${className}`}>
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center space-x-3">
          <div className="p-2 bg-accent/10 rounded-lg">
            <Icon name="BookOpen" size={20} className="text-accent" />
          </div>
          <h3 className="text-xl font-semibold text-primary">Curriculum Builder</h3>
        </div>
        <Button
          variant="default"
          size="sm"
          onClick={handleSaveCurriculum}
          disabled={!curriculum?.title || curriculum?.modules?.length === 0}
          className="bg-accent hover:bg-accent/90 text-accent-foreground"
        >
          Save Curriculum
        </Button>
      </div>
      <div className="space-y-6">
        {/* Basic Information */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <Input
            label="Curriculum Title"
            type="text"
            placeholder="Enter curriculum title"
            value={curriculum?.title}
            onChange={(e) => setCurriculum(prev => ({ ...prev, title: e?.target?.value }))}
            required
          />
          <Select
            label="Grade Level"
            options={gradeOptions}
            value={curriculum?.gradeLevel}
            onChange={(value) => setCurriculum(prev => ({ ...prev, gradeLevel: value }))}
            placeholder="Select grade level"
          />
        </div>

        <Input
          label="Description"
          type="text"
          placeholder="Brief description of the curriculum"
          value={curriculum?.description}
          onChange={(e) => setCurriculum(prev => ({ ...prev, description: e?.target?.value }))}
        />

        <Input
          label="Duration"
          type="text"
          placeholder="e.g., 4 weeks, 8 lessons"
          value={curriculum?.duration}
          onChange={(e) => setCurriculum(prev => ({ ...prev, duration: e?.target?.value }))}
        />

        {/* Module Builder */}
        <div className="border-t border-border pt-6">
          <h4 className="text-lg font-semibold text-primary mb-4">Add Learning Modules</h4>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-4">
            <Input
              label="Module Title"
              type="text"
              placeholder="Enter module title"
              value={newModule?.title}
              onChange={(e) => setNewModule(prev => ({ ...prev, title: e?.target?.value }))}
            />
            <Select
              label="Module Type"
              options={moduleTypes}
              value={newModule?.type}
              onChange={(value) => setNewModule(prev => ({ ...prev, type: value }))}
              placeholder="Select type"
            />
            <Select
              label="Dataset"
              options={availableDatasets}
              value={newModule?.dataset}
              onChange={(value) => setNewModule(prev => ({ ...prev, dataset: value }))}
              placeholder="Select dataset"
            />
          </div>

          <Button
            variant="outline"
            size="sm"
            onClick={handleAddModule}
            disabled={!newModule?.title || !newModule?.type}
            iconName="Plus"
            iconPosition="left"
          >
            Add Module
          </Button>
        </div>

        {/* Module List */}
        {curriculum?.modules?.length > 0 && (
          <div className="border-t border-border pt-6">
            <h4 className="text-lg font-semibold text-primary mb-4">
              Curriculum Modules ({curriculum?.modules?.length})
            </h4>
            
            <div className="space-y-3">
              {curriculum?.modules?.map((module, index) => (
                <div key={module.id} className="flex items-center justify-between p-4 bg-muted/30 rounded-lg">
                  <div className="flex items-center space-x-4">
                    <div className="w-8 h-8 bg-accent/20 rounded-full flex items-center justify-center text-sm font-medium text-accent">
                      {index + 1}
                    </div>
                    <div>
                      <h5 className="font-medium text-primary">{module.title}</h5>
                      <div className="flex items-center space-x-4 text-xs text-text-secondary mt-1">
                        <span className="capitalize">{module.type?.replace('-', ' ')}</span>
                        {module.dataset && <span>• {availableDatasets?.find(d => d?.value === module.dataset)?.label}</span>}
                      </div>
                    </div>
                  </div>
                  
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => handleRemoveModule(module.id)}
                    iconName="Trash2"
                    className="text-error hover:text-error hover:bg-error/10"
                  />
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Preview */}
        {curriculum?.title && curriculum?.modules?.length > 0 && (
          <div className="border-t border-border pt-6">
            <h4 className="text-lg font-semibold text-primary mb-4">Curriculum Preview</h4>
            <div className="bg-muted/20 rounded-lg p-4">
              <h5 className="font-semibold text-primary mb-2">{curriculum?.title}</h5>
              {curriculum?.description && (
                <p className="text-text-secondary text-sm mb-3">{curriculum?.description}</p>
              )}
              <div className="flex items-center space-x-4 text-xs text-text-secondary">
                {curriculum?.gradeLevel && <span>Grade: {gradeOptions?.find(g => g?.value === curriculum?.gradeLevel)?.label}</span>}
                {curriculum?.duration && <span>• Duration: {curriculum?.duration}</span>}
                <span>• {curriculum?.modules?.length} module{curriculum?.modules?.length !== 1 ? 's' : ''}</span>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default CurriculumBuilder;