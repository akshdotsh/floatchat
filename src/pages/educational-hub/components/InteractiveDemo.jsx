import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';

const InteractiveDemo = ({ demo, onComplete, className = '' }) => {
  const [currentStep, setCurrentStep] = useState(0);
  const [userAnswers, setUserAnswers] = useState({});
  const [showExplanation, setShowExplanation] = useState(false);

  // Mock temperature data for demonstration
  const temperatureData = [
    { month: 'Jan', surface: 15.2, depth100: 12.8, depth500: 8.4 },
    { month: 'Feb', surface: 15.8, depth100: 13.1, depth500: 8.6 },
    { month: 'Mar', surface: 17.2, depth100: 13.9, depth500: 9.1 },
    { month: 'Apr', surface: 19.5, depth100: 15.2, depth500: 9.8 },
    { month: 'May', surface: 22.1, depth100: 17.1, depth500: 10.5 },
    { month: 'Jun', surface: 24.8, depth100: 19.2, depth500: 11.2 },
    { month: 'Jul', surface: 26.5, depth100: 21.1, depth500: 11.8 },
    { month: 'Aug', surface: 26.9, depth100: 21.8, depth500: 12.1 },
    { month: 'Sep', surface: 25.2, depth100: 20.5, depth500: 11.9 },
    { month: 'Oct', surface: 22.8, depth100: 18.9, depth500: 11.4 },
    { month: 'Nov', surface: 19.1, depth100: 16.2, depth500: 10.7 },
    { month: 'Dec', surface: 16.5, depth100: 14.1, depth500: 9.2 }
  ];

  const handleAnswer = (questionId, answer) => {
    setUserAnswers(prev => ({ ...prev, [questionId]: answer }));
  };

  const handleNextStep = () => {
    if (currentStep < demo?.steps?.length - 1) {
      setCurrentStep(currentStep + 1);
      setShowExplanation(false);
    } else {
      onComplete(demo?.id, userAnswers);
    }
  };

  const handlePrevStep = () => {
    if (currentStep > 0) {
      setCurrentStep(currentStep - 1);
      setShowExplanation(false);
    }
  };

  const currentStepData = demo?.steps?.[currentStep];
  const progress = ((currentStep + 1) / demo?.steps?.length) * 100;

  return (
    <div className={`bg-card border border-border rounded-xl overflow-hidden ${className}`}>
      {/* Header */}
      <div className="bg-gradient-to-r from-accent/10 to-research-blue/10 p-6 border-b border-border">
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center space-x-3">
            <div className="p-2 bg-accent/20 rounded-lg">
              <Icon name={demo?.icon} size={20} className="text-accent" />
            </div>
            <div>
              <h3 className="text-xl font-semibold text-primary">{demo?.title}</h3>
              <p className="text-text-secondary text-sm">{demo?.description}</p>
            </div>
          </div>
          <div className="text-right">
            <div className="text-sm font-medium text-primary">
              Step {currentStep + 1} of {demo?.steps?.length}
            </div>
            <div className="text-xs text-text-secondary">{demo?.estimatedTime}</div>
          </div>
        </div>

        {/* Progress Bar */}
        <div className="w-full bg-muted rounded-full h-2">
          <div 
            className="bg-accent rounded-full h-2 transition-all duration-500"
            style={{ width: `${progress}%` }}
          />
        </div>
      </div>
      {/* Content */}
      <div className="p-6">
        <div className="mb-6">
          <h4 className="text-lg font-semibold text-primary mb-3">{currentStepData?.title}</h4>
          <p className="text-text-secondary mb-4">{currentStepData?.instruction}</p>

          {/* Interactive Content */}
          {currentStepData?.type === 'chart' && (
            <div className="bg-muted/20 rounded-lg p-4 mb-4">
              <h5 className="text-sm font-semibold text-primary mb-3">Ocean Temperature by Depth</h5>
              <div className="h-64">
                <ResponsiveContainer width="100%" height="100%">
                  <LineChart data={temperatureData}>
                    <CartesianGrid strokeDasharray="3 3" stroke="var(--color-border)" />
                    <XAxis 
                      dataKey="month" 
                      stroke="var(--color-text-secondary)"
                      fontSize={12}
                    />
                    <YAxis 
                      stroke="var(--color-text-secondary)"
                      fontSize={12}
                      label={{ value: 'Temperature (°C)', angle: -90, position: 'insideLeft' }}
                    />
                    <Tooltip 
                      contentStyle={{
                        backgroundColor: 'var(--color-popover)',
                        border: '1px solid var(--color-border)',
                        borderRadius: '8px',
                        fontSize: '12px'
                      }}
                    />
                    <Line 
                      type="monotone" 
                      dataKey="surface" 
                      stroke="var(--color-accent)" 
                      strokeWidth={2}
                      name="Surface"
                    />
                    <Line 
                      type="monotone" 
                      dataKey="depth100" 
                      stroke="var(--color-research-blue)" 
                      strokeWidth={2}
                      name="100m depth"
                    />
                    <Line 
                      type="monotone" 
                      dataKey="depth500" 
                      stroke="var(--color-breakthrough-orange)" 
                      strokeWidth={2}
                      name="500m depth"
                    />
                  </LineChart>
                </ResponsiveContainer>
              </div>
            </div>
          )}

          {currentStepData?.type === 'map' && (
            <div className="bg-muted/20 rounded-lg p-4 mb-4">
              <h5 className="text-sm font-semibold text-primary mb-3">ARGO Float Locations</h5>
              <div className="h-64 bg-gradient-to-br from-blue-100 to-blue-200 rounded-lg flex items-center justify-center">
                <iframe
                  width="100%"
                  height="100%"
                  loading="lazy"
                  title="Ocean Data Locations"
                  referrerPolicy="no-referrer-when-downgrade"
                  src="https://www.google.com/maps?q=35.6762,139.6503&z=4&output=embed"
                  className="rounded-lg"
                />
              </div>
            </div>
          )}

          {/* Question */}
          {currentStepData?.question && (
            <div className="bg-accent/5 border border-accent/20 rounded-lg p-4 mb-4">
              <h5 className="text-sm font-semibold text-primary mb-3 flex items-center">
                <Icon name="HelpCircle" size={16} className="mr-2 text-accent" />
                {currentStepData?.question?.text}
              </h5>
              
              <div className="space-y-2">
                {currentStepData?.question?.options?.map((option, index) => (
                  <button
                    key={index}
                    onClick={() => handleAnswer(currentStepData?.question?.id, option?.value)}
                    className={`w-full text-left p-3 rounded-lg border transition-all duration-200 ${
                      userAnswers?.[currentStepData?.question?.id] === option?.value
                        ? 'bg-accent/10 border-accent text-accent' :'bg-background border-border hover:border-accent/50 text-text-secondary hover:text-primary'
                    }`}
                  >
                    <div className="flex items-center space-x-3">
                      <div className={`w-4 h-4 rounded-full border-2 flex items-center justify-center ${
                        userAnswers?.[currentStepData?.question?.id] === option?.value
                          ? 'border-accent bg-accent' :'border-border'
                      }`}>
                        {userAnswers?.[currentStepData?.question?.id] === option?.value && (
                          <div className="w-2 h-2 bg-white rounded-full" />
                        )}
                      </div>
                      <span className="text-sm">{option?.text}</span>
                    </div>
                  </button>
                ))}
              </div>

              {userAnswers?.[currentStepData?.question?.id] && (
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => setShowExplanation(!showExplanation)}
                  className="mt-3"
                  iconName={showExplanation ? "ChevronUp" : "ChevronDown"}
                  iconPosition="right"
                >
                  {showExplanation ? 'Hide' : 'Show'} Explanation
                </Button>
              )}

              {showExplanation && (
                <div className="mt-3 p-3 bg-muted/30 rounded-lg">
                  <p className="text-sm text-text-secondary">
                    {currentStepData?.question?.explanation}
                  </p>
                </div>
              )}
            </div>
          )}

          {/* Key Concepts */}
          {currentStepData?.concepts && (
            <div className="bg-muted/20 rounded-lg p-4">
              <h5 className="text-sm font-semibold text-primary mb-3 flex items-center">
                <Icon name="Lightbulb" size={16} className="mr-2 text-warning" />
                Key Concepts
              </h5>
              <ul className="space-y-2">
                {currentStepData?.concepts?.map((concept, index) => (
                  <li key={index} className="text-sm text-text-secondary flex items-start">
                    <Icon name="ArrowRight" size={12} className="mr-2 mt-1 text-accent flex-shrink-0" />
                    {concept}
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>

        {/* Navigation */}
        <div className="flex items-center justify-between pt-4 border-t border-border">
          <Button
            variant="outline"
            size="sm"
            onClick={handlePrevStep}
            disabled={currentStep === 0}
            iconName="ChevronLeft"
            iconPosition="left"
          >
            Previous
          </Button>

          <div className="flex items-center space-x-2">
            {demo?.steps?.map((_, index) => (
              <div
                key={index}
                className={`w-2 h-2 rounded-full transition-all duration-200 ${
                  index === currentStep
                    ? 'bg-accent w-6'
                    : index < currentStep
                    ? 'bg-success' :'bg-muted'
                }`}
              />
            ))}
          </div>

          <Button
            variant="default"
            size="sm"
            onClick={handleNextStep}
            className="bg-accent hover:bg-accent/90 text-accent-foreground"
            iconName={currentStep === demo?.steps?.length - 1 ? "Check" : "ChevronRight"}
            iconPosition="right"
          >
            {currentStep === demo?.steps?.length - 1 ? 'Complete' : 'Next'}
          </Button>
        </div>
      </div>
    </div>
  );
};

export default InteractiveDemo;