import React from 'react';
import CourseList from '../../components/Course/CourseList';
import { courses } from '../../data/courses';

const InfantToddlerDashboard: React.FC = () => {
  return <CourseList courses={courses} ageGroup="infant-toddler" />;
};

export default InfantToddlerDashboard;
