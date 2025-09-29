import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';
import Input from '../../../components/ui/Input';

const CTASection = () => {
  const [email, setEmail] = useState('');
  const [isSubscribed, setIsSubscribed] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  const handleSubscribe = async (e) => {
    e?.preventDefault();
    if (!email?.trim()) return;

    setIsLoading(true);
    // Simulate API call
    setTimeout(() => {
      setIsSubscribed(true);
      setIsLoading(false);
      setEmail('');
    }, 1500);
  };

  const quickStartOptions = [
    {
      title: 'Research Scientists',
      description: 'Access advanced analytics and publication-ready visualizations',
      icon: 'Microscope',
      action: 'Start Research Dashboard',
      route: '/main-application-dashboard',
      color: 'from-accent to-research-blue'
    },
    {
      title: 'Educators',
      description: 'Explore interactive learning modules and classroom resources',
      icon: 'GraduationCap',
      action: 'Browse Educational Hub',
      route: '/educational-hub',
      color: 'from-research-blue to-breakthrough-orange'
    },
    {
      title: 'Policy Makers',
      description: 'Generate evidence-based reports and climate impact summaries',
      icon: 'FileText',
      action: 'View Data Explorer',
      route: '/data-explorer',
      color: 'from-breakthrough-orange to-accent'
    }
  ];

  const features = [
    'Unlimited ocean data queries',
    'Real-time ARGO float tracking',
    '3D visualization engine',
    'Export publication-ready charts',
    'Collaborative research tools',
    'API access for developers'
  ];

  return (
    <section className="py-20 bg-gradient-to-br from-primary via-ocean-surface to-primary relative overflow-hidden">
      {/* Background Elements */}
      <div className="absolute inset-0">
        <div className="absolute top-20 left-10 w-32 h-32 bg-accent/10 rounded-full blur-3xl"></div>
        <div className="absolute bottom-20 right-10 w-48 h-48 bg-breakthrough-orange/10 rounded-full blur-3xl"></div>
        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-64 h-64 bg-research-blue/5 rounded-full blur-3xl"></div>
      </div>
      <div className="container mx-auto px-6 relative z-10">
        <div className="max-w-6xl mx-auto">
          {/* Main CTA Header */}
          <div className="text-center mb-16">
            <div className="inline-flex items-center space-x-2 bg-accent/20 backdrop-blur-sm border border-accent/30 rounded-full px-6 py-3 mb-8">
              <div className="w-3 h-3 bg-accent rounded-full animate-pulse-gentle"></div>
              <span className="text-accent font-medium">Ready to Explore?</span>
            </div>

            <h2 className="text-4xl md:text-6xl font-bold text-white mb-6 leading-tight">
              Start Your Ocean
              <br />
              <span className="text-accent">Discovery Journey</span>
            </h2>

            <p className="text-xl text-slate-300 max-w-3xl mx-auto mb-12 leading-relaxed">
              Join thousands of researchers, educators, and climate advocates who are transforming 
              how we understand our oceans. Your next breakthrough is just a conversation away.
            </p>

            {/* Primary CTA Buttons */}
            <div className="flex flex-col sm:flex-row items-center justify-center space-y-4 sm:space-y-0 sm:space-x-6 mb-16">
              <Button
                onClick={() => window.location.href = '/main-application-dashboard'}
                size="lg"
                className="bg-accent hover:bg-accent/90 text-accent-foreground shadow-discovery px-10 py-5 text-lg font-semibold"
                iconName="Rocket"
                iconPosition="right"
              >
                Launch FloatChat Now
              </Button>
              <Button
                onClick={() => window.location.href = '/visualization-engine'}
                variant="outline"
                size="lg"
                className="border-white/30 text-white hover:bg-white/10 backdrop-blur-sm px-10 py-5 text-lg"
                iconName="Play"
                iconPosition="left"
              >
                Watch Demo
              </Button>
            </div>
          </div>

          {/* Quick Start Options */}
          <div className="grid md:grid-cols-3 gap-8 mb-16">
            {quickStartOptions?.map((option, index) => (
              <div
                key={index}
                className="group bg-card/90 backdrop-blur-md border border-border/50 rounded-2xl p-8 hover:border-accent/30 transition-all duration-300 hover:transform hover:-translate-y-2"
              >
                <div className={`w-16 h-16 bg-gradient-to-br ${option?.color} rounded-xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300`}>
                  <Icon name={option?.icon} size={28} className="text-white" />
                </div>

                <h3 className="text-xl font-bold text-primary mb-3 group-hover:text-accent transition-colors duration-300">
                  {option?.title}
                </h3>

                <p className="text-text-secondary mb-6 leading-relaxed">
                  {option?.description}
                </p>

                <Button
                  onClick={() => window.location.href = option?.route}
                  variant="outline"
                  className="w-full border-accent/30 text-accent hover:bg-accent/10"
                  iconName="ArrowRight"
                  iconPosition="right"
                >
                  {option?.action}
                </Button>
              </div>
            ))}
          </div>

          {/* Newsletter Signup */}
          <div className="bg-card/90 backdrop-blur-md border border-border/50 rounded-3xl p-8 lg:p-12 mb-16">
            <div className="grid lg:grid-cols-2 gap-12 items-center">
              <div>
                <h3 className="text-3xl font-bold text-primary mb-4">
                  Stay Updated on Ocean Science
                </h3>
                <p className="text-text-secondary mb-6 leading-relaxed">
                  Get weekly insights about new discoveries, platform updates, and breakthrough 
                  research happening in the FloatChat community.
                </p>

                {/* Features List */}
                <div className="grid grid-cols-2 gap-3">
                  {features?.map((feature, index) => (
                    <div key={index} className="flex items-center space-x-2">
                      <Icon name="Check" size={16} className="text-accent flex-shrink-0" />
                      <span className="text-sm text-text-secondary">{feature}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div>
                {!isSubscribed ? (
                  <form onSubmit={handleSubscribe} className="space-y-4">
                    <Input
                      type="email"
                      label="Email Address"
                      placeholder="researcher@university.edu"
                      value={email}
                      onChange={(e) => setEmail(e?.target?.value)}
                      required
                      className="mb-4"
                    />
                    
                    <Button
                      type="submit"
                      loading={isLoading}
                      disabled={!email?.trim()}
                      fullWidth
                      size="lg"
                      className="bg-accent hover:bg-accent/90 text-accent-foreground"
                      iconName="Mail"
                      iconPosition="left"
                    >
                      {isLoading ? 'Subscribing...' : 'Get Ocean Insights'}
                    </Button>

                    <p className="text-xs text-text-secondary text-center">
                      Join 12,000+ researchers. Unsubscribe anytime.
                    </p>
                  </form>
                ) : (
                  <div className="text-center p-8 bg-success/10 border border-success/20 rounded-xl">
                    <Icon name="CheckCircle" size={48} className="text-success mx-auto mb-4" />
                    <h4 className="text-xl font-bold text-success mb-2">Welcome Aboard!</h4>
                    <p className="text-text-secondary">
                      You'll receive your first ocean insights newsletter within 24 hours.
                    </p>
                  </div>
                )}
              </div>
            </div>
          </div>

          {/* Final CTA */}
          <div className="text-center">
            <div className="inline-flex items-center space-x-4 bg-card/80 backdrop-blur-md border border-border/50 rounded-full px-8 py-4">
              <div className="flex -space-x-2">
                <div className="w-10 h-10 bg-gradient-to-br from-accent to-research-blue rounded-full border-2 border-white flex items-center justify-center">
                  <Icon name="Waves" size={16} className="text-white" />
                </div>
                <div className="w-10 h-10 bg-gradient-to-br from-research-blue to-breakthrough-orange rounded-full border-2 border-white flex items-center justify-center">
                  <Icon name="Globe" size={16} className="text-white" />
                </div>
                <div className="w-10 h-10 bg-gradient-to-br from-breakthrough-orange to-accent rounded-full border-2 border-white flex items-center justify-center">
                  <Icon name="Zap" size={16} className="text-white" />
                </div>
              </div>
              <div className="text-left">
                <p className="text-primary font-semibold">Ready to dive deeper?</p>
                <p className="text-text-secondary text-sm">Your ocean data adventure starts now</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default CTASection;