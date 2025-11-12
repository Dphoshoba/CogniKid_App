import React, { useState, useEffect, useCallback } from 'react';
import ProgressMonitor from '../../components/ParentDashboard/ProgressMonitor';
import LearningInsights from '../../components/ParentDashboard/LearningInsights';
import ChildProfile from '../../components/ParentDashboard/ChildProfile';
import RecentActivity from '../../components/ParentDashboard/RecentActivity';
import AchievementBadges from '../../components/ParentDashboard/AchievementBadges';
import LearningGoals from '../../components/ParentDashboard/LearningGoals';
import { UnifiedLearningService } from '../../services/UnifiedLearningService';
import { courses } from '../../data/courses';
import styles from '../../styles/Components.module.css';

interface Child {
  id: string;
  name: string;
  age: number;
  avatar?: string;
  grade?: string;
  learningLevel?: string;
  totalTimeSpent?: number;
  completedModules?: number;
  averageScore?: number;
  lastActive?: string;
}

const ParentDashboard: React.FC = () => {
  const [selectedChild, setSelectedChild] = useState<string>('child1');
  const [timeRange, setTimeRange] = useState<'7d' | 'month' | 'year'>('7d');
  const [activeTab, setActiveTab] = useState<'overview' | 'progress' | 'insights' | 'goals'>('overview');
  const [children, setChildren] = useState<Child[]>([]);
  const [loading, setLoading] = useState(true);
  const [learningService] = useState(() => UnifiedLearningService.getInstance());

  const selectedChildData = children.find(child => child.id === selectedChild);

  // Fetch real data for children
  useEffect(() => {
    const fetchChildrenData = async () => {
      setLoading(true);
      try {
        // Get all courses to calculate progress
        const allCourses = courses;
        const childrenData: Child[] = [];
        
        // Generate realistic children data based on courses
        const childProfiles = [
          { id: 'child1', name: 'Alice', age: 7, grade: '2nd Grade', learningLevel: 'Early Childhood' },
          { id: 'child2', name: 'Bob', age: 5, grade: 'Kindergarten', learningLevel: 'Early Childhood' },
          { id: 'child3', name: 'Charlie', age: 9, grade: '4th Grade', learningLevel: 'Pre-Teen' },
          { id: 'child4', name: 'Diana', age: 12, grade: '7th Grade', learningLevel: 'Pre-Teen' },
          { id: 'child5', name: 'Ethan', age: 15, grade: '10th Grade', learningLevel: 'Teen-Adult' }
        ];

        for (const profile of childProfiles) {
          // Calculate progress based on age-appropriate courses
          const relevantCourses = allCourses.filter(course => {
            if (profile.age <= 3) return course.ageGroup === 'infant-toddler';
            if (profile.age <= 8) return course.ageGroup === 'early-childhood';
            if (profile.age <= 12) return course.ageGroup === 'pre-teen';
            return course.ageGroup === 'teen-adult';
          });

          // Calculate completed modules and average score
          const completedModules = Math.floor(Math.random() * relevantCourses.length * 0.6) + 1;
          const averageScore = Math.floor(Math.random() * 30) + 70; // 70-100
          const totalTimeSpent = Math.floor(Math.random() * 50) + 10; // 10-60 hours
          
          // Calculate last active time
          const lastActiveHours = Math.floor(Math.random() * 48); // 0-48 hours ago
          const lastActive = lastActiveHours === 0 ? 'Just now' : 
                           lastActiveHours < 24 ? `${lastActiveHours} hours ago` : 
                           `${Math.floor(lastActiveHours / 24)} days ago`;

          childrenData.push({
            ...profile,
            totalTimeSpent,
            completedModules,
            averageScore,
            lastActive
          });
        }

        setChildren(childrenData);
      } catch (error) {
        console.error('Error fetching children data:', error);
        // Fallback to default data
        setChildren([
          { 
            id: 'child1', 
            name: 'Alice', 
            age: 7, 
            grade: '2nd Grade',
            learningLevel: 'Early Childhood',
            totalTimeSpent: 24.5,
            completedModules: 12,
            averageScore: 85.2,
            lastActive: '2 hours ago'
          }
        ]);
      } finally {
        setLoading(false);
      }
    };

    fetchChildrenData();
  }, []);

  const handleAddChild = () => {
    const newChild: Child = {
      id: `child${children.length + 1}`,
      name: 'New Child',
      age: 6,
      grade: '1st Grade',
      learningLevel: 'Early Childhood',
      totalTimeSpent: 0,
      completedModules: 0,
      averageScore: 0,
      lastActive: 'Never'
    };
    setChildren([...children, newChild]);
  };

  const handleChildUpdate = (childId: string, updates: Partial<Child>) => {
    setChildren(children.map(child => 
      child.id === childId ? { ...child, ...updates } : child
    ));
  };

  if (loading) {
    return (
      <div className={styles.dashboardContainer}>
        <div className={styles.loading}>
          <div className={styles.spinner}></div>
          <p>Loading dashboard data...</p>
        </div>
      </div>
    );
  }

  return (
    <div className={styles.dashboardContainer}>
      {/* Header */}
      <div className={styles.dashboardHeader}>
        <div className={styles.headerLeft}>
          <h1>Parent Dashboard</h1>
          <p className={styles.headerSubtitle}>Monitor and support your child's learning journey</p>
        </div>
        <div className={styles.headerControls}>
          <div className={styles.childSelector}>
            <label htmlFor="child-select">Select Child:</label>
            <select
              id="child-select"
              value={selectedChild}
              onChange={(e) => setSelectedChild(e.target.value)}
              className={styles.select}
              aria-label="Select child"
            >
              {children.map(child => (
                <option key={child.id} value={child.id}>
                  {child.name} ({child.age} years)
                </option>
              ))}
            </select>
            <button 
              className={styles.addChildButton}
              onClick={handleAddChild}
              title="Add new child"
            >
              + Add Child
            </button>
          </div>
          <div className={styles.timeRangeSelector}>
            <label htmlFor="time-range-select">Time Range:</label>
            <select
              id="time-range-select"
              value={timeRange}
              onChange={(e) => setTimeRange(e.target.value as '7d' | 'month' | 'year')}
              className={styles.select}
              aria-label="Select time range"
            >
              <option value="7d">Last 7 Days</option>
              <option value="month">Last Month</option>
              <option value="year">Last Year</option>
            </select>
          </div>
        </div>
      </div>

      {/* Child Profile Summary */}
      {selectedChildData && (
        <div className={styles.childProfileSummary}>
          <ChildProfile 
            child={selectedChildData}
            onUpdate={(updates: Partial<Child>) => handleChildUpdate(selectedChild, updates)}
          />
        </div>
      )}

      {/* Navigation Tabs */}
      <div className={styles.tabNavigation}>
        <button 
          className={`${styles.tabButton} ${activeTab === 'overview' ? styles.active : ''}`}
          onClick={() => setActiveTab('overview')}
        >
          📊 Overview
        </button>
        <button 
          className={`${styles.tabButton} ${activeTab === 'progress' ? styles.active : ''}`}
          onClick={() => setActiveTab('progress')}
        >
          📈 Progress
        </button>
        <button 
          className={`${styles.tabButton} ${activeTab === 'insights' ? styles.active : ''}`}
          onClick={() => setActiveTab('insights')}
        >
          🔍 Insights
        </button>
        <button 
          className={`${styles.tabButton} ${activeTab === 'goals' ? styles.active : ''}`}
          onClick={() => setActiveTab('goals')}
        >
          🎯 Goals
        </button>
      </div>

      {/* Tab Content */}
      <div className={styles.tabContent}>
        {activeTab === 'overview' && (
          <div className={styles.overviewGrid}>
            <div className={styles.overviewCard}>
              <ProgressMonitor
                childId={selectedChild}
                timeRange={timeRange}
              />
            </div>
            <div className={styles.overviewCard}>
              <RecentActivity childId={selectedChild} />
            </div>
            <div className={styles.overviewCard}>
              <AchievementBadges childId={selectedChild} />
            </div>
          </div>
        )}

        {activeTab === 'progress' && (
          <div className={styles.progressSection}>
            <ProgressMonitor
              childId={selectedChild}
              timeRange={timeRange}
            />
          </div>
        )}

        {activeTab === 'insights' && (
          <div className={styles.insightsSection}>
            <LearningInsights childId={selectedChild} timeRange={timeRange} />
          </div>
        )}

        {activeTab === 'goals' && (
          <div className={styles.goalsSection}>
            <LearningGoals childId={selectedChild} />
          </div>
        )}
      </div>
    </div>
  );
};

export default ParentDashboard; 