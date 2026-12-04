import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import { AuthProvider, useAuth } from "./context/AuthContext";
import { DataProvider } from "./context/DataContext";

import Login from "./pages/auth/login.jsx";
import Register from "./pages/auth/Register";
import ForgotPassword from "./pages/auth/ForgotPassword";
import ResetPassword from "./pages/auth/ResetPassword";

import Dashboard from "./pages/student/Dashboard";
import Profile from "./pages/student/Profile";
import Activities from "./pages/student/Activities";
import Certificates from "./pages/student/Certificates";
import Portfolio from "./pages/student/Portfolio";
import PublicPortfolio from "./pages/student/PublicPortfolio";
import StudentOpportunities from "./pages/student/Opportunities";
import StudentNotifications from "./pages/student/Notifications";
import StudentSettings from "./pages/student/StudentSettings";

import FacultyDashboard from "./pages/faculty/FacultyDashboard";
import Students from "./pages/faculty/Students";
import StudentDetails from "./pages/faculty/StudentDetails";
import ActivityApproval from "./pages/faculty/ActivityApproval";
import CertificateVerification from "./pages/faculty/CertificateVerification";
import FacultyReports from "./pages/faculty/FacultyReports";
import FacultyNotifications from "./pages/faculty/Notifications";
import FacultySettings from "./pages/faculty/FacultySettings";

import AdminDashboard from "./pages/admin/AdminDashboard";
import StudentManagement from "./pages/admin/StudentManagement";
import FacultyManagement from "./pages/admin/FacultyManagement";
import DepartmentManagement from "./pages/admin/DepartmentManagement";
import UserRoleManagement from "./pages/admin/UserRoleManagement";
import CollegeSettings from "./pages/admin/CollegeSettings";
import SystemSettings from "./pages/admin/SystemSettings";
import AdminReports from "./pages/admin/AdminReports";
import AdminOpportunities from "./pages/admin/AdminOpportunities";
import AdminIntegrations from "./pages/admin/AdminIntegrations";
import NotFound from "./pages/NotFound";

const ProtectedRoute = ({ children, allowedRoles }) => {
  const { isAuthenticated, role } = useAuth();
  if (!isAuthenticated) {
    return <Navigate to="/login" replace />;
  }
  if (allowedRoles && !allowedRoles.includes(role)) {
    if (role === "faculty") return <Navigate to="/faculty" replace />;
    if (role === "admin") return <Navigate to="/admin" replace />;
    return <Navigate to="/dashboard" replace />;
  }
  return children;
};

function App() {
  return (
    <AuthProvider>
      <DataProvider>
        <BrowserRouter>
          <Routes>
            {/* Public Auth & Shared Portfolio */}
            <Route path="/" element={<Login />} />
            <Route path="/login" element={<Login />} />
            <Route path="/register" element={<Register />} />
            <Route path="/forgot-password" element={<ForgotPassword />} />
            <Route path="/reset-password" element={<ResetPassword />} />
            <Route path="/portfolio/public/:studentId" element={<PublicPortfolio />} />

            {/* Student Routes */}
            <Route path="/dashboard" element={<ProtectedRoute allowedRoles={["student", "admin"]}><Dashboard /></ProtectedRoute>} />
            <Route path="/profile" element={<ProtectedRoute allowedRoles={["student", "admin"]}><Profile /></ProtectedRoute>} />
            <Route path="/activities" element={<ProtectedRoute allowedRoles={["student", "admin"]}><Activities /></ProtectedRoute>} />
            <Route path="/certificates" element={<ProtectedRoute allowedRoles={["student", "admin"]}><Certificates /></ProtectedRoute>} />
            <Route path="/portfolio" element={<ProtectedRoute allowedRoles={["student", "admin"]}><Portfolio /></ProtectedRoute>} />
            <Route path="/opportunities" element={<ProtectedRoute allowedRoles={["student", "admin"]}><StudentOpportunities /></ProtectedRoute>} />
            <Route path="/notifications" element={<ProtectedRoute allowedRoles={["student", "admin"]}><StudentNotifications /></ProtectedRoute>} />
            <Route path="/settings" element={<ProtectedRoute allowedRoles={["student", "admin"]}><StudentSettings /></ProtectedRoute>} />

            {/* Faculty Routes */}
            <Route path="/faculty" element={<ProtectedRoute allowedRoles={["faculty", "admin"]}><FacultyDashboard /></ProtectedRoute>} />
            <Route path="/students" element={<ProtectedRoute allowedRoles={["faculty", "admin"]}><Students /></ProtectedRoute>} />
            <Route path="/student-details" element={<ProtectedRoute allowedRoles={["faculty", "admin"]}><StudentDetails /></ProtectedRoute>} />
            <Route path="/student-details/:id" element={<ProtectedRoute allowedRoles={["faculty", "admin"]}><StudentDetails /></ProtectedRoute>} />
            <Route path="/activity-approval" element={<ProtectedRoute allowedRoles={["faculty", "admin"]}><ActivityApproval /></ProtectedRoute>} />
            <Route path="/certificate-verification" element={<ProtectedRoute allowedRoles={["faculty", "admin"]}><CertificateVerification /></ProtectedRoute>} />
            <Route path="/faculty-reports" element={<ProtectedRoute allowedRoles={["faculty", "admin"]}><FacultyReports /></ProtectedRoute>} />
            <Route path="/faculty-notifications" element={<ProtectedRoute allowedRoles={["faculty", "admin"]}><FacultyNotifications /></ProtectedRoute>} />
            <Route path="/faculty-settings" element={<ProtectedRoute allowedRoles={["faculty", "admin"]}><FacultySettings /></ProtectedRoute>} />

            {/* Admin Routes */}
            <Route path="/admin" element={<ProtectedRoute allowedRoles={["admin"]}><AdminDashboard /></ProtectedRoute>} />
            <Route path="/student-management" element={<ProtectedRoute allowedRoles={["admin"]}><StudentManagement /></ProtectedRoute>} />
            <Route path="/faculty-management" element={<ProtectedRoute allowedRoles={["admin"]}><FacultyManagement /></ProtectedRoute>} />
            <Route path="/department-management" element={<ProtectedRoute allowedRoles={["admin"]}><DepartmentManagement /></ProtectedRoute>} />
            <Route path="/user-role-management" element={<ProtectedRoute allowedRoles={["admin"]}><UserRoleManagement /></ProtectedRoute>} />
            <Route path="/admin-opportunities" element={<ProtectedRoute allowedRoles={["admin"]}><AdminOpportunities /></ProtectedRoute>} />
            <Route path="/admin-integrations" element={<ProtectedRoute allowedRoles={["admin"]}><AdminIntegrations /></ProtectedRoute>} />
            <Route path="/college-settings" element={<ProtectedRoute allowedRoles={["admin"]}><CollegeSettings /></ProtectedRoute>} />
            <Route path="/system-settings" element={<ProtectedRoute allowedRoles={["admin"]}><SystemSettings /></ProtectedRoute>} />
            <Route path="/admin-settings" element={<ProtectedRoute allowedRoles={["admin"]}><SystemSettings /></ProtectedRoute>} />
            <Route path="/admin-reports" element={<ProtectedRoute allowedRoles={["admin"]}><AdminReports /></ProtectedRoute>} />

            {/* 404 Fallback */}
            <Route path="*" element={<NotFound />} />
          </Routes>
        </BrowserRouter>
      </DataProvider>
    </AuthProvider>
  );
}

export default App;
