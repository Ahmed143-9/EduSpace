import React from 'react';
import { Routes, Route } from 'react-router-dom';
import Home from '../pages/Home/components/App';
import About from '../pages/About';
import Contact from '../pages/Contact';
import Courses from '../pages/Courses';
import LibraryPage from '../pages/LibraryPage';
import Login from '../components/auth/Login';
import Register from '../components/auth/Register';
import ForgotPassword from '../components/auth/ForgotPassword';
import CourseDetail from '../components/course/CoursePlayer';
import LibraryItem from '../components/library/ResourceCard';

// Placeholder components for routes that don't have implementations yet
const AboutPage = () => <div>About Page</div>;
const ContactPage = () => <div>Contact Page</div>;
const CoursesPage = () => <div>Courses Page</div>;
const LibraryPageComponent = () => <div>Library Page</div>;
const LoginPage = () => <div>Login Page</div>;
const RegisterPage = () => <div>Register Page</div>;
const ForgotPasswordPage = () => <div>Forgot Password Page</div>;
const CourseDetailPage = () => <div>Course Detail Page</div>;
const LibraryItemPage = () => <div>Library Item Page</div>;

const PublicRoutes = () => {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/about" element={<AboutPage />} />
      <Route path="/contact" element={<ContactPage />} />
      <Route path="/courses" element={<CoursesPage />} />
      <Route path="/courses/:id" element={<CourseDetailPage />} />
      <Route path="/library" element={<LibraryPageComponent />} />
      <Route path="/library/:id" element={<LibraryItemPage />} />
      <Route path="/login" element={<LoginPage />} />
      <Route path="/register" element={<RegisterPage />} />
      <Route path="/forgot-password" element={<ForgotPasswordPage />} />
    </Routes>
  );
};

export default PublicRoutes;