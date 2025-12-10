import React from 'react';
import { Routes, Route } from 'react-router-dom';
import Dashboard from '../pages/Dashboard';
import Profile from '../pages/Dashboard/components/Profile';
import Settings from '../pages/Dashboard/components/Settings';
import CoursePlayer from '../components/course/CoursePlayer';
import ExamPortal from '../pages/ExamPortal';
import PaymentPage from '../pages/PaymentPage';
import CartPage from '../pages/CartPage';
import LibraryPage from '../pages/LibraryPage';
import NoticeBoard from '../pages/NoticeBoard';

// Placeholder components for routes that don't have implementations yet
const DashboardPage = () => <div>Dashboard Page</div>;
const ProfilePage = () => <div>Profile Page</div>;
const SettingsPage = () => <div>Settings Page</div>;
const CoursePlayerPage = () => <div>Course Player Page</div>;
const ExamPortalPage = () => <div>Exam Portal Page</div>;
const PaymentPageComponent = () => <div>Payment Page</div>;
const CartPageComponent = () => <div>Cart Page</div>;
const LibraryPageComponent = () => <div>Library Page (Private)</div>;
const NoticeBoardPage = () => <div>Notice Board Page</div>;

const PrivateRoutes = () => {
  return (
    <Routes>
      <Route path="/dashboard" element={<DashboardPage />} />
      <Route path="/dashboard/profile" element={<ProfilePage />} />
      <Route path="/dashboard/settings" element={<SettingsPage />} />
      <Route path="/courses/:id" element={<CoursePlayerPage />} />
      <Route path="/exam" element={<ExamPortalPage />} />
      <Route path="/payment" element={<PaymentPageComponent />} />
      <Route path="/cart" element={<CartPageComponent />} />
      <Route path="/library" element={<LibraryPageComponent />} />
      <Route path="/notices" element={<NoticeBoardPage />} />
    </Routes>
  );
};

export default PrivateRoutes;