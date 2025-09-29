import React, { useState } from 'react';
import Header from '../components/ui/Header';
import Icon from '../components/AppIcon';
import Button from '../components/ui/Button';
import Input from '../components/ui/Input';

const Help = () => {
  const [searchQuery, setSearchQuery] = useState('');
  const [activeSection, setActiveSection] = useState('getting-started');
  const [expandedFaq, setExpandedFaq] = useState(null);

  const faqData = [
    {
      id: 'getting-started',
      title: 'Getting Started',
      icon: 'Play',
      questions: [
        {
          question: 'How do I access ocean data?',
          answer: 'Use the Data Explorer to search and filter ARGO float data, satellite observations, and climate model outputs. You can search by region, time period, depth, and data quality.'
        },
        {
          question: 'What is the 3D Globe View?',
          answer: 'The 3D Globe View provides an interactive visualization of ocean data on a 3D Earth model. You can explore ARGO float trajectories, temperature patterns, and other oceanographic parameters in real-time.'
        },
        {
          question: 'How do I create visualizations?',
          answer: 'Navigate to the Visualization Engine to create interactive 3D visualizations. You can layer different data types, adjust time ranges, and export your visualizations for presentations or research.'
        }
      ]
    },
    {
      id: 'data-explorer',
      title: 'Data Explorer',
      icon: 'Search',
      questions: [
        {
          question: 'What data sources are available?',
          answer: 'FloatChat provides access to ARGO float data, satellite observations, climate model outputs, and historical oceanographic datasets from various international research institutions.'
        },
        {
          question: 'How do I filter data by quality?',
          answer: 'Use the Quality filter in the Data Explorer to select data based on quality flags. Choose from "All Data", "Good Quality Only", or "Excellent Quality Only" depending on your research needs.'
        },
        {
          question: 'Can I export data?',
          answer: 'Yes, you can export selected data in various formats including CSV, NetCDF, and JSON. Use the Export button in the results table to download your filtered datasets.'
        }
      ]
    },
    {
      id: 'visualization',
      title: 'Visualization Engine',
      icon: 'Globe',
      questions: [
        {
          question: 'How do I add data layers?',
          answer: 'Use the Layer Controls panel on the left side of the Visualization Engine. Toggle different data layers on/off and adjust their opacity and color schemes.'
        },
        {
          question: 'Can I animate data over time?',
          answer: 'Yes, use the Timeline Controls at the bottom to play animations showing how ocean data changes over time. You can adjust the playback speed and time range.'
        },
        {
          question: 'How do I share my visualizations?',
          answer: 'Use the Share button in the toolbar to generate a shareable link or export your visualization as an image or video for presentations.'
        }
      ]
    },
    {
      id: 'account',
      title: 'Account & Settings',
      icon: 'User',
      questions: [
        {
          question: 'How do I update my profile?',
          answer: 'Go to the Profile page from the More menu to update your personal information, research interests, and expertise level.'
        },
        {
          question: 'Can I save my searches?',
          answer: 'Yes, you can save frequently used search queries in the Data Explorer. These saved searches can be accessed from the "Saved Searches" tab.'
        },
        {
          question: 'How do I change my notification preferences?',
          answer: 'Visit the Settings page to customize your notification preferences, including email alerts for new data and system updates.'
        }
      ]
    }
  ];

  const handleFaqToggle = (index) => {
    setExpandedFaq(expandedFaq === index ? null : index);
  };

  const filteredFaq = faqData.map(section => ({
    ...section,
    questions: section.questions.filter(q => 
      q.question.toLowerCase().includes(searchQuery.toLowerCase()) ||
      q.answer.toLowerCase().includes(searchQuery.toLowerCase())
    )
  })).filter(section => section.questions.length > 0);

  return (
    <div className="min-h-screen bg-background">
      <Header />
      <div className="pt-16">
        <div className="max-w-6xl mx-auto p-6">
          {/* Page Header */}
          <div className="mb-8">
            <h1 className="text-3xl font-bold text-primary mb-2">Help Center</h1>
            <p className="text-text-secondary">
              Find answers to common questions and learn how to use FloatChat effectively
            </p>
          </div>

          {/* Search Bar */}
          <div className="mb-8">
            <div className="relative max-w-2xl">
              <Icon name="Search" size={20} className="absolute left-3 top-1/2 transform -translate-y-1/2 text-text-secondary" />
              <Input
                type="text"
                placeholder="Search help articles and FAQs..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-10"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
            {/* Sidebar Navigation */}
            <div className="lg:col-span-1">
              <div className="bg-card border border-border rounded-lg p-4 sticky top-24">
                <h3 className="text-lg font-semibold text-primary mb-4">Topics</h3>
                <nav className="space-y-2">
                  {faqData.map((section) => (
                    <button
                      key={section.id}
                      onClick={() => setActiveSection(section.id)}
                      className={`w-full flex items-center space-x-3 px-3 py-2 rounded-lg text-left transition-all duration-200 ${
                        activeSection === section.id
                          ? 'bg-accent/10 text-accent border border-accent/20'
                          : 'text-text-secondary hover:text-primary hover:bg-muted/50'
                      }`}
                    >
                      <Icon name={section.icon} size={16} />
                      <span className="text-sm font-medium">{section.title}</span>
                    </button>
                  ))}
                </nav>
              </div>
            </div>

            {/* Main Content */}
            <div className="lg:col-span-3">
              {searchQuery ? (
                /* Search Results */
                <div className="space-y-6">
                  <h2 className="text-xl font-semibold text-primary">
                    Search Results for "{searchQuery}"
                  </h2>
                  {filteredFaq.length > 0 ? (
                    filteredFaq.map((section) => (
                      <div key={section.id} className="bg-card border border-border rounded-lg p-6">
                        <h3 className="text-lg font-semibold text-primary mb-4 flex items-center space-x-2">
                          <Icon name={section.icon} size={18} className="text-accent" />
                          <span>{section.title}</span>
                        </h3>
                        <div className="space-y-4">
                          {section.questions.map((faq, index) => (
                            <div key={index} className="border-b border-border/50 pb-4 last:border-b-0 last:pb-0">
                              <h4 className="font-medium text-primary mb-2">{faq.question}</h4>
                              <p className="text-text-secondary text-sm">{faq.answer}</p>
                            </div>
                          ))}
                        </div>
                      </div>
                    ))
                  ) : (
                    <div className="text-center py-12">
                      <Icon name="Search" size={48} className="text-text-secondary/50 mx-auto mb-4" />
                      <h3 className="text-lg font-medium text-primary mb-2">No results found</h3>
                      <p className="text-text-secondary">Try different keywords or browse the topics below</p>
                    </div>
                  )}
                </div>
              ) : (
                /* FAQ Section */
                <div className="space-y-6">
                  {faqData
                    .filter(section => section.id === activeSection)
                    .map((section) => (
                      <div key={section.id} className="bg-card border border-border rounded-lg p-6">
                        <h2 className="text-xl font-semibold text-primary mb-6 flex items-center space-x-3">
                          <Icon name={section.icon} size={20} className="text-accent" />
                          <span>{section.title}</span>
                        </h2>
                        
                        <div className="space-y-4">
                          {section.questions.map((faq, index) => (
                            <div key={index} className="border border-border rounded-lg">
                              <button
                                onClick={() => handleFaqToggle(index)}
                                className="w-full flex items-center justify-between p-4 text-left hover:bg-muted/50 transition-colors duration-200"
                              >
                                <h3 className="font-medium text-primary pr-4">{faq.question}</h3>
                                <Icon 
                                  name={expandedFaq === index ? "ChevronUp" : "ChevronDown"} 
                                  size={16} 
                                  className="text-text-secondary flex-shrink-0"
                                />
                              </button>
                              
                              {expandedFaq === index && (
                                <div className="px-4 pb-4">
                                  <p className="text-text-secondary text-sm leading-relaxed">
                                    {faq.answer}
                                  </p>
                                </div>
                              )}
                            </div>
                          ))}
                        </div>
                      </div>
                    ))}
                </div>
              )}

              {/* Contact Support */}
              <div className="mt-8 bg-gradient-to-r from-accent/5 to-research-blue/5 border border-accent/20 rounded-lg p-6">
                <div className="flex items-start space-x-4">
                  <div className="w-12 h-12 bg-accent/10 rounded-lg flex items-center justify-center flex-shrink-0">
                    <Icon name="MessageCircle" size={24} className="text-accent" />
                  </div>
                  <div className="flex-1">
                    <h3 className="text-lg font-semibold text-primary mb-2">Still need help?</h3>
                    <p className="text-text-secondary text-sm mb-4">
                      Can't find what you're looking for? Our support team is here to help you get the most out of FloatChat.
                    </p>
                    <div className="flex flex-wrap gap-3">
                      <Button
                        variant="outline"
                        size="sm"
                        iconName="Mail"
                      >
                        Email Support
                      </Button>
                      <Button
                        variant="outline"
                        size="sm"
                        iconName="MessageSquare"
                      >
                        Live Chat
                      </Button>
                      <Button
                        variant="outline"
                        size="sm"
                        iconName="BookOpen"
                      >
                        Documentation
                      </Button>
                    </div>
                  </div>
                </div>
              </div>

              {/* Quick Links */}
              <div className="mt-8 grid grid-cols-1 md:grid-cols-3 gap-4">
                <div className="bg-card border border-border rounded-lg p-4">
                  <div className="flex items-center space-x-3 mb-3">
                    <Icon name="Video" size={20} className="text-accent" />
                    <h4 className="font-semibold text-primary">Video Tutorials</h4>
                  </div>
                  <p className="text-text-secondary text-sm mb-3">
                    Watch step-by-step tutorials to learn FloatChat features
                  </p>
                  <Button variant="outline" size="sm" fullWidth>
                    Watch Now
                  </Button>
                </div>

                <div className="bg-card border border-border rounded-lg p-4">
                  <div className="flex items-center space-x-3 mb-3">
                    <Icon name="Download" size={20} className="text-accent" />
                    <h4 className="font-semibold text-primary">User Guide</h4>
                  </div>
                  <p className="text-text-secondary text-sm mb-3">
                    Download our comprehensive user guide (PDF)
                  </p>
                  <Button variant="outline" size="sm" fullWidth>
                    Download
                  </Button>
                </div>

                <div className="bg-card border border-border rounded-lg p-4">
                  <div className="flex items-center space-x-3 mb-3">
                    <Icon name="Users" size={20} className="text-accent" />
                    <h4 className="font-semibold text-primary">Community</h4>
                  </div>
                  <p className="text-text-secondary text-sm mb-3">
                    Join our community forum for tips and discussions
                  </p>
                  <Button variant="outline" size="sm" fullWidth>
                    Join Forum
                  </Button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Help;
