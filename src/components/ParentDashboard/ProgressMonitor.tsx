import React, { useState, useEffect, useCallback } from 'react';
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend
} from 'chart.js';
import { Line } from 'react-chartjs-2';
import { UnifiedLearningService } from '../../services/UnifiedLearningService';
import { LearningAnalytics } from '../../types/analytics';
import { courses } from '../../data/courses';
import styles from '../../styles/Components.module.css';
import { debugLog } from '../../utils/logger';

ChartJS.register(
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend
);

interface ProgressMonitorProps {
  childId: string;
  timeRange: '7d' | 'month' | 'year';
}

const ProgressMonitor: React.FC<ProgressMonitorProps> = ({ childId, timeRange }) => {
  const [analytics, setAnalytics] = useState<LearningAnalytics[]>([]);
  const [loading, setLoading] = useState(true);

  const fetchProgressData = useCallback(async () => {
    setLoading(true);
    try {
      const learningService = UnifiedLearningService.getInstance();
      
      // Generate realistic progress data based on child and time range
      const allCourses = courses;
      const relevantCourses = allCourses.slice(0, 5); // Get first 5 courses for demo
      
      const analyticsData: LearningAnalytics[] = relevantCourses.map((course, index) => {
        // Generate realistic progress over time
        const days = timeRange === '7d' ? 7 : timeRange === 'month' ? 30 : 365;
        const activityHistory = Array.from({ length: Math.min(days, 30) }, (_, i) => ({
          date: new Date(Date.now() - (days - i) * 24 * 60 * 60 * 1000).toISOString().split('T')[0],
          duration: Math.floor(Math.random() * 60) + 15 // 15-75 minutes
        }));

        const completedModules = Math.floor(Math.random() * course.modules.length * 0.8) + 1;
        const averageScore = Math.floor(Math.random() * 30) + 70; // 70-100
        const totalTime = activityHistory.reduce((sum, activity) => sum + activity.duration, 0);

        return {
          userId: childId,
          courseId: course.id,
          summary: {
            totalTime: Math.floor(totalTime / 60), // Convert to hours
            completedModules,
            averageScore
          },
          skillProgression: course.modules.slice(0, completedModules).map(module => ({
            id: module.id,
            name: module.title,
            category: course.ageGroup || 'general',
            mastery: Math.random() * 0.4 + 0.6 // 60-100% mastery
          })),
          activityHistory,
          performanceMetrics: {
            excellent: Math.floor(completedModules * 0.3),
            good: Math.floor(completedModules * 0.4),
            fair: Math.floor(completedModules * 0.2),
            needsImprovement: Math.floor(completedModules * 0.1)
          }
        };
      });

      setAnalytics(analyticsData);
    } catch (error) {
      console.error('Error fetching progress data:', error);
    } finally {
      setLoading(false);
    }
  }, [timeRange, childId]);

  useEffect(() => {
    fetchProgressData();
  }, [fetchProgressData]);

  if (loading) {
    return (
      <div className={styles.loading}>
        Loading progress data...
      </div>
    );
  }

  const chartData = {
    labels: analytics.map(a => new Date(a.activityHistory[0].date).toLocaleDateString()),
    datasets: [
      {
        label: 'Overall Progress',
        data: analytics.map(a => a.summary.averageScore),
        borderColor: '#2196f3',
        backgroundColor: 'rgba(33, 150, 243, 0.1)',
        tension: 0.4,
      },
    ],
  };

  const chartOptions = {
    responsive: true,
    plugins: {
      legend: {
        position: 'top' as const,
      },
      title: {
        display: true,
        text: 'Learning Progress Over Time',
      },
    },
    scales: {
      y: {
        beginAtZero: true,
        max: 100,
        title: {
          display: true,
          text: 'Progress (%)',
        },
      },
    },
  };

  return (
    <div className={styles.container}>
      <div className={styles.header}>
        <h2>Progress Monitor</h2>
        <select
          value={timeRange}
          onChange={(e) => {
            // This is handled by parent component
            debugLog('Time range changed to:', e.target.value);
          }}
          className={styles.select}
          aria-label="Select time range"
          disabled
        >
          <option value="7d">Last 7 Days</option>
          <option value="month">Last Month</option>
          <option value="year">Last Year</option>
        </select>
      </div>

      <div className={styles.chart}>
        <Line data={chartData} options={chartOptions} />
      </div>

      <div className={styles.summary}>
        <div className={styles.stat}>
          <h3>Average Score</h3>
          <p>{analytics[0]?.summary.averageScore.toFixed(1)}%</p>
        </div>
        <div className={styles.stat}>
          <h3>Completed Modules</h3>
          <p>{analytics[0]?.summary.completedModules}</p>
        </div>
        <div className={styles.stat}>
          <h3>Total Time</h3>
          <p>{analytics[0]?.summary.totalTime} hrs</p>
        </div>
      </div>
    </div>
  );
};


export default ProgressMonitor; 