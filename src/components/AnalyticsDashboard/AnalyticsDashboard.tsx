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
import { LearningAnalytics } from '../../types/analytics';
import AnalyticsService from '../../services/AnalyticsService';
import styles from '../../styles/Components.module.css';

ChartJS.register(
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend
);

interface AnalyticsDashboardProps {
  userId: string;
  courseId?: string;
}

const AnalyticsDashboard: React.FC<AnalyticsDashboardProps> = ({ userId, courseId }) => {
  const [analytics, setAnalytics] = useState<LearningAnalytics[]>([]);
  const [loading, setLoading] = useState(true);

  const loadAnalytics = useCallback(async () => {
    try {
      const analyticsService = AnalyticsService.getInstance();
      const data = await analyticsService.getFilteredAnalytics({
        timeRange: '7d',
        subject: 'all'
      });
      setAnalytics(data);
    } catch (error) {
      console.error('Error loading analytics:', error);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    loadAnalytics();
  }, [loadAnalytics]);

  if (loading) {
    return (
      <div className={styles.loading}>
        Loading analytics...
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
        <h2>Analytics Dashboard</h2>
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


export default AnalyticsDashboard;
