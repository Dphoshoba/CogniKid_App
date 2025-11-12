import React from 'react';
import CourseList from '../../components/Course/CourseList';
import { courses } from '../../data/courses';

const PreTeenDashboard: React.FC = () => {
  return <CourseList courses={courses} ageGroup="pre-teen" />;
};

export default PreTeenDashboard;
