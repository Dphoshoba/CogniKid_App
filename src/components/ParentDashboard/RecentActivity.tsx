import React, { useState, useEffect } from 'react';
import styles from '../../styles/Components.module.css';

interface RecentActivityProps {
  childId: string;
}

interface Activity {
  id: string;
  type: 'completed' | 'started' | 'achievement' | 'milestone';
  title: string;
  description: string;
  timestamp: string;
  subject?: string;
  score?: number;
  duration?: number;
  icon: string;
}

const RecentActivity: React.FC<RecentActivityProps> = ({ childId }) => {
  const [activities, setActivities] = useState<Activity[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Simulate data fetching
    const mockActivities: Activity[] = [
      {
        id: '1',
        type: 'completed',
        title: 'Completed Letter Recognition',
        description: 'Finished all 5 letters A-E with 95% accuracy',
        timestamp: '2 hours ago',
        subject: 'Reading',
        score: 95,
        duration: 15,
        icon: '✅'
      },
      {
        id: '2',
        type: 'achievement',
        title: 'Earned Math Master Badge',
        description: 'Completed 10 math modules in a row',
        timestamp: '1 day ago',
        subject: 'Math',
        icon: '🏆'
      },
      {
        id: '3',
        type: 'started',
        title: 'Started Shape Exploration',
        description: 'Began learning about basic shapes',
        timestamp: '2 days ago',
        subject: 'Math',
        icon: '🚀'
      },
      {
        id: '4',
        type: 'milestone',
        title: 'Reached 100 Learning Hours',
        description: 'Total time spent learning reached 100 hours',
        timestamp: '3 days ago',
        icon: '⏰'
      },
      {
        id: '5',
        type: 'completed',
        title: 'Finished Number Counting',
        description: 'Mastered counting from 1 to 20',
        timestamp: '4 days ago',
        subject: 'Math',
        score: 88,
        duration: 25,
        icon: '🔢'
      },
      {
        id: '6',
        type: 'achievement',
        title: 'Perfect Week Streak',
        description: 'Completed daily learning for 7 days straight',
        timestamp: '1 week ago',
        icon: '🔥'
      }
    ];

    setTimeout(() => {
      setActivities(mockActivities);
      setLoading(false);
    }, 800);
  }, [childId]);

  const getActivityColor = (type: string) => {
    switch (type) {
      case 'completed': return '#4CAF50';
      case 'started': return '#2196F3';
      case 'achievement': return '#FF9800';
      case 'milestone': return '#9C27B0';
      default: return '#9E9E9E';
    }
  };

  const formatTimestamp = (timestamp: string) => {
    return timestamp;
  };

  if (loading) {
    return (
      <div className={styles.activityCard}>
        <h3>Recent Activity</h3>
        <div className={styles.loading}>
          <div className={styles.spinner}></div>
          <p>Loading activities...</p>
        </div>
      </div>
    );
  }

  return (
    <div className={styles.activityCard}>
      <div className={styles.activityHeader}>
        <h3>Recent Activity</h3>
        <button className={styles.viewAllButton}>View All</button>
      </div>
      
      <div className={styles.activityList}>
        {activities.map((activity) => (
          <div key={activity.id} className={styles.activityItem}>
            <div 
              className={styles.activityIcon}
              style={{ backgroundColor: getActivityColor(activity.type) }}
            >
              {activity.icon}
            </div>
            <div className={styles.activityContent}>
              <div className={styles.activityTitle}>
                {activity.title}
                {activity.score && (
                  <span className={styles.scoreBadge}>
                    {activity.score}%
                  </span>
                )}
              </div>
              <div className={styles.activityDescription}>
                {activity.description}
              </div>
              <div className={styles.activityMeta}>
                <span className={styles.timestamp}>
                  {formatTimestamp(activity.timestamp)}
                </span>
                {activity.subject && (
                  <span className={styles.subject}>
                    {activity.subject}
                  </span>
                )}
                {activity.duration && (
                  <span className={styles.duration}>
                    {activity.duration} min
                  </span>
                )}
              </div>
            </div>
          </div>
        ))}
      </div>

      {activities.length === 0 && (
        <div className={styles.noActivities}>
          <div className={styles.noActivitiesIcon}>📚</div>
          <p>No recent activities</p>
          <p className={styles.noActivitiesSubtext}>
            Encourage your child to start learning!
          </p>
        </div>
      )}
    </div>
  );
};

export default RecentActivity;









