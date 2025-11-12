import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Course } from '../../types/courses';
import { useUser } from '../../contexts/UserContext';
import styles from '../../styles/Components.module.css';

interface CourseCardProps {
  course: Course;
}

const CourseCard: React.FC<CourseCardProps> = ({ course }) => {
  const navigate = useNavigate();
  const { user } = useUser();
  const [isHovered, setIsHovered] = useState(false);

  const handleClick = () => {
    if (!user?.isPremium && course.difficulty === 'advanced') {
      navigate('/premium');
    } else {
      navigate(`/course/${course.id}`);
    }
  };

  const handleUpgradeClick = (e: React.MouseEvent) => {
    e.stopPropagation(); // Prevent the card click from firing
    navigate('/premium');
  };

  return (
    <div
      className={`${course.difficulty === 'advanced' && !user?.isPremium ? styles.cardPremium : styles.card} ${isHovered ? styles.cardHovered : ''}`}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      onClick={handleClick}
      tabIndex={0}
      onKeyPress={(e) => e.key === 'Enter' && handleClick()}
    >
      <div className={styles.content}>
        <h3 className={styles.title}>{course.title}</h3>
        <p className={styles.description}>{course.description}</p>
        <div className={styles.badgeContainer}>
          <div className={styles.badge}>{course.duration}</div>
          {course.difficulty === 'advanced' && !user?.isPremium && (
            <div className={styles.premiumBadge}>
              Premium
              <div className={styles.premiumMessage}>Upgrade to access advanced learning!</div>
            </div>
          )}
        </div>
      </div>
      
      {course.difficulty === 'advanced' && !user?.isPremium && (
        <div className={styles.upgradePrompt}>
          <div className={styles.upgradeText}>
            <strong>Unlock Premium Benefits:</strong>
            <ul className={styles.benefitsList}>
              <li>Advanced courses</li>
              <li>Personalized learning path</li>
              <li>Progress tracking</li>
            </ul>
          </div>
          <button 
            className={styles.upgradeButton}
            onClick={handleUpgradeClick}
            aria-label="Upgrade to premium to access this course"
          >
            Upgrade Now
          </button>
        </div>
      )}
    </div>
  );
};


export default CourseCard;