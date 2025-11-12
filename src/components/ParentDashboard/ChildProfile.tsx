import React, { useState } from 'react';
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

interface ChildProfileProps {
  child: Child;
  onUpdate: (updates: Partial<Child>) => void;
}

const ChildProfile: React.FC<ChildProfileProps> = ({ child, onUpdate }) => {
  const [isEditing, setIsEditing] = useState(false);
  const [editData, setEditData] = useState(child);

  const handleSave = () => {
    onUpdate(editData);
    setIsEditing(false);
  };

  const handleCancel = () => {
    setEditData(child);
    setIsEditing(false);
  };

  const getLearningLevelColor = (level?: string) => {
    switch (level) {
      case 'Early Childhood': return '#4CAF50';
      case 'Pre-Teen': return '#2196F3';
      case 'Teen-Adult': return '#FF9800';
      default: return '#9E9E9E';
    }
  };

  const getScoreColor = (score?: number) => {
    if (!score) return '#9E9E9E';
    if (score >= 90) return '#4CAF50';
    if (score >= 80) return '#8BC34A';
    if (score >= 70) return '#FFC107';
    return '#F44336';
  };

  return (
    <div className={styles.childProfileCard}>
      <div className={styles.profileHeader}>
        <div className={styles.avatarSection}>
          <div 
            className={styles.avatar}
            style={{ backgroundColor: getLearningLevelColor(child.learningLevel) }}
          >
            {child.name.charAt(0).toUpperCase()}
          </div>
          <div className={styles.profileInfo}>
            <h3>{child.name}</h3>
            <p className={styles.ageGrade}>{child.age} years old • {child.grade}</p>
            <span 
              className={styles.learningLevel}
              style={{ backgroundColor: getLearningLevelColor(child.learningLevel) }}
            >
              {child.learningLevel}
            </span>
          </div>
        </div>
        <div className={styles.profileActions}>
          <button 
            className={styles.editButton}
            onClick={() => setIsEditing(!isEditing)}
          >
            {isEditing ? '✕' : '✏️'}
          </button>
        </div>
      </div>

      {isEditing ? (
        <div className={styles.editForm}>
          <div className={styles.formRow}>
            <label htmlFor="name">Name:</label>
            <input
              id="name"
              type="text"
              value={editData.name}
              onChange={(e) => setEditData({...editData, name: e.target.value})}
              className={styles.input}
            />
          </div>
          <div className={styles.formRow}>
            <label htmlFor="age">Age:</label>
            <input
              id="age"
              type="number"
              value={editData.age}
              onChange={(e) => setEditData({...editData, age: parseInt(e.target.value)})}
              className={styles.input}
              min="3"
              max="18"
            />
          </div>
          <div className={styles.formRow}>
            <label htmlFor="grade">Grade:</label>
            <select
              id="grade"
              value={editData.grade || ''}
              onChange={(e) => setEditData({...editData, grade: e.target.value})}
              className={styles.select}
            >
              <option value="">Select Grade</option>
              <option value="Pre-K">Pre-K</option>
              <option value="Kindergarten">Kindergarten</option>
              <option value="1st Grade">1st Grade</option>
              <option value="2nd Grade">2nd Grade</option>
              <option value="3rd Grade">3rd Grade</option>
              <option value="4th Grade">4th Grade</option>
              <option value="5th Grade">5th Grade</option>
              <option value="6th Grade">6th Grade</option>
              <option value="7th Grade">7th Grade</option>
              <option value="8th Grade">8th Grade</option>
              <option value="9th Grade">9th Grade</option>
              <option value="10th Grade">10th Grade</option>
              <option value="11th Grade">11th Grade</option>
              <option value="12th Grade">12th Grade</option>
            </select>
          </div>
          <div className={styles.formActions}>
            <button className={styles.saveButton} onClick={handleSave}>
              Save
            </button>
            <button className={styles.cancelButton} onClick={handleCancel}>
              Cancel
            </button>
          </div>
        </div>
      ) : (
        <div className={styles.profileStats}>
          <div className={styles.statItem}>
            <div className={styles.statValue} style={{ color: getScoreColor(child.averageScore) }}>
              {child.averageScore?.toFixed(1) || '0.0'}%
            </div>
            <div className={styles.statLabel}>Average Score</div>
          </div>
          <div className={styles.statItem}>
            <div className={styles.statValue}>{child.completedModules || 0}</div>
            <div className={styles.statLabel}>Modules Completed</div>
          </div>
          <div className={styles.statItem}>
            <div className={styles.statValue}>{child.totalTimeSpent?.toFixed(1) || '0.0'}h</div>
            <div className={styles.statLabel}>Total Time</div>
          </div>
          <div className={styles.statItem}>
            <div className={styles.statValue}>{child.lastActive || 'Never'}</div>
            <div className={styles.statLabel}>Last Active</div>
          </div>
        </div>
      )}
    </div>
  );
};

export default ChildProfile;









