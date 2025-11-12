import React, { useState, useEffect } from 'react';
import styles from '../../styles/Components.module.css';

export interface Achievement {
  id: string;
  title: string;
  description: string;
  icon: string;
  points: number;
  category: 'learning' | 'engagement' | 'social' | 'milestone';
  isUnlocked: boolean;
  progress: number;
  requirement: number;
  dateUnlocked?: string;
}

interface AchievementSystemProps {
  userId: string;
  onAchievementUnlocked?: (achievement: Achievement) => void;
}

const AchievementSystem: React.FC<AchievementSystemProps> = ({ userId, onAchievementUnlocked }) => {
  const [achievements, setAchievements] = useState<Achievement[]>([]);
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [showUnlocked, setShowUnlocked] = useState<boolean>(true);
  const [showLocked, setShowLocked] = useState<boolean>(true);

  useEffect(() => {
    loadAchievements();
  }, [userId]);

  const loadAchievements = async () => {
    // Simulated achievements data - replace with API call
    const mockAchievements: Achievement[] = [
      {
        id: 'first-lesson',
        title: 'First Steps',
        description: 'Complete your first lesson',
        icon: '🎯',
        points: 50,
        category: 'milestone',
        isUnlocked: true,
        progress: 1,
        requirement: 1,
        dateUnlocked: '2024-03-15',
      },
      {
        id: 'math-master',
        title: 'Math Master',
        description: 'Complete 10 math exercises with 90% accuracy',
        icon: '🔢',
        points: 100,
        category: 'learning',
        isUnlocked: false,
        progress: 7,
        requirement: 10,
      },
      {
        id: 'science-explorer',
        title: 'Science Explorer',
        description: 'Perform 5 virtual lab experiments',
        icon: '🔬',
        points: 150,
        category: 'learning',
        isUnlocked: false,
        progress: 3,
        requirement: 5,
      },
      {
        id: 'music-maestro',
        title: 'Music Maestro',
        description: 'Complete 5 music lessons with perfect score',
        icon: '🎵',
        points: 200,
        category: 'learning',
        isUnlocked: false,
        progress: 2,
        requirement: 5,
      },
      {
        id: 'social-butterfly',
        title: 'Social Butterfly',
        description: 'Participate in 3 multiplayer learning sessions',
        icon: '🦋',
        points: 100,
        category: 'social',
        isUnlocked: false,
        progress: 1,
        requirement: 3,
      },
      {
        id: 'daily-streak',
        title: 'Daily Learner',
        description: 'Complete lessons for 7 consecutive days',
        icon: '🔥',
        points: 150,
        category: 'engagement',
        isUnlocked: false,
        progress: 4,
        requirement: 7,
      },
    ];

    setAchievements(mockAchievements);
  };

  const filteredAchievements = achievements.filter(achievement => {
    const categoryMatch = selectedCategory === 'all' || achievement.category === selectedCategory;
    const unlockStatusMatch = (showUnlocked && achievement.isUnlocked) || 
                            (showLocked && !achievement.isUnlocked);
    return categoryMatch && unlockStatusMatch;
  });

  const totalPoints = achievements
    .filter(a => a.isUnlocked)
    .reduce((sum, a) => sum + a.points, 0);

  return (
    <div className={styles.container}>
      <div className={styles.header}>
        <h2 className={styles.title}>Achievements</h2>
        <div className={styles.points}>
          <span className={styles.pointsIcon}>⭐</span>
          <span className={styles.pointsText}>{totalPoints} points</span>
        </div>
      </div>

      <div className={styles.filters}>
        <select
          className={styles.select}
          value={selectedCategory}
          onChange={(e) => setSelectedCategory(e.target.value)}
          aria-label="Filter achievements by category"
          title="Filter achievements by category"
        >
          <option value="all">All Categories</option>
          <option value="learning">Learning</option>
          <option value="engagement">Engagement</option>
          <option value="social">Social</option>
          <option value="milestone">Milestones</option>
        </select>

        <div className={styles.toggles}>
          <label className={styles.toggle}>
            <input
              type="checkbox"
              checked={showUnlocked}
              onChange={(e) => setShowUnlocked(e.target.checked)}
            />
            Show Unlocked
          </label>
          <label className={styles.toggle}>
            <input
              type="checkbox"
              checked={showLocked}
              onChange={(e) => setShowLocked(e.target.checked)}
            />
            Show Locked
          </label>
        </div>
      </div>

      <div className={styles.achievementGrid}>
        {filteredAchievements.map(achievement => (
          <div
            key={achievement.id}
            className={styles.achievementCard}
            style={{ opacity: achievement.isUnlocked ? 1 : 0.7 }}
          >
            <div className={styles.achievementIcon}>{achievement.icon}</div>
            <div className={styles.achievementInfo}>
              <h3 className={styles.achievementTitle}>{achievement.title}</h3>
              <p className={styles.achievementDescription}>{achievement.description}</p>
              <div className={styles.progressBar}>
                <div
                  className={styles.progressFill}
                  style={{ width: `${(achievement.progress / achievement.requirement) * 100}%` }}
                />
              </div>
              <div className={styles.achievementFooter}>
                <span className={styles.pointsValue}>{achievement.points} pts</span>
                <span className={styles.progressText}>
                  {achievement.progress}/{achievement.requirement}
                </span>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};


export default AchievementSystem; 