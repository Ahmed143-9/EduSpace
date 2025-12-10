import React from 'react';
import { Routes, Route } from 'react-router-dom';
import TeacherPanel from '../pages/TeacherPanel';
import CourseManagement from '../pages/TeacherPanel/components/CourseManagement';
import ExamManagement from '../pages/TeacherPanel/components/ExamManagement';
import StudentManagement from '../pages/TeacherPanel/components/StudentManagement';

// Placeholder components for routes that don't have implementations yet
const TeacherPanelPage = () => <div>Teacher Panel Page</div>;
const CourseManagementPage = () => <div>Course Management Page</div>;
const ExamManagementPage = () => <div>Exam Management Page</div>;
const StudentManagementPage = () => <div>Student Management Page</div>;

const TeacherRoutes = () => {
  return (
    <Routes>
      <Route path="/teacher" element={<TeacherPanelPage />} />
      <Route path="/teacher/courses" element={<CourseManagementPage />} />
      <Route path="/teacher/exams" element={<ExamManagementPage />} />
      <Route path="/teacher/students" element={<StudentManagementPage />} />
    </Routes>
  );
};

export default TeacherRoutes;