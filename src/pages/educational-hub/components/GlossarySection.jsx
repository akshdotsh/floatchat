import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';
import Input from '../../../components/ui/Input';
import Button from '../../../components/ui/Button';

const GlossarySection = ({ className = '' }) => {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [expandedTerm, setExpandedTerm] = useState(null);

  const glossaryTerms = [
    {
      id: 1,
      term: "ARGO Float",
      category: "instruments",
      definition: "An autonomous profiling float that drifts with ocean currents and measures temperature, salinity, and pressure as it moves vertically through the water column.",
      pronunciation: "AR-go",
      relatedTerms: ["Salinity", "Temperature Profile", "Ocean Currents"],
      visualExample: "https://images.unsplash.com/photo-1559827260-dc66d52bef19?w=400&h=200&fit=crop",
      dataQuery: "Show me ARGO float data from the Pacific Ocean"
    },
    {
      id: 2,
      term: "Thermohaline Circulation",
      category: "oceanography",
      definition: "The global ocean circulation driven by differences in water density, which is controlled by temperature (thermo) and salinity (haline). This circulation pattern affects global climate.",
      pronunciation: "THER-mo-hay-line",
      relatedTerms: ["Ocean Currents", "Salinity", "Temperature", "Global Conveyor Belt"],
      visualExample: "https://images.unsplash.com/photo-1505142468610-359e7d316be0?w=400&h=200&fit=crop",
      dataQuery: "Show temperature and salinity patterns in the Atlantic"
    },
    {
      id: 3,
      term: "Salinity",
      category: "measurements",
      definition: "The concentration of dissolved salts in seawater, typically measured in practical salinity units (PSU) or parts per thousand (ppt). Average ocean salinity is about 35 PSU.",
      pronunciation: "sa-LIN-i-ty",
      relatedTerms: ["Conductivity", "Density", "ARGO Float", "Thermohaline Circulation"],
      visualExample: "https://images.unsplash.com/photo-1583212292454-1fe6229603b7?w=400&h=200&fit=crop",
      dataQuery: "Compare salinity levels between different ocean basins"
    },
    {
      id: 4,
      term: "Mixed Layer Depth",
      category: "oceanography",
      definition: "The depth of the upper ocean layer where temperature and salinity are relatively uniform due to wind and wave mixing. This layer is crucial for marine life and climate.",
      pronunciation: "MIXED LAY-er",
      relatedTerms: ["Temperature Profile", "Stratification", "Seasonal Variation"],
      visualExample: "https://images.unsplash.com/photo-1559827260-dc66d52bef19?w=400&h=200&fit=crop",
      dataQuery: "Show seasonal changes in mixed layer depth"
    },
    {
      id: 5,
      term: "Ocean Acidification",
      category: "climate",
      definition: "The ongoing decrease in ocean pH caused by absorption of carbon dioxide from the atmosphere. This process affects marine ecosystems and shell-forming organisms.",
      pronunciation: "a-SID-i-fi-KAY-shun",
      relatedTerms: ["pH", "Carbon Dioxide", "Climate Change", "Marine Ecosystems"],
      visualExample: "https://images.unsplash.com/photo-1583212292454-1fe6229603b7?w=400&h=200&fit=crop",
      dataQuery: "Show pH trends in ocean surface waters"
    },
    {
      id: 6,
      term: "Upwelling",
      category: "oceanography",
      definition: "The process where deep, cold, nutrient-rich water rises to the surface, typically along coastlines. This phenomenon supports productive marine ecosystems.",
      pronunciation: "UP-well-ing",
      relatedTerms: ["Nutrients", "Primary Productivity", "Coastal Currents", "Ekman Transport"],
      visualExample: "https://images.unsplash.com/photo-1505142468610-359e7d316be0?w=400&h=200&fit=crop",
      dataQuery: "Identify upwelling regions using temperature data"
    }
  ];

  const categories = [
    { value: 'all', label: 'All Terms', icon: 'BookOpen' },
    { value: 'instruments', label: 'Instruments', icon: 'Settings' },
    { value: 'oceanography', label: 'Oceanography', icon: 'Waves' },
    { value: 'measurements', label: 'Measurements', icon: 'BarChart3' },
    { value: 'climate', label: 'Climate', icon: 'Thermometer' }
  ];

  const filteredTerms = glossaryTerms?.filter(term => {
    const matchesSearch = term?.term?.toLowerCase()?.includes(searchTerm?.toLowerCase()) ||
                         term?.definition?.toLowerCase()?.includes(searchTerm?.toLowerCase());
    const matchesCategory = selectedCategory === 'all' || term?.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  const handleTermClick = (termId) => {
    setExpandedTerm(expandedTerm === termId ? null : termId);
  };

  const handleTryQuery = (query) => {
    console.log(`Trying query: ${query}`);
    // This would integrate with the main chat interface
  };

  return (
    <div className={`bg-card border border-border rounded-xl p-6 ${className}`}>
      {/* Header */}
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center space-x-3">
          <div className="p-2 bg-accent/10 rounded-lg">
            <Icon name="BookOpen" size={20} className="text-accent" />
          </div>
          <div>
            <h3 className="text-xl font-semibold text-primary">Ocean Science Glossary</h3>
            <p className="text-text-secondary text-sm">Explore key terms with visual examples and data queries</p>
          </div>
        </div>
        <div className="text-sm text-text-secondary">
          {filteredTerms?.length} term{filteredTerms?.length !== 1 ? 's' : ''}
        </div>
      </div>
      {/* Search and Filter */}
      <div className="mb-6">
        <div className="mb-4">
          <Input
            type="search"
            placeholder="Search terms or definitions..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e?.target?.value)}
            className="w-full"
          />
        </div>

        <div className="flex flex-wrap gap-2">
          {categories?.map((category) => (
            <button
              key={category?.value}
              onClick={() => setSelectedCategory(category?.value)}
              className={`flex items-center space-x-2 px-3 py-2 rounded-lg text-sm font-medium transition-all duration-200 ${
                selectedCategory === category?.value
                  ? 'bg-accent/10 text-accent border border-accent/20' :'bg-muted/30 text-text-secondary hover:text-primary hover:bg-muted/50'
              }`}
            >
              <Icon name={category?.icon} size={14} />
              <span>{category?.label}</span>
            </button>
          ))}
        </div>
      </div>
      {/* Terms List */}
      <div className="space-y-3">
        {filteredTerms?.map((term) => (
          <div
            key={term?.id}
            className={`border border-border rounded-lg overflow-hidden transition-all duration-300 ${
              expandedTerm === term?.id ? 'shadow-md' : 'hover:shadow-sm'
            }`}
          >
            <button
              onClick={() => handleTermClick(term?.id)}
              className="w-full p-4 text-left hover:bg-muted/20 transition-colors duration-200"
            >
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-3">
                  <div className="flex-shrink-0">
                    <div className="w-8 h-8 bg-accent/20 rounded-full flex items-center justify-center">
                      <span className="text-accent font-semibold text-sm">
                        {term?.term?.charAt(0)}
                      </span>
                    </div>
                  </div>
                  <div>
                    <h4 className="font-semibold text-primary">{term?.term}</h4>
                    <p className="text-xs text-text-secondary">
                      {term?.pronunciation} • {categories?.find(c => c?.value === term?.category)?.label}
                    </p>
                  </div>
                </div>
                <Icon 
                  name={expandedTerm === term?.id ? "ChevronUp" : "ChevronDown"} 
                  size={16} 
                  className="text-text-secondary" 
                />
              </div>
            </button>

            {expandedTerm === term?.id && (
              <div className="border-t border-border bg-muted/10">
                <div className="p-4 space-y-4">
                  {/* Definition */}
                  <div>
                    <h5 className="text-sm font-semibold text-primary mb-2">Definition</h5>
                    <p className="text-sm text-text-secondary">{term?.definition}</p>
                  </div>

                  {/* Visual Example */}
                  <div>
                    <h5 className="text-sm font-semibold text-primary mb-2">Visual Example</h5>
                    <div className="w-full h-32 rounded-lg overflow-hidden">
                      <img
                        src={term?.visualExample}
                        alt={`Visual example of ${term?.term}`}
                        className="w-full h-full object-cover"
                        onError={(e) => {
                          e.target.src = '/assets/images/no_image.png';
                        }}
                      />
                    </div>
                  </div>

                  {/* Related Terms */}
                  <div>
                    <h5 className="text-sm font-semibold text-primary mb-2">Related Terms</h5>
                    <div className="flex flex-wrap gap-2">
                      {term?.relatedTerms?.map((relatedTerm, index) => (
                        <span
                          key={index}
                          className="px-2 py-1 bg-accent/10 text-accent text-xs rounded-md cursor-pointer hover:bg-accent/20 transition-colors duration-200"
                          onClick={() => setSearchTerm(relatedTerm)}
                        >
                          {relatedTerm}
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* Try Data Query */}
                  <div>
                    <h5 className="text-sm font-semibold text-primary mb-2">Try This Query</h5>
                    <div className="flex items-center justify-between p-3 bg-background border border-border rounded-lg">
                      <span className="text-sm text-text-secondary font-mono">
                        "{term?.dataQuery}"
                      </span>
                      <Button
                        variant="outline"
                        size="sm"
                        onClick={() => handleTryQuery(term?.dataQuery)}
                        iconName="Play"
                        iconPosition="left"
                      >
                        Try Query
                      </Button>
                    </div>
                  </div>
                </div>
              </div>
            )}
          </div>
        ))}
      </div>
      {filteredTerms?.length === 0 && (
        <div className="text-center py-8">
          <Icon name="Search" size={48} className="text-muted mx-auto mb-4" />
          <h4 className="text-lg font-semibold text-primary mb-2">No terms found</h4>
          <p className="text-text-secondary">
            Try adjusting your search or selecting a different category.
          </p>
        </div>
      )}
    </div>
  );
};

export default GlossarySection;