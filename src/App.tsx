import React, { Component } from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider, useAuth } from './contexts/AuthContext';
import { NotificationProvider } from './contexts/NotificationContext';
import { UserRole } from './types';
// Layouts
import { DashboardLayout } from './components/layout/DashboardLayout';
// Public Pages
import { HomePage } from './pages/HomePage';
import { LoginPage } from './pages/LoginPage';
import { RegisterPage } from './pages/RegisterPage';
// Student Pages
import { StudentDashboard } from './pages/student/StudentDashboard';
import { StudentDocuments } from './pages/student/StudentDocuments';
import { StudentPayments } from './pages/student/StudentPayments';
import { StudentProfile } from './pages/student/StudentProfile';
import { StudentCourses } from './pages/student/StudentCourses';
import { StudentNotifications } from './pages/student/StudentNotifications';
import { StudentSupport } from './pages/student/StudentSupport';
import { StudentAnalytics } from './pages/student/StudentAnalytics';
import { StudentReceipts } from './pages/student/StudentReceipts';
import { StudentClearance } from './pages/student/StudentClearance';
// Admin Pages
import { AdminDashboard } from './pages/admin/AdminDashboard';
import { AdminVerifications } from './pages/admin/AdminVerifications';
import { AdminUsers } from './pages/admin/AdminUsers';
import { AdminPayments } from './pages/admin/AdminPayments';
import { AdminReports } from './pages/admin/AdminReports';
import { AdminCourses } from './pages/admin/AdminCourses';
import { AdminMessaging } from './pages/admin/AdminMessaging';
import { AdminSettings } from './pages/admin/AdminSettings';
import { AdminQRAudit } from './pages/admin/AdminQRAudit';
// Finance Agent Pages
import { FinanceDashboard } from './pages/finance/FinanceDashboard';
import { FinanceRecordPayment } from './pages/finance/FinanceRecordPayment';
import { FinancePendingPayments } from './pages/finance/FinancePendingPayments';
import { FinanceQRVerification } from './pages/finance/FinanceQRVerification';
import { FinanceRefunds } from './pages/finance/FinanceRefunds';
import { FinanceReports } from './pages/finance/FinanceReports';
import { FinanceMessaging } from './pages/finance/FinanceMessaging';
import { FinanceCourseFees } from './pages/finance/FinanceCourseFees';
import { FinanceSettings } from './pages/finance/FinanceSettings';
// Super Admin Pages
import { SuperAdminDashboard } from './pages/superadmin/SuperAdminDashboard';
import { SuperAdminUniversities } from './pages/superadmin/SuperAdminUniversities';
import { SuperAdminUsers } from './pages/superadmin/SuperAdminUsers';
import { SuperAdminFinance } from './pages/superadmin/SuperAdminFinance';
import { SuperAdminAnalytics } from './pages/superadmin/SuperAdminAnalytics';
import { SuperAdminNotifications } from './pages/superadmin/SuperAdminNotifications';
import { SuperAdminSecurity } from './pages/superadmin/SuperAdminSecurity';
import { SuperAdminSettings } from './pages/superadmin/SuperAdminSettings';
import { SuperAdminAudit } from './pages/superadmin/SuperAdminAudit';
import { SuperAdminQRSystem } from './pages/superadmin/SuperAdminQRSystem';
// Public Verification Page
import { VerifyReceipt } from './pages/VerifyReceipt';
// Protected Route Component
const ProtectedRoute = ({
  children,
  allowedRoles



}: {children: React.ReactNode;allowedRoles: UserRole[];}) => {
  const { currentUser, isAuthenticated, isLoading } = useAuth();
  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-slate-50">
        Loading...
      </div>);

  }
  if (!isAuthenticated || !currentUser) {
    return <Navigate to="/login" replace />;
  }
  if (!allowedRoles.includes(currentUser.role)) {
    // Redirect to their respective dashboard if they try to access wrong portal
    return <Navigate to={`/${currentUser.role}/dashboard`} replace />;
  }
  return <>{children}</>;
};
// Main App Component
export const App = () => {
  return (
    <AuthProvider>
      <NotificationProvider>
        <BrowserRouter>
          <Routes>
            {/* Public Routes */}
            <Route path="/" element={<HomePage />} />
            <Route path="/login" element={<LoginPage />} />
            <Route path="/register" element={<RegisterPage />} />
            <Route path="/verify/:receiptId" element={<VerifyReceipt />} />

            {/* Student Portal */}
            <Route
              path="/student"
              element={
              <ProtectedRoute allowedRoles={[UserRole.STUDENT]}>
                  <DashboardLayout />
                </ProtectedRoute>
              }>
              
              <Route
                index
                element={<Navigate to="/student/dashboard" replace />} />
              
              <Route path="dashboard" element={<StudentDashboard />} />
              <Route path="documents" element={<StudentDocuments />} />
              <Route path="payments" element={<StudentPayments />} />
              <Route path="profile" element={<StudentProfile />} />
              <Route path="courses" element={<StudentCourses />} />
              <Route path="notifications" element={<StudentNotifications />} />
              <Route path="support" element={<StudentSupport />} />
              <Route path="analytics" element={<StudentAnalytics />} />
              <Route path="receipts" element={<StudentReceipts />} />
              <Route path="clearance" element={<StudentClearance />} />
            </Route>

            {/* Admin Portal */}
            <Route
              path="/admin"
              element={
              <ProtectedRoute allowedRoles={[UserRole.ADMIN]}>
                  <DashboardLayout />
                </ProtectedRoute>
              }>
              
              <Route
                index
                element={<Navigate to="/admin/dashboard" replace />} />
              
              <Route path="dashboard" element={<AdminDashboard />} />
              <Route path="verifications" element={<AdminVerifications />} />
              <Route path="payments" element={<AdminPayments />} />
              <Route path="reports" element={<AdminReports />} />
              <Route path="users" element={<AdminUsers />} />
              <Route path="courses" element={<AdminCourses />} />
              <Route path="messaging" element={<AdminMessaging />} />
              <Route path="settings" element={<AdminSettings />} />
              <Route path="qr-audit" element={<AdminQRAudit />} />
            </Route>

            {/* Finance Agent Portal */}
            <Route
              path="/finance"
              element={
              <ProtectedRoute allowedRoles={[UserRole.FINANCE]}>
                  <DashboardLayout />
                </ProtectedRoute>
              }>
              
              <Route
                index
                element={<Navigate to="/finance/dashboard" replace />} />
              
              <Route path="dashboard" element={<FinanceDashboard />} />
              <Route path="record-payment" element={<FinanceRecordPayment />} />
              <Route path="pending" element={<FinancePendingPayments />} />
              <Route
                path="qr-verification"
                element={<FinanceQRVerification />} />
              
              <Route path="refunds" element={<FinanceRefunds />} />
              <Route path="reports" element={<FinanceReports />} />
              <Route path="messaging" element={<FinanceMessaging />} />
              <Route path="course-fees" element={<FinanceCourseFees />} />
              <Route path="settings" element={<FinanceSettings />} />
            </Route>

            {/* Super Admin Portal */}
            <Route
              path="/superadmin"
              element={
              <ProtectedRoute allowedRoles={[UserRole.SUPERADMIN]}>
                  <DashboardLayout />
                </ProtectedRoute>
              }>
              
              <Route
                index
                element={<Navigate to="/superadmin/dashboard" replace />} />
              
              <Route path="dashboard" element={<SuperAdminDashboard />} />
              <Route path="universities" element={<SuperAdminUniversities />} />
              <Route path="users" element={<SuperAdminUsers />} />
              <Route path="finance" element={<SuperAdminFinance />} />
              <Route path="analytics" element={<SuperAdminAnalytics />} />
              <Route
                path="notifications"
                element={<SuperAdminNotifications />} />
              
              <Route path="security" element={<SuperAdminSecurity />} />
              <Route path="settings" element={<SuperAdminSettings />} />
              <Route path="audit" element={<SuperAdminAudit />} />
              <Route path="qr-system" element={<SuperAdminQRSystem />} />
            </Route>

            {/* Fallback */}
            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </BrowserRouter>
      </NotificationProvider>
    </AuthProvider>);

};