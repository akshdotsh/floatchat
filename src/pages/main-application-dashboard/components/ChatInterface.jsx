import React, { useState, useEffect, useRef } from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';
import Input from '../../../components/ui/Input';

const ChatInterface = ({ className = '' }) => {
  const [messages, setMessages] = useState([]);
  const [inputValue, setInputValue] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const [userExpertiseLevel, setUserExpertiseLevel] = useState('intermediate');
  const messagesEndRef = useRef(null);
  const inputRef = useRef(null);

  const initialMessages = [
    {
      id: 1,
      type: 'system',
      content: `Welcome to FloatChat! I'm your oceanographic data assistant. I can help you explore ARGO float data, analyze ocean patterns, and create visualizations.\n\nTry asking me something like:\n• "Show me temperature trends in the North Atlantic"\n• "What's the salinity like near the equator?"\n• "Compare current patterns between seasons"`,
      timestamp: new Date(Date.now() - 300000),
      hasChart: false
    }
  ];

  const quickSuggestions = [
    {
      text: "Show temperature anomalies in the Pacific",
      icon: "Thermometer",
      category: "temperature"
    },
    {
      text: "Compare salinity levels by depth",
      icon: "Layers",
      category: "salinity"
    },
    {
      text: "Analyze current patterns near Antarctica",
      icon: "Navigation",
      category: "currents"
    },
    {
      text: "Create a 3D visualization of float trajectories",
      icon: "Globe",
      category: "visualization"
    }
  ];

  useEffect(() => {
    setMessages(initialMessages);
  }, []);

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const scrollToBottom = () => {
    messagesEndRef?.current?.scrollIntoView({ behavior: 'smooth' });
  };

  const handleSendMessage = async (messageText = inputValue) => {
    if (!messageText?.trim()) return;

    const userMessage = {
      id: Date.now(),
      type: 'user',
      content: messageText,
      timestamp: new Date(),
      hasChart: false
    };

    setMessages(prev => [...prev, userMessage]);
    setInputValue('');
    setIsTyping(true);

    // Simulate AI response
    setTimeout(() => {
      const response = generateResponse(messageText);
      setMessages(prev => [...prev, response]);
      setIsTyping(false);
    }, 1500 + Math.random() * 1000);
  };

  const generateResponse = (query) => {
    const responses = {
      temperature: {
        simple: `Based on ARGO float data, I can see interesting temperature patterns in your requested region. The data shows seasonal variations and some notable trends.\n\nKey findings:\n• Average temperature: 15.2°C\n• Seasonal range: 12.8°C - 18.6°C\n• Trend: +0.3°C over past 5 years`,
        technical: `Analysis of ARGO float temperature profiles (n=1,247 profiles) reveals significant thermal stratification patterns:\n\n**Statistical Summary:**\n• Mean SST: 15.2°C ± 2.1°C\n• Thermocline depth: 180-220m\n• Mixed layer depth: 45-65m\n• Warming rate: 0.06°C/year (p&lt;0.01)\n\n**Methodology:** Quality-controlled CTD data processed using WOCE standards with outlier detection via 3σ threshold.`,
        hasChart: true
      },
      salinity: {
        simple: `The salinity data shows interesting patterns across different depths and regions. Ocean salinity is influenced by evaporation, precipitation, and ocean currents.\n\nWhat I found:\n• Surface salinity: 35.1 PSU\n• Deep water salinity: 34.7 PSU\n• Notable freshwater influence in northern regions`,
        technical: `Salinity analysis from CTD profiles (n=892) demonstrates clear halocline structure:\n\n**Vertical Profile:**\n• Surface mixed layer: 35.1 ± 0.3 PSU\n• Halocline (50-200m): 34.9-35.2 PSU\n• Deep water mass: 34.7 ± 0.1 PSU\n\n**Water Mass Identification:**\n• Central Water: T-S relationship follows θ = 15.2 - 0.8S\n• Intermediate Water: Salinity minimum at 800-1200m`,
        hasChart: true
      },
      currents: {
        simple: `Ocean currents in this region show complex patterns influenced by wind, temperature, and the Earth's rotation. I can see both surface and deep currents with seasonal variations.\n\nCurrent highlights:\n• Surface velocity: 0.15-0.45 m/s\n• Primary direction: Southwest\n• Seasonal variation: ±30% velocity change`,
        technical: `Geostrophic current analysis from float trajectories (n=634 float-days):\n\n**Velocity Statistics:**\n• Mean surface velocity: 0.28 ± 0.12 m/s\n• Eddy kinetic energy: 0.08 m²/s²\n• Rossby number: 0.15 (mesoscale regime)\n\n**Spectral Analysis:**\n• Dominant period: 45-60 days (mesoscale eddies)\n• Seasonal signal: 0.05 m/s amplitude at 365-day period`,
        hasChart: true
      },
      visualization: {
        simple: `I've created a 3D visualization showing ARGO float trajectories over time. You can see how the floats move with ocean currents and their vertical migration patterns.\n\nVisualization features:\n• 156 float trajectories\n• 2-year time span\n• Color-coded by temperature\n• Interactive 3D globe view`,
        technical: `3D trajectory visualization rendered using CesiumJS with the following specifications:\n\n**Data Processing:**\n• Trajectory interpolation: Cubic spline (24-hour intervals)\n• Coordinate system: WGS84 geographic\n• Temporal resolution: Daily positions\n• Quality flags: WOCE standards applied\n\n**Rendering Parameters:**\n• Vertex count: 45,678 points\n• Color mapping: Temperature (2-30°C) → HSV colorspace\n• Animation: 30fps with temporal smoothing`,
        hasChart: false,
        hasVisualization: true
      }
    };

    const queryLower = query?.toLowerCase();
    let responseType = 'temperature';
    
    if (queryLower?.includes('salinity') || queryLower?.includes('salt')) {
      responseType = 'salinity';
    } else if (queryLower?.includes('current') || queryLower?.includes('flow') || queryLower?.includes('velocity')) {
      responseType = 'currents';
    } else if (queryLower?.includes('3d') || queryLower?.includes('visualization') || queryLower?.includes('globe') || queryLower?.includes('trajectory')) {
      responseType = 'visualization';
    }

    const response = responses?.[responseType];
    const content = userExpertiseLevel === 'beginner' ? response?.simple : response?.technical;

    return {
      id: Date.now() + 1,
      type: 'assistant',
      content: content,
      timestamp: new Date(),
      hasChart: response?.hasChart || false,
      hasVisualization: response?.hasVisualization || false,
      expertiseLevel: userExpertiseLevel,
      category: responseType
    };
  };

  const handleSuggestionClick = (suggestion) => {
    handleSendMessage(suggestion?.text);
  };

  const handleExpertiseLevelChange = (level) => {
    setUserExpertiseLevel(level);
  };

  const handleKeyPress = (e) => {
    if (e?.key === 'Enter' && !e?.shiftKey) {
      e?.preventDefault();
      handleSendMessage();
    }
  };

  const formatTimestamp = (timestamp) => {
    return timestamp?.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
  };

  return (
    <div className={`bg-gradient-to-br from-background via-background to-muted/20 flex flex-col h-full ${className}`}>
      {/* Chat Header */}
      <div className="flex items-center justify-between p-6 border-b border-border/50 bg-card/80 backdrop-blur-sm shadow-sm">
        <div className="flex items-center space-x-4">
          <div className="relative">
            <div className="w-10 h-10 bg-gradient-to-br from-accent via-discovery-teal to-research-blue rounded-full flex items-center justify-center shadow-lg">
              <Icon name="MessageCircle" size={18} className="text-white" />
            </div>
            <div className="absolute -bottom-1 -right-1 w-4 h-4 bg-success rounded-full border-2 border-background flex items-center justify-center">
              <div className="w-2 h-2 bg-white rounded-full animate-pulse"></div>
            </div>
          </div>
          <div>
            <h2 className="text-lg font-bold text-primary">FloatChat Assistant</h2>
            <p className="text-sm text-text-secondary flex items-center space-x-2">
              <span className="w-2 h-2 bg-success rounded-full animate-pulse"></span>
              <span>Oceanographic AI • Online</span>
            </p>
          </div>
        </div>
        
        <div className="flex items-center space-x-3">
          <div className="relative">
            <select
              value={userExpertiseLevel}
              onChange={(e) => handleExpertiseLevelChange(e?.target?.value)}
              className="text-sm bg-muted/80 border border-border/50 rounded-lg px-3 py-2 text-text-secondary focus:outline-none focus:ring-2 focus:ring-accent/50 focus:border-accent transition-all duration-200 hover:bg-muted"
            >
              <option value="beginner">🌊 Simple Mode</option>
              <option value="intermediate">⚡ Standard Mode</option>
              <option value="expert">🔬 Technical Mode</option>
            </select>
          </div>
          
          <Button variant="ghost" size="icon" className="text-text-secondary hover:text-primary hover:bg-muted/50 transition-all duration-200">
            <Icon name="Settings" size={18} />
          </Button>
        </div>
      </div>
      {/* Messages Area */}
      <div className="flex-1 overflow-y-auto p-6 space-y-6">
        {messages?.map((message) => (
          <div
            key={message?.id}
            className={`flex ${message?.type === 'user' ? 'justify-end' : 'justify-start'} animate-fadeIn`}
          >
            <div className={`max-w-[85%] ${message?.type === 'user' ? 'order-2' : 'order-1'}`}>
              {message?.type !== 'user' && (
                <div className="flex items-center space-x-3 mb-3">
                  <div className="w-8 h-8 bg-gradient-to-br from-accent to-research-blue rounded-full flex items-center justify-center shadow-md">
                    <Icon name="Bot" size={14} className="text-white" />
                  </div>
                  <div className="flex items-center space-x-2">
                    <span className="text-sm font-medium text-primary">FloatChat</span>
                    <span className="text-xs text-text-secondary">•</span>
                    <span className="text-xs text-text-secondary">
                      {formatTimestamp(message?.timestamp)}
                    </span>
                  </div>
                </div>
              )}
              
              <div
                className={`rounded-2xl p-5 shadow-sm transition-all duration-200 hover:shadow-md ${
                  message?.type === 'user' 
                    ? 'bg-gradient-to-br from-accent to-discovery-teal text-accent-foreground ml-6 shadow-ocean' 
                    : message?.type === 'system' 
                    ? 'bg-gradient-to-br from-muted/60 to-muted/40 text-text-primary border border-border/50 backdrop-blur-sm' 
                    : 'bg-card/90 text-text-primary border border-border/50 shadow-sm backdrop-blur-sm'
                }`}
              >
                <div className="whitespace-pre-wrap text-sm leading-relaxed">
                  {message?.content}
                </div>
                
                {message?.hasChart && (
                  <div className="mt-5 p-4 bg-gradient-to-br from-muted/40 to-muted/20 rounded-xl border border-border/50 backdrop-blur-sm">
                    <div className="flex items-center justify-between mb-3">
                      <div className="flex items-center space-x-2">
                        <Icon name="BarChart3" size={16} className="text-primary" />
                        <span className="text-sm font-semibold text-primary">Temperature Analysis Chart</span>
                      </div>
                      <Button variant="ghost" size="sm" className="text-text-secondary hover:text-primary hover:bg-muted/50 transition-all duration-200">
                        <Icon name="ExternalLink" size={14} />
                        <span className="ml-1 text-xs">View Full</span>
                      </Button>
                    </div>
                    <div className="w-full h-36 bg-gradient-to-r from-blue-500/10 via-accent/10 to-orange-500/10 rounded-lg border border-border/30 flex items-center justify-center relative overflow-hidden">
                      <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/5 to-transparent animate-pulse"></div>
                      <div className="relative z-10 flex flex-col items-center space-y-2">
                        <Icon name="BarChart3" size={32} className="text-text-secondary/60" />
                        <span className="text-xs text-text-secondary">Interactive Chart Loading...</span>
                      </div>
                    </div>
                  </div>
                )}
                
                {message?.hasVisualization && (
                  <div className="mt-5 p-4 bg-gradient-to-br from-muted/40 to-muted/20 rounded-xl border border-border/50 backdrop-blur-sm">
                    <div className="flex items-center justify-between mb-3">
                      <div className="flex items-center space-x-2">
                        <Icon name="Globe" size={16} className="text-primary" />
                        <span className="text-sm font-semibold text-primary">3D Globe Visualization</span>
                      </div>
                      <Button variant="ghost" size="sm" className="text-text-secondary hover:text-primary hover:bg-muted/50 transition-all duration-200">
                        <Icon name="ExternalLink" size={14} />
                        <span className="ml-1 text-xs">Open 3D View</span>
                      </Button>
                    </div>
                    <div className="w-full h-36 bg-gradient-to-br from-ocean-deep/10 via-accent/10 to-research-blue/10 rounded-lg border border-border/30 flex items-center justify-center relative overflow-hidden">
                      <div className="absolute inset-0 bg-gradient-to-br from-transparent via-white/5 to-transparent animate-pulse"></div>
                      <div className="relative z-10 flex flex-col items-center space-y-2">
                        <Icon name="Globe" size={32} className="text-text-secondary/60" />
                        <span className="text-xs text-text-secondary">3D Globe Loading...</span>
                      </div>
                    </div>
                  </div>
                )}
                
                {message?.type === 'assistant' && (
                  <div className="flex items-center justify-between mt-4 pt-4 border-t border-border/30">
                    <div className="flex items-center space-x-1">
                      <Button
                        variant="ghost"
                        size="sm"
                        className="text-text-secondary hover:text-success hover:bg-success/10 transition-all duration-200 p-2"
                      >
                        <Icon name="ThumbsUp" size={14} />
                      </Button>
                      <Button
                        variant="ghost"
                        size="sm"
                        className="text-text-secondary hover:text-error hover:bg-error/10 transition-all duration-200 p-2"
                      >
                        <Icon name="ThumbsDown" size={14} />
                      </Button>
                      <Button
                        variant="ghost"
                        size="sm"
                        className="text-text-secondary hover:text-primary hover:bg-primary/10 transition-all duration-200 p-2"
                      >
                        <Icon name="Copy" size={14} />
                      </Button>
                    </div>
                    
                    {message?.expertiseLevel !== 'expert' && (
                      <Button
                        variant="outline"
                        size="sm"
                        onClick={() => {
                          // Toggle between simple and technical explanations
                          const newLevel = message?.expertiseLevel === 'beginner' ? 'expert' : 'beginner';
                          setUserExpertiseLevel(newLevel);
                        }}
                        className="text-xs border-border/50 hover:border-accent/50 hover:bg-accent/5 transition-all duration-200"
                      >
                        {message?.expertiseLevel === 'beginner' ? '🔬 Show Technical Details' : '🌊 Explain Simply'}
                      </Button>
                    )}
                  </div>
                )}
              </div>
              
              {message?.type === 'user' && (
                <div className="flex justify-end mt-1">
                  <span className="text-xs text-text-secondary">
                    {formatTimestamp(message?.timestamp)}
                  </span>
                </div>
              )}
            </div>
          </div>
        ))}
        
        {isTyping && (
          <div className="flex justify-start animate-fadeIn">
            <div className="max-w-[85%]">
              <div className="flex items-center space-x-3 mb-3">
                <div className="w-8 h-8 bg-gradient-to-br from-accent to-research-blue rounded-full flex items-center justify-center shadow-md">
                  <Icon name="Bot" size={14} className="text-white" />
                </div>
                <div className="flex items-center space-x-2">
                  <span className="text-sm font-medium text-primary">FloatChat</span>
                  <span className="text-xs text-text-secondary">is typing...</span>
                </div>
              </div>
              <div className="bg-card/90 border border-border/50 rounded-2xl p-5 backdrop-blur-sm shadow-sm">
                <div className="flex items-center space-x-2">
                  <div className="flex space-x-1">
                    <div className="w-2 h-2 bg-accent rounded-full animate-bounce"></div>
                    <div className="w-2 h-2 bg-discovery-teal rounded-full animate-bounce" style={{ animationDelay: '0.1s' }}></div>
                    <div className="w-2 h-2 bg-research-blue rounded-full animate-bounce" style={{ animationDelay: '0.2s' }}></div>
                  </div>
                  <span className="text-xs text-text-secondary ml-2">Analyzing ocean data...</span>
                </div>
              </div>
            </div>
          </div>
        )}
        
        <div ref={messagesEndRef} />
      </div>
      {/* Quick Suggestions */}
      {messages?.length <= 1 && (
        <div className="px-6 pb-4">
          <div className="mb-3">
            <h3 className="text-sm font-semibold text-primary mb-2">Quick Start Suggestions</h3>
            <p className="text-xs text-text-secondary">Click any suggestion to get started with ocean data analysis</p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {quickSuggestions?.map((suggestion, index) => (
              <button
                key={index}
                onClick={() => handleSuggestionClick(suggestion)}
                className="group flex items-center space-x-3 px-4 py-3 bg-gradient-to-r from-muted/40 to-muted/20 hover:from-muted/60 hover:to-muted/40 border border-border/50 rounded-xl text-sm text-text-secondary hover:text-primary transition-all duration-300 hover:border-accent/50 hover:shadow-md backdrop-blur-sm"
              >
                <div className="w-8 h-8 bg-gradient-to-br from-accent/20 to-research-blue/20 rounded-lg flex items-center justify-center group-hover:from-accent/30 group-hover:to-research-blue/30 transition-all duration-300">
                  <Icon name={suggestion?.icon} size={16} className="text-accent" />
                </div>
                <span className="text-left">{suggestion?.text}</span>
              </button>
            ))}
          </div>
        </div>
      )}
      {/* Input Area */}
      <div className="border-t border-border/50 p-6 bg-gradient-to-r from-card/80 to-card/60 backdrop-blur-sm">
        <div className="flex items-end space-x-4">
          <div className="flex-1 relative">
            <Input
              ref={inputRef}
              type="text"
              placeholder="Ask me about ocean data, trends, or request visualizations..."
              value={inputValue}
              onChange={(e) => setInputValue(e?.target?.value)}
              onKeyPress={handleKeyPress}
              className="resize-none pr-12 py-4 text-sm rounded-2xl border-border/50 focus:border-accent/50 focus:ring-2 focus:ring-accent/20 transition-all duration-200"
            />
            <div className="absolute right-3 top-1/2 transform -translate-y-1/2">
              <div className="flex items-center space-x-1">
                <Button
                  variant="ghost"
                  size="icon"
                  className="text-text-secondary hover:text-primary hover:bg-muted/50 transition-all duration-200 p-2"
                >
                  <Icon name="Paperclip" size={16} />
                </Button>
              </div>
            </div>
          </div>
          
          <Button
            variant="default"
            size="icon"
            onClick={() => handleSendMessage()}
            disabled={!inputValue?.trim() || isTyping}
            className="bg-gradient-to-r from-accent to-discovery-teal hover:from-accent/90 hover:to-discovery-teal/90 text-accent-foreground shadow-lg hover:shadow-xl transition-all duration-200 w-12 h-12 rounded-2xl disabled:opacity-50 disabled:cursor-not-allowed"
          >
            <Icon name="Send" size={18} />
          </Button>
        </div>
        
        <div className="flex items-center justify-between mt-4">
          <div className="flex items-center space-x-4">
            <p className="text-xs text-text-secondary flex items-center space-x-1">
              <Icon name="Keyboard" size={12} />
              <span>Press Enter to send, Shift+Enter for new line</span>
            </p>
          </div>
          <div className="flex items-center space-x-2 text-xs text-text-secondary">
            <div className="flex items-center space-x-1">
              <Icon name="Zap" size={12} className="text-accent" />
              <span>AI-powered by ocean science</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ChatInterface;