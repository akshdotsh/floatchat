import React from 'react';
import Icon from '../../../components/AppIcon';

const CategoryTabs = ({ activeTab, onTabChange }) => {
  const categories = [
    {
      id: 'recent',
      name: 'Recent Breakthroughs',
      icon: 'Zap',
      count: 24,
      description: 'Latest discoveries from the past 30 days'
    },
    {
      id: 'popular',
      name: 'Most Shared',
      icon: 'TrendingUp',
      count: 156,
      description: 'Community favorites and viral discoveries'
    },
    {
      id: 'educational',
      name: 'Educational Highlights',
      icon: 'GraduationCap',
      count: 89,
      description: 'Perfect for teaching and learning'
    },
    {
      id: 'collaborative',
      name: 'Collaborative Research',
      icon: 'Users',
      count: 67,
      description: 'Multi-institutional research projects'
    },
    {
      id: 'innovative',
      name: 'Innovative Methods',
      icon: 'Lightbulb',
      count: 43,
      description: 'Novel approaches and methodologies'
    }
  ];

  return (
    <div className="mb-8">
      <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between mb-6">
        <div>
          <h2 className="text-2xl font-bold text-primary mb-2">Explore by Category</h2>
          <p className="text-text-secondary">
            Discover research organized by impact, popularity, and educational value
          </p>
        </div>
      </div>
      {/* Desktop Tabs */}
      <div className="hidden lg:flex bg-muted/30 rounded-xl p-2 border border-border">
        {categories?.map((category) => (
          <button
            key={category?.id}
            onClick={() => onTabChange(category?.id)}
            className={`
              flex-1 flex items-center justify-center space-x-3 px-4 py-3 rounded-lg
              text-sm font-medium transition-all duration-300 relative group
              ${activeTab === category?.id
                ? 'bg-background text-primary shadow-sm border border-border'
                : 'text-text-secondary hover:text-primary hover:bg-background/50'
              }
            `}
          >
            <Icon 
              name={category?.icon} 
              size={16} 
              className={`${activeTab === category?.id ? 'text-accent' : ''}`}
            />
            <span>{category?.name}</span>
            <span className={`
              px-2 py-0.5 rounded-full text-xs font-medium
              ${activeTab === category?.id 
                ? 'bg-accent/10 text-accent' :'bg-muted text-text-secondary'
              }
            `}>
              {category?.count}
            </span>

            {/* Tooltip */}
            <div className="absolute bottom-full mb-2 left-1/2 transform -translate-x-1/2 px-3 py-2 bg-popover border border-border rounded-lg shadow-lg opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-300 whitespace-nowrap z-50">
              <p className="text-sm text-popover-foreground">{category?.description}</p>
              <div className="absolute top-full left-1/2 transform -translate-x-1/2 w-2 h-2 bg-popover border-r border-b border-border rotate-45"></div>
            </div>
          </button>
        ))}
      </div>
      {/* Mobile Tabs */}
      <div className="lg:hidden">
        <div className="flex overflow-x-auto scrollbar-hide space-x-3 pb-4">
          {categories?.map((category) => (
            <button
              key={category?.id}
              onClick={() => onTabChange(category?.id)}
              className={`
                flex items-center space-x-2 px-4 py-3 rounded-lg whitespace-nowrap
                text-sm font-medium transition-all duration-300 flex-shrink-0
                ${activeTab === category?.id
                  ? 'bg-accent/10 text-accent border border-accent/20' :'bg-card text-text-secondary hover:text-primary border border-border'
                }
              `}
            >
              <Icon name={category?.icon} size={16} />
              <span>{category?.name}</span>
              <span className={`
                px-2 py-0.5 rounded-full text-xs font-medium
                ${activeTab === category?.id 
                  ? 'bg-accent/20 text-accent' :'bg-muted text-text-secondary'
                }
              `}>
                {category?.count}
              </span>
            </button>
          ))}
        </div>

        {/* Mobile Category Description */}
        <div className="mt-4 p-4 bg-muted/30 rounded-lg border border-border">
          <div className="flex items-center space-x-3">
            <div className="w-8 h-8 bg-accent/10 rounded-lg flex items-center justify-center">
              <Icon 
                name={categories?.find(cat => cat?.id === activeTab)?.icon || 'Info'} 
                size={16} 
                className="text-accent"
              />
            </div>
            <div>
              <h3 className="font-medium text-primary">
                {categories?.find(cat => cat?.id === activeTab)?.name}
              </h3>
              <p className="text-sm text-text-secondary">
                {categories?.find(cat => cat?.id === activeTab)?.description}
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CategoryTabs;