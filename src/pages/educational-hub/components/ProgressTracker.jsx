import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const ProgressTracker = ({ studentData, onExportReport, className = '' }) => {
  const [selectedTimeframe, setSelectedTimeframe] = useState('week');
  const [selectedStudent, setSelectedStudent] = useState('all');

  const timeframes = [
    { value: 'week', label: 'This Week' },
    { value: 'month', label: 'This Month' },
    { value: 'semester', label: 'This Semester' },
    { value: 'year', label: 'This Year' }
  ];

  const mockStudentProgress = [
    {
      id: 1,
      name: "Emma Johnson",
      avatar: "https://randomuser.me/api/portraits/women/1.jpg",
      totalModules: 12,
      completedModules: 8,
      currentModule: "Ocean Temperature Analysis",
      timeSpent: "4h 32m",
      badges: 5,
      lastActive: "2 hours ago",
      strengths: ["Data Interpretation", "Chart Reading"],
      needsHelp: ["Statistical Analysis"],
      recentActivity: [
        { type: "completed", module: "ARGO Float Basics", timestamp: "2 hours ago" },
        { type: "started", module: "Ocean Temperature Analysis", timestamp: "1 day ago" },
        { type: "badge", achievement: "Data Explorer", timestamp: "2 days ago" }
      ]
    },
    {
      id: 2,
      name: "Marcus Chen",
      avatar: "https://randomuser.me/api/portraits/men/2.jpg",
      totalModules: 12,
      completedModules: 10,
      currentModule: "Climate Change Indicators",
      timeSpent: "6h 15m",
      badges: 7,
      lastActive: "1 hour ago",
      strengths: ["Problem Solving", "Critical Thinking"],
      needsHelp: ["Data Visualization"],
      recentActivity: [
        { type: "completed", module: "Salinity Patterns", timestamp: "1 hour ago" },
        { type: "completed", module: "Ocean Currents", timestamp: "1 day ago" },
        { type: "badge", achievement: "Ocean Expert", timestamp: "1 day ago" }
      ]
    },
    {
      id: 3,
      name: "Sofia Rodriguez",
      avatar: "https://randomuser.me/api/portraits/women/3.jpg",
      totalModules: 12,
      completedModules: 6,
      currentModule: "Understanding ARGO Data",
      timeSpent: "3h 45m",
      badges: 3,
      lastActive: "3 hours ago",
      strengths: ["Attention to Detail"],
      needsHelp: ["Mathematical Concepts", "Graph Interpretation"],
      recentActivity: [
        { type: "started", module: "Understanding ARGO Data", timestamp: "3 hours ago" },
        { type: "completed", module: "Ocean Basics", timestamp: "2 days ago" },
        { type: "badge", achievement: "First Steps", timestamp: "3 days ago" }
      ]
    }
  ];

  const classOverview = {
    totalStudents: 24,
    activeStudents: 18,
    averageProgress: 67,
    totalTimeSpent: "156h 32m",
    completedModules: 192,
    badgesEarned: 89,
    topPerformers: ["Marcus Chen", "Emma Johnson", "Alex Thompson"],
    strugglingStudents: ["Sofia Rodriguez", "James Wilson"]
  };

  const getProgressColor = (progress) => {
    if (progress >= 80) return 'text-success bg-success/10';
    if (progress >= 60) return 'text-warning bg-warning/10';
    return 'text-error bg-error/10';
  };

  const getActivityIcon = (type) => {
    switch (type) {
      case 'completed':
        return 'CheckCircle';
      case 'started':
        return 'Play';
      case 'badge':
        return 'Award';
      default:
        return 'Activity';
    }
  };

  const getActivityColor = (type) => {
    switch (type) {
      case 'completed':
        return 'text-success';
      case 'started':
        return 'text-accent';
      case 'badge':
        return 'text-warning';
      default:
        return 'text-text-secondary';
    }
  };

  return (
    <div className={`bg-card border border-border rounded-xl p-6 ${className}`}>
      {/* Header */}
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center space-x-3">
          <div className="p-2 bg-accent/10 rounded-lg">
            <Icon name="TrendingUp" size={20} className="text-accent" />
          </div>
          <div>
            <h3 className="text-xl font-semibold text-primary">Progress Tracker</h3>
            <p className="text-text-secondary text-sm">Monitor student engagement and learning outcomes</p>
          </div>
        </div>
        
        <div className="flex items-center space-x-2">
          <select
            value={selectedTimeframe}
            onChange={(e) => setSelectedTimeframe(e?.target?.value)}
            className="px-3 py-2 bg-background border border-border rounded-lg text-sm text-primary focus:outline-none focus:ring-2 focus:ring-accent/20"
          >
            {timeframes?.map((timeframe) => (
              <option key={timeframe?.value} value={timeframe?.value}>
                {timeframe?.label}
              </option>
            ))}
          </select>
          
          <Button
            variant="outline"
            size="sm"
            onClick={() => onExportReport(selectedTimeframe)}
            iconName="Download"
            iconPosition="left"
          >
            Export Report
          </Button>
        </div>
      </div>
      {/* Class Overview */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
        <div className="bg-muted/20 rounded-lg p-4">
          <div className="flex items-center justify-between mb-2">
            <Icon name="Users" size={16} className="text-accent" />
            <span className="text-xs text-text-secondary">Total</span>
          </div>
          <div className="text-2xl font-bold text-primary">{classOverview?.totalStudents}</div>
          <div className="text-xs text-text-secondary">Students</div>
        </div>

        <div className="bg-muted/20 rounded-lg p-4">
          <div className="flex items-center justify-between mb-2">
            <Icon name="Activity" size={16} className="text-success" />
            <span className="text-xs text-text-secondary">Active</span>
          </div>
          <div className="text-2xl font-bold text-primary">{classOverview?.activeStudents}</div>
          <div className="text-xs text-text-secondary">This week</div>
        </div>

        <div className="bg-muted/20 rounded-lg p-4">
          <div className="flex items-center justify-between mb-2">
            <Icon name="Target" size={16} className="text-warning" />
            <span className="text-xs text-text-secondary">Average</span>
          </div>
          <div className="text-2xl font-bold text-primary">{classOverview?.averageProgress}%</div>
          <div className="text-xs text-text-secondary">Progress</div>
        </div>

        <div className="bg-muted/20 rounded-lg p-4">
          <div className="flex items-center justify-between mb-2">
            <Icon name="Award" size={16} className="text-breakthrough-orange" />
            <span className="text-xs text-text-secondary">Total</span>
          </div>
          <div className="text-2xl font-bold text-primary">{classOverview?.badgesEarned}</div>
          <div className="text-xs text-text-secondary">Badges</div>
        </div>
      </div>
      {/* Student Progress */}
      <div className="space-y-4">
        <h4 className="text-lg font-semibold text-primary">Individual Student Progress</h4>
        
        {mockStudentProgress?.map((student) => (
          <div key={student?.id} className="border border-border rounded-lg p-4 hover:shadow-sm transition-shadow duration-200">
            <div className="flex items-start justify-between mb-4">
              <div className="flex items-center space-x-3">
                <img
                  src={student?.avatar}
                  alt={student?.name}
                  className="w-10 h-10 rounded-full object-cover"
                  onError={(e) => {
                    e.target.src = '/assets/images/no_image.png';
                  }}
                />
                <div>
                  <h5 className="font-semibold text-primary">{student?.name}</h5>
                  <p className="text-xs text-text-secondary">Last active: {student?.lastActive}</p>
                </div>
              </div>
              
              <div className="text-right">
                <div className={`px-2 py-1 rounded-full text-xs font-medium ${getProgressColor((student?.completedModules / student?.totalModules) * 100)}`}>
                  {Math.round((student?.completedModules / student?.totalModules) * 100)}% Complete
                </div>
              </div>
            </div>

            {/* Progress Bar */}
            <div className="mb-4">
              <div className="flex items-center justify-between text-xs text-text-secondary mb-1">
                <span>Modules: {student?.completedModules}/{student?.totalModules}</span>
                <span>Time: {student?.timeSpent}</span>
              </div>
              <div className="w-full bg-muted rounded-full h-2">
                <div 
                  className="bg-accent rounded-full h-2 transition-all duration-500"
                  style={{ width: `${(student?.completedModules / student?.totalModules) * 100}%` }}
                />
              </div>
            </div>

            {/* Current Module & Stats */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-4">
              <div>
                <h6 className="text-xs font-semibold text-primary mb-1">Current Module</h6>
                <p className="text-sm text-text-secondary">{student?.currentModule}</p>
              </div>
              <div>
                <h6 className="text-xs font-semibold text-primary mb-1">Strengths</h6>
                <div className="flex flex-wrap gap-1">
                  {student?.strengths?.map((strength, index) => (
                    <span key={index} className="px-2 py-1 bg-success/10 text-success text-xs rounded-md">
                      {strength}
                    </span>
                  ))}
                </div>
              </div>
              <div>
                <h6 className="text-xs font-semibold text-primary mb-1">Needs Help</h6>
                <div className="flex flex-wrap gap-1">
                  {student?.needsHelp?.map((area, index) => (
                    <span key={index} className="px-2 py-1 bg-warning/10 text-warning text-xs rounded-md">
                      {area}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            {/* Recent Activity */}
            <div>
              <h6 className="text-xs font-semibold text-primary mb-2">Recent Activity</h6>
              <div className="space-y-2">
                {student?.recentActivity?.slice(0, 2)?.map((activity, index) => (
                  <div key={index} className="flex items-center space-x-3 text-xs">
                    <Icon 
                      name={getActivityIcon(activity?.type)} 
                      size={12} 
                      className={getActivityColor(activity?.type)} 
                    />
                    <span className="text-text-secondary">
                      {activity?.type === 'completed' && 'Completed'}
                      {activity?.type === 'started' && 'Started'}
                      {activity?.type === 'badge' && 'Earned badge'}
                      {' '}
                      <span className="font-medium">{activity?.module || activity?.achievement}</span>
                      {' • '}
                      {activity?.timestamp}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        ))}
      </div>
      {/* Class Insights */}
      <div className="mt-8 pt-6 border-t border-border">
        <h4 className="text-lg font-semibold text-primary mb-4">Class Insights</h4>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="bg-success/5 border border-success/20 rounded-lg p-4">
            <h5 className="text-sm font-semibold text-success mb-2 flex items-center">
              <Icon name="TrendingUp" size={16} className="mr-2" />
              Top Performers
            </h5>
            <ul className="space-y-1">
              {classOverview?.topPerformers?.map((student, index) => (
                <li key={index} className="text-sm text-text-secondary flex items-center">
                  <Icon name="Star" size={12} className="mr-2 text-success" />
                  {student}
                </li>
              ))}
            </ul>
          </div>

          <div className="bg-warning/5 border border-warning/20 rounded-lg p-4">
            <h5 className="text-sm font-semibold text-warning mb-2 flex items-center">
              <Icon name="AlertTriangle" size={16} className="mr-2" />
              Needs Attention
            </h5>
            <ul className="space-y-1">
              {classOverview?.strugglingStudents?.map((student, index) => (
                <li key={index} className="text-sm text-text-secondary flex items-center">
                  <Icon name="HelpCircle" size={12} className="mr-2 text-warning" />
                  {student}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProgressTracker;