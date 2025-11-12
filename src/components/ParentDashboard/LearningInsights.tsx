import React, { useState, useEffect } from 'react';
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
  Tooltip,
  Legend,
  ArcElement
} from 'chart.js';
import { Bar, Doughnut } from 'react-chartjs-2';
import styles from '../../styles/Components.module.css';

ChartJS.register(
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
  Tooltip,
  Legend,
  ArcElement
);

interface LearningInsightsProps {
  childId: string;
  timeRange: '7d' | 'month' | 'year';
}

interface SubjectPerformance {
  subject: string;
  score: number;
  timeSpent: number;
  completedModules: number;
  improvement: number;
}

interface LearningPattern {
  timeOfDay: string;
  performance: number;
  duration: number;
}

const LearningInsights: React.FC<LearningInsightsProps> = ({ childId, timeRange }) => {
  const [subjectData, setSubjectData] = useState<SubjectPerformance[]>([]);
  const [patternData, setPatternData] = useState<LearningPattern[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Simulate data fetching
    const mockSubjectData: SubjectPerformance[] = [
      { subject: 'Math', score: 87, timeSpent: 4.2, completedModules: 5, improvement: 12 },
      { subject: 'Reading', score: 92, timeSpent: 3.8, completedModules: 4, improvement: 8 },
      { subject: 'Science', score: 78, timeSpent: 2.1, completedModules: 3, improvement: -3 },
      { subject: 'Art', score: 95, timeSpent: 1.5, completedModules: 2, improvement: 15 },
      { subject: 'Music', score: 88, timeSpent: 2.3, completedModules: 3, improvement: 5 }
    ];

    const mockPatternData: LearningPattern[] = [
      { timeOfDay: 'Morning (6-12)', performance: 92, duration: 2.1 },
      { timeOfDay: 'Afternoon (12-18)', performance: 85, duration: 3.2 },
      { timeOfDay: 'Evening (18-22)', performance: 78, duration: 1.8 }
    ];

    setTimeout(() => {
      setSubjectData(mockSubjectData);
      setPatternData(mockPatternData);
      setLoading(false);
    }, 1000);
  }, [childId, timeRange]);

  if (loading) {
    return (
      <div className={styles.loading}>
        <div className={styles.spinner}></div>
        <p>Analyzing learning patterns...</p>
      </div>
    );
  }

  const subjectChartData = {
    labels: subjectData.map(s => s.subject),
    datasets: [
      {
        label: 'Average Score (%)',
        data: subjectData.map(s => s.score),
        backgroundColor: [
          '#FF6384',
          '#36A2EB',
          '#FFCE56',
          '#4BC0C0',
          '#9966FF'
        ],
        borderColor: [
          '#FF6384',
          '#36A2EB',
          '#FFCE56',
          '#4BC0C0',
          '#9966FF'
        ],
        borderWidth: 1,
      },
    ],
  };

  const timeChartData = {
    labels: patternData.map(p => p.timeOfDay),
    datasets: [
      {
        label: 'Performance (%)',
        data: patternData.map(p => p.performance),
        backgroundColor: 'rgba(54, 162, 235, 0.6)',
        borderColor: 'rgba(54, 162, 235, 1)',
        borderWidth: 1,
      },
      {
        label: 'Duration (hours)',
        data: patternData.map(p => p.duration * 10), // Scale for visibility
        backgroundColor: 'rgba(255, 99, 132, 0.6)',
        borderColor: 'rgba(255, 99, 132, 1)',
        borderWidth: 1,
        yAxisID: 'y1',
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
        text: 'Subject Performance Analysis',
      },
    },
    scales: {
      y: {
        beginAtZero: true,
        max: 100,
        title: {
          display: true,
          text: 'Score (%)',
        },
      },
    },
  };

  const timeChartOptions = {
    responsive: true,
    plugins: {
      legend: {
        position: 'top' as const,
      },
      title: {
        display: true,
        text: 'Learning Patterns by Time of Day',
      },
    },
    scales: {
      y: {
        type: 'linear' as const,
        display: true,
        position: 'left' as const,
        title: {
          display: true,
          text: 'Performance (%)',
        },
      },
      y1: {
        type: 'linear' as const,
        display: true,
        position: 'right' as const,
        title: {
          display: true,
          text: 'Duration (hours)',
        },
        grid: {
          drawOnChartArea: false,
        },
      },
    },
  };

  const getInsightRecommendations = () => {
    const bestSubject = subjectData.reduce((prev, current) => 
      prev.score > current.score ? prev : current
    );
    const worstSubject = subjectData.reduce((prev, current) => 
      prev.score < current.score ? prev : current
    );
    const bestTime = patternData.reduce((prev, current) => 
      prev.performance > current.performance ? prev : current
    );

    return [
      {
        type: 'strength',
        title: '🎯 Strongest Subject',
        message: `${bestSubject.subject} is your child's strongest area with ${bestSubject.score}% average score. Consider advanced challenges!`,
        action: 'Explore advanced modules'
      },
      {
        type: 'improvement',
        title: '📈 Growth Opportunity',
        message: `${worstSubject.subject} shows room for improvement (${worstSubject.score}%). Focus on foundational concepts.`,
        action: 'Review basics'
      },
      {
        type: 'timing',
        title: '⏰ Optimal Learning Time',
        message: `Your child performs best during ${bestTime.timeOfDay} with ${bestTime.performance}% average score.`,
        action: 'Schedule study time'
      }
    ];
  };

  const recommendations = getInsightRecommendations();

  return (
    <div className={styles.insightsContainer}>
      <div className={styles.insightsHeader}>
        <h2>Learning Insights & Analytics</h2>
        <p>Deep dive into your child's learning patterns and performance</p>
      </div>

      <div className={styles.insightsGrid}>
        {/* Subject Performance Chart */}
        <div className={styles.chartCard}>
          <Bar data={subjectChartData} options={chartOptions} />
        </div>

        {/* Time Pattern Chart */}
        <div className={styles.chartCard}>
          <Bar data={timeChartData} options={timeChartOptions} />
        </div>

        {/* Recommendations */}
        <div className={styles.recommendationsCard}>
          <h3>💡 Personalized Recommendations</h3>
          <div className={styles.recommendationsList}>
            {recommendations.map((rec, index) => (
              <div key={index} className={`${styles.recommendation} ${styles[rec.type]}`}>
                <h4>{rec.title}</h4>
                <p>{rec.message}</p>
                <button className={styles.actionButton}>
                  {rec.action}
                </button>
              </div>
            ))}
          </div>
        </div>

        {/* Detailed Stats */}
        <div className={styles.statsCard}>
          <h3>📊 Detailed Statistics</h3>
          <div className={styles.statsGrid}>
            {subjectData.map((subject, index) => (
              <div key={index} className={styles.subjectStat}>
                <h4>{subject.subject}</h4>
                <div className={styles.statRow}>
                  <span>Score:</span>
                  <span className={styles.score}>{subject.score}%</span>
                </div>
                <div className={styles.statRow}>
                  <span>Time Spent:</span>
                  <span>{subject.timeSpent}h</span>
                </div>
                <div className={styles.statRow}>
                  <span>Modules:</span>
                  <span>{subject.completedModules}</span>
                </div>
                <div className={styles.statRow}>
                  <span>Improvement:</span>
                  <span className={subject.improvement > 0 ? styles.positive : styles.negative}>
                    {subject.improvement > 0 ? '+' : ''}{subject.improvement}%
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default LearningInsights;









