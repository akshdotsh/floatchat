import React, { useState, useEffect } from 'react';
import Header from '../../components/ui/Header';
import Sidebar from '../../components/ui/Sidebar';
import GalleryHeader from './components/GalleryHeader';
import FeaturedSection from './components/FeaturedSection';
import CategoryTabs from './components/CategoryTabs';
import GalleryGrid from './components/GalleryGrid';
import StatsOverview from './components/StatsOverview';
import Icon from '../../components/AppIcon';
import Button from '../../components/ui/Button';

const ResearchGallery = () => {
  const [isSidebarCollapsed, setIsSidebarCollapsed] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [selectedType, setSelectedType] = useState('all');
  const [viewMode, setViewMode] = useState('grid');
  const [activeTab, setActiveTab] = useState('recent');
  const [showScrollTop, setShowScrollTop] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setShowScrollTop(window.scrollY > 400);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleSidebarToggle = () => {
    setIsSidebarCollapsed(!isSidebarCollapsed);
  };

  const handleScrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleSearchChange = (query) => {
    setSearchQuery(query);
  };

  const handleCategoryChange = (category) => {
    setSelectedCategory(category);
  };

  const handleTypeChange = (type) => {
    setSelectedType(type);
  };

  const handleViewModeChange = (mode) => {
    setViewMode(mode);
  };

  const handleTabChange = (tab) => {
    setActiveTab(tab);
  };

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <Header />
      
      {/* Sidebar */}
      <Sidebar 
        isCollapsed={isSidebarCollapsed} 
        onToggle={handleSidebarToggle}
      />

      {/* Main Content */}
      <main className={`transition-all duration-300 ${
        isSidebarCollapsed ? 'lg:ml-16' : 'lg:ml-72'
      } pt-16`}>
        {/* Gallery Header with Search and Filters */}
        <GalleryHeader
          searchQuery={searchQuery}
          onSearchChange={handleSearchChange}
          selectedCategory={selectedCategory}
          onCategoryChange={handleCategoryChange}
          selectedType={selectedType}
          onTypeChange={handleTypeChange}
          viewMode={viewMode}
          onViewModeChange={handleViewModeChange}
        />

        {/* Content Container */}
        <div className="max-w-7xl mx-auto px-6 py-8">
          {/* Featured Discoveries Section */}
          <FeaturedSection />

          {/* Community Impact Stats */}
          <StatsOverview />

          {/* Category Navigation */}
          <CategoryTabs 
            activeTab={activeTab}
            onTabChange={handleTabChange}
          />

          {/* Gallery Grid */}
          <div className="mb-12">
            <div className="flex items-center justify-between mb-6">
              <div>
                <h2 className="text-2xl font-bold text-primary mb-2">
                  {activeTab === 'recent' && 'Recent Breakthroughs'}
                  {activeTab === 'popular' && 'Most Shared Discoveries'}
                  {activeTab === 'educational' && 'Educational Highlights'}
                  {activeTab === 'collaborative' && 'Collaborative Research'}
                  {activeTab === 'innovative' && 'Innovative Methods'}
                </h2>
                <p className="text-text-secondary">
                  {searchQuery ? `Showing results for "${searchQuery}"` : 'Explore the latest discoveries and insights'}
                </p>
              </div>
              
              <div className="flex items-center space-x-3">
                <span className="text-sm text-text-secondary">
                  {viewMode === 'grid' ? 'Grid View' : 'List View'}
                </span>
                <Button variant="outline" size="sm" iconName="Filter">
                  Sort by Relevance
                </Button>
              </div>
            </div>

            <GalleryGrid
              viewMode={viewMode}
              activeTab={activeTab}
              searchQuery={searchQuery}
            />
          </div>

          {/* Load More Section */}
          <div className="text-center py-12">
            <div className="mb-6">
              <p className="text-text-secondary mb-4">
                Showing 18 of 2,847 discoveries
              </p>
              <Button
                variant="outline"
                size="lg"
                iconName="ChevronDown"
                iconPosition="right"
                className="hover:bg-accent hover:text-accent-foreground hover:border-accent transition-all duration-200"
              >
                Load More Discoveries
              </Button>
            </div>
            
            <div className="flex items-center justify-center space-x-8 text-sm text-text-secondary">
              <div className="flex items-center space-x-2">
                <Icon name="Filter" size={16} />
                <span>Advanced filtering available</span>
              </div>
              <div className="flex items-center space-x-2">
                <Icon name="Download" size={16} />
                <span>Export search results</span>
              </div>
              <div className="flex items-center space-x-2">
                <Icon name="Bell" size={16} />
                <span>Set up discovery alerts</span>
              </div>
            </div>
          </div>

          {/* Call to Action */}
          <div className="bg-gradient-to-r from-accent/10 to-research-blue/10 rounded-2xl p-8 text-center border border-accent/20">
            <div className="max-w-2xl mx-auto">
              <div className="w-16 h-16 bg-gradient-to-br from-accent to-research-blue rounded-full flex items-center justify-center mx-auto mb-6">
                <Icon name="Lightbulb" size={24} className="text-white" />
              </div>
              <h3 className="text-2xl font-bold text-primary mb-4">
                Share Your Ocean Discovery
              </h3>
              <p className="text-text-secondary mb-6">
                Have you made an interesting discovery using FloatChat? Share it with the global research community and contribute to ocean science advancement.
              </p>
              <div className="flex flex-col sm:flex-row items-center justify-center space-y-3 sm:space-y-0 sm:space-x-4">
                <Button
                  variant="default"
                  size="lg"
                  iconName="Upload"
                  iconPosition="left"
                  className="bg-accent hover:bg-accent/90 text-accent-foreground"
                >
                  Submit Discovery
                </Button>
                <Button
                  variant="outline"
                  size="lg"
                  iconName="BookOpen"
                  iconPosition="left"
                >
                  Publication Guidelines
                </Button>
              </div>
            </div>
          </div>
        </div>

        {/* Scroll to Top Button */}
        {showScrollTop && (
          <button
            onClick={handleScrollToTop}
            className="fixed bottom-8 right-8 w-12 h-12 bg-accent text-accent-foreground rounded-full shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-110 z-40"
          >
            <Icon name="ChevronUp" size={20} className="mx-auto" />
          </button>
        )}
      </main>
    </div>
  );
};

export default ResearchGallery;