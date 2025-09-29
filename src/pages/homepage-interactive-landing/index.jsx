import React from 'react';
import Header from '../../components/ui/Header';
import HeroSection from './components/HeroSection';
import ValuePropositions from './components/ValuePropositions';
import DiscoveryShowcase from './components/DiscoveryShowcase';
import SocialProof from './components/SocialProof';
import CTASection from './components/CTASection';

const HomepageInteractiveLanding = () => {
  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main className="pt-16">
        <HeroSection />
        <ValuePropositions />
        <DiscoveryShowcase />
        <SocialProof />
        <CTASection />
      </main>
      {/* Footer */}
      <footer className="bg-primary text-white py-12">
        <div className="container mx-auto px-6">
          <div className="max-w-6xl mx-auto">
            <div className="grid md:grid-cols-4 gap-8">
              {/* Brand */}
              <div className="md:col-span-2">
                <div className="flex items-center space-x-3 mb-6">
                  <div className="w-10 h-10 bg-gradient-to-br from-accent to-research-blue rounded-lg flex items-center justify-center">
                    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" className="text-white">
                      <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-1 17.93c-3.94-.49-7-3.85-7-7.93 0-.62.08-1.21.21-1.79L9 15v1c0 1.1.9 2 2 2v1.93zm6.9-2.54c-.26-.81-1-1.39-1.9-1.39h-1v-3c0-.55-.45-1-1-1H8v-2h2c.55 0 1-.45 1-1V7h2c1.1 0 2-.9 2-2v-.41c2.93 1.19 5 4.06 5 7.41 0 2.08-.8 3.97-2.1 5.39z" fill="currentColor"/>
                      <circle cx="12" cy="12" r="2" fill="var(--color-discovery-teal)" />
                    </svg>
                  </div>
                  <div>
                    <h3 className="text-2xl font-bold">FloatChat</h3>
                    <p className="text-slate-300 text-sm">Ocean Intelligence Platform</p>
                  </div>
                </div>
                <p className="text-slate-300 leading-relaxed mb-6 max-w-md">
                  Democratizing access to ocean science through conversational AI. 
                  Making decades of climate data as accessible as having a conversation.
                </p>
                <div className="flex space-x-4">
                  <div className="w-8 h-8 bg-white/10 rounded-lg flex items-center justify-center hover:bg-accent/20 transition-colors duration-200 cursor-pointer">
                    <span className="text-sm font-bold">f</span>
                  </div>
                  <div className="w-8 h-8 bg-white/10 rounded-lg flex items-center justify-center hover:bg-accent/20 transition-colors duration-200 cursor-pointer">
                    <span className="text-sm font-bold">t</span>
                  </div>
                  <div className="w-8 h-8 bg-white/10 rounded-lg flex items-center justify-center hover:bg-accent/20 transition-colors duration-200 cursor-pointer">
                    <span className="text-sm font-bold">in</span>
                  </div>
                </div>
              </div>

              {/* Quick Links */}
              <div>
                <h4 className="font-semibold mb-4">Platform</h4>
                <ul className="space-y-2 text-slate-300">
                  <li><a href="/main-application-dashboard" className="hover:text-accent transition-colors duration-200">Dashboard</a></li>
                  <li><a href="/visualization-engine" className="hover:text-accent transition-colors duration-200">3D Visualization</a></li>
                  <li><a href="/data-explorer" className="hover:text-accent transition-colors duration-200">Data Explorer</a></li>
                  <li><a href="/research-gallery" className="hover:text-accent transition-colors duration-200">Research Gallery</a></li>
                  <li><a href="/educational-hub" className="hover:text-accent transition-colors duration-200">Educational Hub</a></li>
                </ul>
              </div>

              {/* Resources */}
              <div>
                <h4 className="font-semibold mb-4">Resources</h4>
                <ul className="space-y-2 text-slate-300">
                  <li><a href="#" className="hover:text-accent transition-colors duration-200">API Documentation</a></li>
                  <li><a href="#" className="hover:text-accent transition-colors duration-200">Research Papers</a></li>
                  <li><a href="#" className="hover:text-accent transition-colors duration-200">Community Forum</a></li>
                  <li><a href="#" className="hover:text-accent transition-colors duration-200">Support Center</a></li>
                  <li><a href="#" className="hover:text-accent transition-colors duration-200">Climate Data Sources</a></li>
                </ul>
              </div>
            </div>

            <div className="border-t border-white/10 mt-12 pt-8 flex flex-col md:flex-row items-center justify-between">
              <p className="text-slate-300 text-sm">
                © {new Date()?.getFullYear()} FloatChat. All rights reserved. Empowering ocean science through AI.
              </p>
              <div className="flex items-center space-x-6 mt-4 md:mt-0">
                <a href="#" className="text-slate-300 hover:text-accent text-sm transition-colors duration-200">Privacy Policy</a>
                <a href="#" className="text-slate-300 hover:text-accent text-sm transition-colors duration-200">Terms of Service</a>
                <a href="#" className="text-slate-300 hover:text-accent text-sm transition-colors duration-200">Data Usage</a>
              </div>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default HomepageInteractiveLanding;