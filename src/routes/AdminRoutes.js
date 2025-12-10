import React from 'react';
import { Routes, Route } from 'react-router-dom';
import AdminPanel from '../pages/AdminPanel';
import UsersManagement from '../pages/AdminPanel/components/UsersManagement';
import CoursesManagement from '../pages/AdminPanel/components/CoursesManagement';
import LibraryManagement from '../pages/AdminPanel/components/LibraryManagement';
import ExamsManagement from '../pages/AdminPanel/components/ExamsManagement';
import PaymentsManagement from '../pages/AdminPanel/components/PaymentsManagement';

// Placeholder components for routes that don't have implementations yet
const AdminPanelPage = () => <div>Admin Panel Page</div>;
const UsersManagementPage = () => <div>Users Management Page</div>;
const CoursesManagementPage = () => <div>Courses Management Page</div>;
const LibraryManagementPage = () => <div>Library Management Page</div>;
const ExamsManagementPage = () => <div>Exams Management Page</div>;
const PaymentsManagementPage = () => <div>Payments Management Page</div>;

const AdminRoutes = () => {
  return (
    <Routes>
      <Route path="/admin" element={<AdminPanelPage />} />
      <Route path="/admin/users" element={<UsersManagementPage />} />
      <Route path="/admin/courses" element={<CoursesManagementPage />} />
      <Route path="/admin/library" element={<LibraryManagementPage />} />
      <Route path="/admin/exams" element={<ExamsManagementPage />} />
      <Route path="/admin/payments" element={<PaymentsManagementPage />} />
    </Routes>
  );
};

export default AdminRoutes;