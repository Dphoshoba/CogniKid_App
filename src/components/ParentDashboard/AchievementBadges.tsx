import React, { useState, useEffect } from 'react';
import styles from '../../styles/Components.module.css';

interface AchievementBadgesProps {
  childId: string;
}

interface Badge {
  id: string;
  name: string;
  description: string;
  icon: string;
  earned: boolean;
  earnedDate?: string;
  progress?: number;
  category: 'learning' | 'streak' | 'mastery' | 'special';
  rarity: 'common' | 'rare' | 'epic' | 'legendary';
}

const AchievementBadges: React.FC<AchievementBadgesProps> = ({ childId }) => {
  const [badges, setBadges] = useState<Badge[]>([]);
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Simulate data fetching
    const mockBadges: Badge[] = [
      {
        id: '1',
        name: 'First Steps',
        description: 'Complete your first learning module',
        icon: '👶',
        earned: true,
        earnedDate: '2024-01-15',
        category: 'learning',
        rarity: 'common'
      },
      {
        id: '2',
        name: 'Math Master',
        description: 'Complete 10 math modules with 90%+ score',
        icon: '🧮',
        earned: true,
        earnedDate: '2024-01-20',
        category: 'mastery',
        rarity: 'rare'
      },
      {
        id: '3',
        name: 'Perfect Week',
        description: 'Learn for 7 consecutive days',
        icon: '🔥',
        earned: true,
        earnedDate: '2024-01-25',
        category: 'streak',
        rarity: 'epic'
      },
      {
        id: '4',
        name: 'Speed Reader',
        description: 'Complete 5 reading modules in one day',
        icon: '⚡',
        earned: false,
        progress: 60,
        category: 'learning',
        rarity: 'rare'
      },
      {
        id: '5',
        name: 'Artistic Genius',
        description: 'Complete all art and creativity modules',
        icon: '🎨',
        earned: false,
        progress: 30,
        category: 'mastery',
        rarity: 'epic'
      },
      {
        id: '6',
        name: 'Dedication Champion',
        description: 'Learn for 30 consecutive days',
        icon: '💎',
        earned: false,
        progress: 15,
        category: 'streak',
        rarity: 'legendary'
      },
      {
        id: '7',
        name: 'Perfect Score',
        description: 'Get 100% on 5 different modules',
        icon: '⭐',
        earned: false,
        progress: 80,
        category: 'special',
        rarity: 'epic'
      },
      {
        id: '8',
        name: 'Early Bird',
        description: 'Complete learning before 8 AM for 5 days',
        icon: '🐦',
        earned: false,
        progress: 0,
        category: 'special',
        rarity: 'rare'
      }
    ];

    setTimeout(() => {
      setBadges(mockBadges);
      setLoading(false);
    }, 600);
  }, [childId]);

  const categories = [
    { id: 'all', name: 'All', icon: '🏆' },
    { id: 'learning', name: 'Learning', icon: '📚' },
    { id: 'streak', name: 'Streaks', icon: '🔥' },
    { id: 'mastery', name: 'Mastery', icon: '🎯' },
    { id: 'special', name: 'Special', icon: '✨' }
  ];

  const getRarityColor = (rarity: string) => {
    switch (rarity) {
      case 'common': return '#9E9E9E';
      case 'rare': return '#4CAF50';
      case 'epic': return '#2196F3';
      case 'legendary': return '#FF9800';
      default: return '#9E9E9E';
    }
  };

  const getRarityGlow = (rarity: string) => {
    switch (rarity) {
      case 'legendary': return '0 0 20px rgba(255, 152, 0, 0.5)';
      case 'epic': return '0 0 15px rgba(33, 150, 243, 0.3)';
      case 'rare': return '0 0 10px rgba(76, 175, 80, 0.3)';
      default: return 'none';
    }
  };

  const filteredBadges = selectedCategory === 'all' 
    ? badges 
    : badges.filter(badge => badge.category === selectedCategory);

  const earnedBadges = badges.filter(badge => badge.earned);
  const totalBadges = badges.length;
  const earnedCount = earnedBadges.length;

  if (loading) {
    return (
      <div className={styles.badgesCard}>
        <h3>Achievement Badges</h3>
        <div className={styles.loading}>
          <div className={styles.spinner}></div>
          <p>Loading achievements...</p>
        </div>
      </div>
    );
  }

  return (
    <div className={styles.badgesCard}>
      <div className={styles.badgesHeader}>
        <h3>Achievement Badges</h3>
        <div className={styles.badgeStats}>
          <span className={styles.badgeCount}>
            {earnedCount}/{totalBadges}
          </span>
          <span className={styles.badgeLabel}>Earned</span>
        </div>
      </div>

      {/* Progress Bar */}
      <div className={styles.badgeProgress}>
        <div className={styles.progressBar}>
          <div 
            className={styles.progressFill}
            style={{ width: `${(earnedCount / totalBadges) * 100}%` }}
          ></div>
        </div>
        <span className={styles.progressText}>
          {Math.round((earnedCount / totalBadges) * 100)}% Complete
        </span>
      </div>

      {/* Category Filter */}
      <div className={styles.categoryFilter}>
        {categories.map(category => (
          <button
            key={category.id}
            className={`${styles.categoryButton} ${selectedCategory === category.id ? styles.active : ''}`}
            onClick={() => setSelectedCategory(category.id)}
          >
            <span className={styles.categoryIcon}>{category.icon}</span>
            <span className={styles.categoryName}>{category.name}</span>
          </button>
        ))}
      </div>

      {/* Badges Grid */}
      <div className={styles.badgesGrid}>
        {filteredBadges.map(badge => (
          <div 
            key={badge.id} 
            className={`${styles.badgeItem} ${badge.earned ? styles.earned : styles.locked}`}
            style={{
              borderColor: getRarityColor(badge.rarity),
              boxShadow: badge.earned ? getRarityGlow(badge.rarity) : 'none'
            }}
          >
            <div className={styles.badgeIcon}>
              {badge.earned ? badge.icon : '🔒'}
            </div>
            <div className={styles.badgeContent}>
              <h4 className={styles.badgeName}>{badge.name}</h4>
              <p className={styles.badgeDescription}>{badge.description}</p>
              {badge.earned ? (
                <div className={styles.badgeEarned}>
                  <span className={styles.earnedDate}>
                    Earned {new Date(badge.earnedDate!).toLocaleDateString()}
                  </span>
                </div>
              ) : (
                <div className={styles.badgeProgress}>
                  <div className={styles.progressBar}>
                    <div 
                      className={styles.progressFill}
                      style={{ width: `${badge.progress || 0}%` }}
                    ></div>
                  </div>
                  <span className={styles.progressText}>
                    {badge.progress || 0}%
                  </span>
                </div>
              )}
            </div>
            <div 
              className={styles.rarityIndicator}
              style={{ backgroundColor: getRarityColor(badge.rarity) }}
            ></div>
          </div>
        ))}
      </div>

      {filteredBadges.length === 0 && (
        <div className={styles.noBadges}>
          <div className={styles.noBadgesIcon}>🏆</div>
          <p>No badges in this category</p>
        </div>
      )}
    </div>
  );
};

export default AchievementBadges;









