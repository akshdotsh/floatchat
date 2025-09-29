import React, { useState } from 'react';
import Header from '../../components/ui/Header';
import Icon from '../../components/AppIcon';
import Button from '../../components/ui/Button';
import LearningPathCard from './components/LearningPathCard';
import CurriculumBuilder from './components/CurriculumBuilder';
import ClassroomModule from './components/ClassroomModule';
import InteractiveDemo from './components/InteractiveDemo';
import GlossarySection from './components/GlossarySection';
import ProgressTracker from './components/ProgressTracker';

const EducationalHub = () => {
  const [activeTab, setActiveTab] = useState('paths');
  const [selectedPath, setSelectedPath] = useState(null);

  // Mock learning paths data
  const learningPaths = [
    {
      id: 1,
      title: "Ocean Basics for Beginners",
      description: "Start your journey into oceanography with fundamental concepts about ocean structure, properties, and basic measurements. Perfect for students new to marine science.",
      difficulty: "Beginner",
      duration: "2-3 hours",
      modules: 6,
      enrolled: "1,234 students",
      progress: 0,
      icon: "Waves",
      gradient: "from-accent to-research-blue",
      badges: []
    },
    {
      id: 2,
      title: "Understanding ARGO Data",
      description: "Learn how autonomous floats collect ocean data and how to interpret temperature, salinity, and pressure measurements from real scientific instruments.",
      difficulty: "Intermediate",
      duration: "4-5 hours",
      modules: 8,
      enrolled: "856 students",
      progress: 35,
      icon: "BarChart3",
      gradient: "from-research-blue to-breakthrough-orange",
      badges: ["Data Explorer", "ARGO Expert"]
    },
    {
      id: 3,
      title: "Climate Change Indicators",
      description: "Explore how ocean data reveals climate change patterns, including sea level rise, ocean warming, and acidification trends over time.",
      difficulty: "Intermediate",
      duration: "3-4 hours",
      modules: 7,
      enrolled: "692 students",
      progress: 0,
      icon: "Thermometer",
      gradient: "from-warning to-error",
      badges: []
    },
    {
      id: 4,
      title: "Advanced Data Analysis Techniques",
      description: "Master statistical analysis, data visualization, and research methodologies used by professional oceanographers in their scientific work.",
      difficulty: "Advanced",
      duration: "6-8 hours",
      modules: 12,
      enrolled: "324 students",
      progress: 75,
      icon: "TrendingUp",
      gradient: "from-ocean-deep to-accent",
      badges: ["Data Scientist", "Research Pro", "Visualization Master"]
    }
  ];

  // Mock classroom modules data
  const classroomModules = [
    {
      id: 1,
      title: "Ocean Temperature Patterns",
      description: "Interactive lesson exploring how ocean temperature varies with depth, season, and location using real ARGO float data.",
      gradeLevel: "Middle School",
      subject: "Ocean Science",
      duration: "45 minutes",
      students: "2,156",
      downloads: "1,234",
      rating: 4.8,
      reviews: 156,
      thumbnail: "https://images.unsplash.com/photo-1559827260-dc66d52bef19?w=400&h=300&fit=crop",
      objectives: [
        "Understand how ocean temperature changes with depth",
        "Identify seasonal temperature patterns",
        "Compare temperature data from different ocean regions",
        "Interpret temperature profile graphs"
      ],
      materials: [
        { name: "Student Worksheet", icon: "FileText" },
        { name: "Presentation Slides", icon: "Monitor" },
        { name: "Data Analysis Guide", icon: "BarChart3" },
        { name: "Assessment Rubric", icon: "CheckSquare" }
      ],
      standards: ["NGSS MS-ESS2-6", "NGSS MS-ETS1-1", "Common Core Math 6.SP"]
    },
    {
      id: 2,
      title: "Salinity and Ocean Circulation",
      description: "Hands-on exploration of how salt content affects ocean currents and global circulation patterns.",
      gradeLevel: "High School",
      subject: "Climate Studies",
      duration: "90 minutes",
      students: "1,892",
      downloads: "987",
      rating: 4.9,
      reviews: 203,
      thumbnail: "https://images.unsplash.com/photo-1505142468610-359e7d316be0?w=400&h=300&fit=crop",
      objectives: [
        "Explain the relationship between salinity and density",
        "Describe thermohaline circulation patterns",
        "Analyze salinity data from different ocean basins",
        "Connect ocean circulation to climate patterns"
      ],
      materials: [
        { name: "Lab Instructions", icon: "FileText" },
        { name: "Data Visualization Tool", icon: "Globe" },
        { name: "Video Resources", icon: "Play" },
        { name: "Quiz Questions", icon: "HelpCircle" }
      ],
      standards: ["NGSS HS-ESS2-2", "NGSS HS-ESS3-5", "AP Environmental Science"]
    },
    {
      id: 3,
      title: "Marine Ecosystem Health",
      description: "Investigate how ocean conditions affect marine life using biological and physical oceanographic data.",
      gradeLevel: "Elementary",
      subject: "Ocean Science",
      duration: "30 minutes",
      students: "3,421",
      downloads: "2,156",
      rating: 4.7,
      reviews: 89,
      thumbnail: "https://images.unsplash.com/photo-1583212292454-1fe6229603b7?w=400&h=300&fit=crop",
      objectives: [
        "Identify factors that affect marine life",
        "Recognize healthy vs. unhealthy ocean conditions",
        "Connect ocean data to ecosystem health",
        "Understand human impacts on ocean ecosystems"
      ],
      materials: [
        { name: "Activity Sheets", icon: "FileText" },
        { name: "Coloring Pages", icon: "Palette" },
        { name: "Story Cards", icon: "BookOpen" },
        { name: "Parent Guide", icon: "Users" }
      ],
      standards: ["NGSS K-ESS3-1", "NGSS 2-LS4-1", "Common Core ELA K-2"]
    }
  ];

  // Mock interactive demo data
  const interactiveDemo = {
    id: 1,
    title: "Exploring Ocean Temperature Layers",
    description: "Learn how ocean temperature changes with depth through interactive data exploration",
    icon: "Thermometer",
    estimatedTime: "15-20 minutes",
    steps: [
      {
        title: "Understanding Ocean Layers",
        instruction: "The ocean has distinct temperature layers. Let's explore how temperature changes as we go deeper.",
        type: "chart",
        concepts: [
          "Surface waters are warmed by sunlight",
          "Temperature decreases rapidly in the thermocline",
          "Deep waters are cold and stable"
        ]
      },
      {
        title: "Seasonal Variations",
        instruction: "Ocean temperature patterns change throughout the year. Observe how surface temperatures vary by season.",
        type: "chart",
        question: {
          id: "seasonal",
          text: "Which season shows the highest surface ocean temperatures?",
          options: [
            { value: "spring", text: "Spring (March-May)" },
            { value: "summer", text: "Summer (June-August)" },
            { value: "fall", text: "Fall (September-November)" },
            { value: "winter", text: "Winter (December-February)" }
          ],
          explanation: "Summer months show the highest surface temperatures because the ocean receives the most direct sunlight and has had time to warm up from spring heating."
        },
        concepts: [
          "Surface waters respond to seasonal changes",
          "Deep waters remain relatively stable",
          "Seasonal mixing affects temperature distribution"
        ]
      },
      {
        title: "Global Temperature Patterns",
        instruction: "Temperature varies across different ocean regions. Explore global patterns using ARGO float data.",
        type: "map",
        question: {
          id: "global",
          text: "Why are tropical oceans warmer than polar oceans?",
          options: [
            { value: "depth", text: "Tropical oceans are shallower" },
            { value: "sunlight", text: "Tropical regions receive more direct sunlight" },
            { value: "currents", text: "Warm currents flow only in tropical areas" },
            { value: "salinity", text: "Tropical oceans have higher salinity" }
          ],
          explanation: "Tropical regions receive more direct sunlight year-round due to Earth's tilt and curvature, leading to higher ocean temperatures near the equator."
        },
        concepts: [
          "Solar radiation varies by latitude",
          "Ocean currents redistribute heat",
          "Geographic location affects temperature patterns"
        ]
      }
    ]
  };

  const tabs = [
    { id: 'paths', label: 'Learning Paths', icon: 'BookOpen' },
    { id: 'modules', label: 'Classroom Modules', icon: 'GraduationCap' },
    { id: 'builder', label: 'Curriculum Builder', icon: 'Settings' },
    { id: 'demo', label: 'Interactive Demo', icon: 'Play' },
    { id: 'glossary', label: 'Glossary', icon: 'Search' },
    { id: 'progress', label: 'Progress Tracker', icon: 'TrendingUp' }
  ];

  const handleStartPath = (pathId) => {
    console.log(`Starting learning path: ${pathId}`);
    // Navigate to learning path content
  };

  const handleSaveCurriculum = (curriculum) => {
    console.log('Saving curriculum:', curriculum);
    // Save curriculum logic
  };

  const handleDownloadModule = (moduleId) => {
    console.log(`Downloading module: ${moduleId}`);
    // Download module logic
  };

  const handlePreviewModule = (moduleId) => {
    console.log(`Previewing module: ${moduleId}`);
    // Preview module logic
  };

  const handleCompleteDemo = (demoId, answers) => {
    console.log('Demo completed:', { demoId, answers });
    // Handle demo completion
  };

  const handleExportReport = (timeframe) => {
    console.log(`Exporting progress report for: ${timeframe}`);
    // Export report logic
  };

  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main className="pt-16">
        {/* Hero Section */}
        <section className="bg-gradient-to-br from-ocean-deep via-ocean-surface to-primary py-16">
          <div className="max-w-7xl mx-auto px-6">
            <div className="text-center text-white">
              <div className="flex items-center justify-center mb-6">
                <div className="p-4 bg-white/10 backdrop-blur-sm rounded-2xl">
                  <Icon name="GraduationCap" size={48} className="text-accent" />
                </div>
              </div>
              <h1 className="text-4xl md:text-5xl font-bold mb-4">
                Educational Hub
              </h1>
              <p className="text-xl text-white/80 mb-8 max-w-3xl mx-auto">
                Transform ocean science education with interactive learning paths, hands-on data exploration, 
                and comprehensive teaching resources designed for all grade levels.
              </p>
              <div className="flex items-center justify-center space-x-4">
                <Button
                  variant="default"
                  size="lg"
                  className="bg-accent hover:bg-accent/90 text-accent-foreground"
                  iconName="Play"
                  iconPosition="left"
                >
                  Start Learning
                </Button>
                <Button
                  variant="outline"
                  size="lg"
                  className="border-white/30 text-white hover:bg-white/10"
                  iconName="BookOpen"
                  iconPosition="left"
                >
                  Browse Resources
                </Button>
              </div>
            </div>
          </div>
        </section>

        {/* Navigation Tabs */}
        <section className="bg-card border-b border-border sticky top-16 z-40">
          <div className="max-w-7xl mx-auto px-6">
            <div className="flex items-center space-x-1 overflow-x-auto py-4">
              {tabs?.map((tab) => (
                <button
                  key={tab?.id}
                  onClick={() => setActiveTab(tab?.id)}
                  className={`flex items-center space-x-2 px-4 py-2 rounded-lg text-sm font-medium transition-all duration-300 whitespace-nowrap ${
                    activeTab === tab?.id
                      ? 'bg-accent/10 text-accent border border-accent/20 shadow-discovery'
                      : 'text-text-secondary hover:text-primary hover:bg-muted/50'
                  }`}
                >
                  <Icon name={tab?.icon} size={16} />
                  <span>{tab?.label}</span>
                </button>
              ))}
            </div>
          </div>
        </section>

        {/* Content Sections */}
        <section className="py-12">
          <div className="max-w-7xl mx-auto px-6">
            {/* Learning Paths */}
            {activeTab === 'paths' && (
              <div>
                <div className="text-center mb-12">
                  <h2 className="text-3xl font-bold text-primary mb-4">Guided Learning Paths</h2>
                  <p className="text-text-secondary max-w-2xl mx-auto">
                    Choose from structured learning journeys designed to build oceanographic knowledge 
                    progressively, from basic concepts to advanced data analysis techniques.
                  </p>
                </div>
                
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                  {learningPaths?.map((path) => (
                    <LearningPathCard
                      key={path?.id}
                      path={path}
                      onStart={handleStartPath}
                    />
                  ))}
                </div>
              </div>
            )}

            {/* Classroom Modules */}
            {activeTab === 'modules' && (
              <div>
                <div className="text-center mb-12">
                  <h2 className="text-3xl font-bold text-primary mb-4">Pre-Built Classroom Modules</h2>
                  <p className="text-text-secondary max-w-2xl mx-auto">
                    Ready-to-use lesson plans with downloadable materials, aligned with education standards 
                    and optimized for classroom projection and student engagement.
                  </p>
                </div>
                
                <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-8">
                  {classroomModules?.map((module) => (
                    <ClassroomModule
                      key={module.id}
                      module={module}
                      onDownload={handleDownloadModule}
                      onPreview={handlePreviewModule}
                    />
                  ))}
                </div>
              </div>
            )}

            {/* Curriculum Builder */}
            {activeTab === 'builder' && (
              <div>
                <div className="text-center mb-12">
                  <h2 className="text-3xl font-bold text-primary mb-4">Custom Curriculum Builder</h2>
                  <p className="text-text-secondary max-w-2xl mx-auto">
                    Create personalized learning experiences by combining datasets, visualization exercises, 
                    and assessment tools tailored to your specific educational goals.
                  </p>
                </div>
                
                <CurriculumBuilder onSave={handleSaveCurriculum} />
              </div>
            )}

            {/* Interactive Demo */}
            {activeTab === 'demo' && (
              <div>
                <div className="text-center mb-12">
                  <h2 className="text-3xl font-bold text-primary mb-4">Interactive Demonstrations</h2>
                  <p className="text-text-secondary max-w-2xl mx-auto">
                    Experience hands-on learning with real ocean data through guided tutorials 
                    that combine scientific concepts with interactive visualizations.
                  </p>
                </div>
                
                <div className="max-w-4xl mx-auto">
                  <InteractiveDemo
                    demo={interactiveDemo}
                    onComplete={handleCompleteDemo}
                  />
                </div>
              </div>
            )}

            {/* Glossary */}
            {activeTab === 'glossary' && (
              <div>
                <div className="text-center mb-12">
                  <h2 className="text-3xl font-bold text-primary mb-4">Ocean Science Glossary</h2>
                  <p className="text-text-secondary max-w-2xl mx-auto">
                    Comprehensive definitions of oceanographic terms with visual examples, 
                    pronunciation guides, and suggested data queries to explore each concept.
                  </p>
                </div>
                
                <GlossarySection />
              </div>
            )}

            {/* Progress Tracker */}
            {activeTab === 'progress' && (
              <div>
                <div className="text-center mb-12">
                  <h2 className="text-3xl font-bold text-primary mb-4">Student Progress Tracking</h2>
                  <p className="text-text-secondary max-w-2xl mx-auto">
                    Monitor student engagement, track learning outcomes, and identify areas 
                    where additional support may be needed across all educational activities.
                  </p>
                </div>
                
                <ProgressTracker 
                  studentData={[]} 
                  onExportReport={handleExportReport} 
                />
              </div>
            )}
          </div>
        </section>

        {/* Call to Action */}
        <section className="bg-gradient-to-r from-accent/10 to-research-blue/10 py-16">
          <div className="max-w-4xl mx-auto px-6 text-center">
            <h2 className="text-3xl font-bold text-primary mb-4">
              Ready to Transform Ocean Education?
            </h2>
            <p className="text-text-secondary text-lg mb-8">
              Join thousands of educators worldwide who are using FloatChat to make ocean science 
              accessible, engaging, and impactful for students of all ages.
            </p>
            <div className="flex items-center justify-center space-x-4">
              <Button
                variant="default"
                size="lg"
                className="bg-accent hover:bg-accent/90 text-accent-foreground"
                iconName="UserPlus"
                iconPosition="left"
              >
                Create Educator Account
              </Button>
              <Button
                variant="outline"
                size="lg"
                iconName="MessageCircle"
                iconPosition="left"
              >
                Contact Support
              </Button>
            </div>
          </div>
        </section>
      </main>
      {/* Footer */}
      <footer className="bg-ocean-deep text-white py-12">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            <div className="col-span-1 md:col-span-2">
              <div className="flex items-center space-x-3 mb-4">
                <div className="w-10 h-10 bg-gradient-to-br from-accent to-research-blue rounded-lg flex items-center justify-center">
                  <Icon name="GraduationCap" size={24} className="text-white" />
                </div>
                <div>
                  <h3 className="text-xl font-bold">FloatChat Education</h3>
                  <p className="text-white/60 text-sm">Ocean Intelligence for Learning</p>
                </div>
              </div>
              <p className="text-white/80 mb-4">
                Empowering educators and students with accessible ocean science data and interactive learning experiences.
              </p>
            </div>
            
            <div>
              <h4 className="font-semibold mb-4">Resources</h4>
              <ul className="space-y-2 text-white/80">
                <li><a href="#" className="hover:text-accent transition-colors">Learning Paths</a></li>
                <li><a href="#" className="hover:text-accent transition-colors">Classroom Modules</a></li>
                <li><a href="#" className="hover:text-accent transition-colors">Teacher Guides</a></li>
                <li><a href="#" className="hover:text-accent transition-colors">Standards Alignment</a></li>
              </ul>
            </div>
            
            <div>
              <h4 className="font-semibold mb-4">Support</h4>
              <ul className="space-y-2 text-white/80">
                <li><a href="#" className="hover:text-accent transition-colors">Help Center</a></li>
                <li><a href="#" className="hover:text-accent transition-colors">Training Webinars</a></li>
                <li><a href="#" className="hover:text-accent transition-colors">Community Forum</a></li>
                <li><a href="#" className="hover:text-accent transition-colors">Contact Us</a></li>
              </ul>
            </div>
          </div>
          
          <div className="border-t border-white/20 mt-8 pt-8 text-center text-white/60">
            <p>&copy; {new Date()?.getFullYear()} FloatChat Educational Hub. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default EducationalHub;