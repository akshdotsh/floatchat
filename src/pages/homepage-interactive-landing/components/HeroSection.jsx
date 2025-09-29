import React, { useState, useEffect } from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const HeroSection = () => {
  const [currentQuery, setCurrentQuery] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const [floatingPoints, setFloatingPoints] = useState([]);

  const sampleQueries = [
    "What's the temperature trend in the Pacific Ocean?",
    "Show me ARGO float data near Antarctica",
    "How has ocean salinity changed over the last decade?",
    "Find temperature anomalies in the Arctic currents"
  ];

  const [currentSampleIndex, setCurrentSampleIndex] = useState(0);

  useEffect(() => {
    // Generate floating data points
    const points = Array.from({ length: 20 }, (_, i) => ({
      id: i,
      x: Math.random() * 100,
      y: Math.random() * 100,
      delay: Math.random() * 5,
      duration: 8 + Math.random() * 4
    }));
    setFloatingPoints(points);

    // Rotate sample queries
    const interval = setInterval(() => {
      setCurrentSampleIndex((prev) => (prev + 1) % sampleQueries?.length);
    }, 4000);

    return () => clearInterval(interval);
  }, []);

  const handleQuerySubmit = () => {
    if (currentQuery?.trim()) {
      setIsTyping(true);
      setTimeout(() => {
        setIsTyping(false);
        // Navigate to main dashboard
        window.location.href = '/main-application-dashboard';
      }, 1500);
    }
  };

  const handleSampleQuery = (query) => {
    setCurrentQuery(query);
    setTimeout(() => handleQuerySubmit(), 500);
  };

  return (
    <section className="relative min-h-screen bg-gradient-to-br from-primary via-ocean-surface to-primary overflow-hidden">
      {/* Floating Data Points Animation */}
      <div className="absolute inset-0">
        {floatingPoints?.map((point) => (
          <div
            key={point?.id}
            className="absolute w-2 h-2 bg-accent/30 rounded-full animate-float"
            style={{
              left: `${point?.x}%`,
              top: `${point?.y}%`,
              animationDelay: `${point?.delay}s`,
              animationDuration: `${point?.duration}s`
            }}
          >
            <div className="w-full h-full bg-accent/60 rounded-full animate-pulse-gentle"></div>
          </div>
        ))}
      </div>
      {/* Ocean Wave Pattern */}
      <div className="absolute bottom-0 left-0 right-0 h-32 opacity-10">
        <svg viewBox="0 0 1200 120" className="w-full h-full">
          <path
            d="M0,60 C300,120 900,0 1200,60 L1200,120 L0,120 Z"
            fill="currentColor"
            className="text-accent animate-wave"
          />
        </svg>
      </div>
      <div className="relative z-10 container mx-auto px-6 py-20">
        <div className="max-w-6xl mx-auto">
          {/* Hero Content */}
          <div className="text-center mb-16">
            <div className="inline-flex items-center space-x-2 bg-accent/10 backdrop-blur-sm border border-accent/20 rounded-full px-6 py-2 mb-8">
              <div className="w-2 h-2 bg-accent rounded-full animate-pulse-gentle"></div>
              <span className="text-accent font-medium text-sm">Live Ocean Data • 2.3M Active Data Points</span>
            </div>

            <h1 className="text-5xl md:text-7xl font-bold text-white mb-6 leading-tight">
              Decades of Ocean Data,
              <br />
              <span className="text-accent">One Conversation Away</span>
            </h1>

            <p className="text-xl md:text-2xl text-slate-300 mb-12 max-w-3xl mx-auto leading-relaxed">
              Transform complex oceanographic research into natural conversations. 
              Ask questions, get insights, visualize discoveries.
            </p>

            {/* Interactive Chat Interface */}
            <div className="max-w-2xl mx-auto mb-16">
              <div className="bg-card/95 backdrop-blur-md border border-border rounded-2xl p-6 shadow-xl">
                <div className="flex items-center space-x-3 mb-4">
                  <div className="w-8 h-8 bg-gradient-to-br from-accent to-research-blue rounded-full flex items-center justify-center">
                    <Icon name="MessageCircle" size={16} className="text-white" />
                  </div>
                  <span className="text-primary font-medium">Ask FloatChat anything about ocean data</span>
                </div>

                <div className="relative">
                  <input
                    type="text"
                    value={currentQuery}
                    onChange={(e) => setCurrentQuery(e?.target?.value)}
                    onKeyPress={(e) => e?.key === 'Enter' && handleQuerySubmit()}
                    placeholder={sampleQueries?.[currentSampleIndex]}
                    className="w-full px-4 py-4 bg-muted/50 border border-border rounded-xl text-primary placeholder-text-secondary focus:outline-none focus:ring-2 focus:ring-accent focus:border-transparent transition-all duration-300"
                  />
                  <Button
                    onClick={handleQuerySubmit}
                    disabled={!currentQuery?.trim() || isTyping}
                    loading={isTyping}
                    className="absolute right-2 top-2 bg-accent hover:bg-accent/90 text-accent-foreground"
                    iconName="Send"
                    iconPosition="right"
                  >
                    {isTyping ? 'Processing...' : 'Ask'}
                  </Button>
                </div>

                {/* Sample Query Buttons */}
                <div className="flex flex-wrap gap-2 mt-4">
                  {sampleQueries?.slice(0, 2)?.map((query, index) => (
                    <button
                      key={index}
                      onClick={() => handleSampleQuery(query)}
                      className="text-sm text-text-secondary hover:text-accent bg-muted/30 hover:bg-accent/10 px-3 py-1.5 rounded-lg transition-all duration-200 border border-transparent hover:border-accent/20"
                    >
                      {query}
                    </button>
                  ))}
                </div>
              </div>

              {/* Live Preview Window */}
              <div className="mt-6 bg-card/90 backdrop-blur-md border border-border rounded-xl p-4 shadow-lg">
                <div className="flex items-center space-x-2 mb-3">
                  <div className="w-3 h-3 bg-success rounded-full animate-pulse-gentle"></div>
                  <span className="text-sm text-text-secondary">Live Data Preview</span>
                </div>
                <div className="h-32 bg-gradient-to-r from-accent/20 to-research-blue/20 rounded-lg flex items-center justify-center relative overflow-hidden">
                  <div className="absolute inset-0 bg-gradient-to-r from-transparent via-accent/10 to-transparent animate-wave"></div>
                  <div className="text-center z-10">
                    <Icon name="Activity" size={32} className="text-accent mx-auto mb-2 animate-pulse-gentle" />
                    <p className="text-sm text-text-secondary">Real-time oceanographic visualization</p>
                  </div>
                </div>
              </div>
            </div>

            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row items-center justify-center space-y-4 sm:space-y-0 sm:space-x-6">
              <Button
                onClick={() => window.location.href = '/main-application-dashboard'}
                size="lg"
                className="bg-accent hover:bg-accent/90 text-accent-foreground shadow-discovery px-8 py-4 text-lg"
                iconName="ArrowRight"
                iconPosition="right"
              >
                Start Exploring Data
              </Button>
              <Button
                onClick={() => window.location.href = '/educational-hub'}
                variant="outline"
                size="lg"
                className="border-white/20 text-white hover:bg-white/10 px-8 py-4 text-lg"
                iconName="BookOpen"
                iconPosition="left"
              >
                Learn Ocean Science
              </Button>
            </div>
          </div>
        </div>
      </div>
      {/* Scroll Indicator */}
      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce">
        <div className="w-6 h-10 border-2 border-white/30 rounded-full flex justify-center">
          <div className="w-1 h-3 bg-white/50 rounded-full mt-2 animate-pulse-gentle"></div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;