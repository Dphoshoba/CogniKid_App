import React from 'react';
import { Course } from '../../types/courses';
import { useUser } from '../../contexts/UserContext';
import CourseCard from './CourseCard';
import styles from '../../styles/Components.module.css';
import { debugLog } from '../../utils/logger';

interface CourseListProps {
  courses: Course[];
  ageGroup?: string;
}

const CourseList: React.FC<CourseListProps> = ({ courses, ageGroup }) => {
  const { user } = useUser();

  const filteredCourses = courses.filter(course => {
    // Filter by age group only; always show courses and gate access in the card
    const ageGroupMatch = !ageGroup || course.ageGroup === ageGroup;
    return ageGroupMatch;
  });

  const freeCourseRules: Record<string, { limit?: number; courseIds?: string[] }> = {
    'early-childhood': { limit: 4 },
    'pre-teen': {
      courseIds: [
        'science-explorer',
        'coding-fundamentals',
        'creative-writing-workshop'
      ]
    },
    'teen-adult': {
      courseIds: [
        'personal-finance-mastery',
        'digital-content-creation',
        'digital-marketing'
      ]
    }
  };

  const ageGroupLabels: Record<string, string> = {
    'early-childhood': 'Early Childhood',
    'pre-teen': 'Pre-Teen',
    'teen-adult': 'Teen & Adult'
  };

  let limitedCourses = filteredCourses;
  let appliedLimit: number | undefined;

  if (!user?.isPremium && ageGroup) {
    const config = freeCourseRules[ageGroup];
    if (config) {
      if (config.courseIds && config.courseIds.length > 0) {
        const selected = filteredCourses.filter(course => config.courseIds!.includes(course.id));
        limitedCourses = selected.slice(0, config.courseIds.length);
        appliedLimit = config.courseIds.length;
      } else if (typeof config.limit === 'number') {
        limitedCourses = filteredCourses.slice(0, config.limit);
        appliedLimit = config.limit;
      }
    }
  }

  debugLog('Filtered courses:', filteredCourses);
  debugLog('User premium status:', user?.isPremium);
  
  return (
    <div className={styles.container}>
      <h2 className={styles.title}>Available Courses</h2>
      <div className={styles.grid}>
        {limitedCourses.map(course => (
          <CourseCard key={course.id} course={course} />
        ))}
      </div>
      {!user?.isPremium && appliedLimit && filteredCourses.length > appliedLimit && (
        <div className={styles.upgradeNotice}>
          More {ageGroupLabels[ageGroup as keyof typeof ageGroupLabels] ?? 'exciting'} adventures await! Upgrade to Premium to unlock the full library.
        </div>
      )}
    </div>
  );
};


export default CourseList;