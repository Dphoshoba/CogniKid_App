import React from 'react';
import CourseList from '../../components/Course/CourseList';
import { courses } from '../../data/courses';

const TeenAdultDashboard: React.FC = () => {
  return <CourseList courses={courses} ageGroup="teen-adult" />;
};

export default TeenAdultDashboard;
