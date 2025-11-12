import React from 'react';
import CourseList from '../../components/Course/CourseList';
import { courses } from '../../data/courses';

const EarlyChildhoodDashboard: React.FC = () => {
  return <CourseList courses={courses} ageGroup="early-childhood" />;
};

export default EarlyChildhoodDashboard;
