import { BrowserRouter, Routes, Route } from "react-router-dom";
import { AuthProvider } from "./context/AuthContext";
import { DataProvider } from "./context/DataContext";

import Login from "./pages/auth/Login";
import Register from "./pages/auth/Register";
import ForgotPassword from "./pages/auth/ForgotPassword";
import ResetPassword from "./pages/auth/ResetPassword";

import Dashboard from "./pages/student/Dashboard";
import Profile from "./pages/student/Profile";
import Activities from "./pages/student/Activities";
import Certificates from "./pages/student/Certificates";
import Portfolio from "./pages/student/Portfolio";

import FacultyDashboard from "./pages/faculty/FacultyDashboard";
import AdminDashboard from "./pages/admin/AdminDashboard";
import Students from "./pages/faculty/Students";
import StudentDetails from "./pages/faculty/StudentDetails";
import ActivityApproval from "./pages/faculty/ActivityApproval";
import CertificateVerification from "./pages/faculty/CertificateVerification";
import StudentManagement from "./pages/admin/StudentManagement";
import FacultyReports from "./pages/faculty/FacultyReports";
import FacultyManagement from "./pages/admin/FacultyManagement";
import DepartmentManagement from "./pages/admin/DepartmentManagement";
import UserRoleManagement from "./pages/admin/UserRoleManagement";
import SystemSettings from "./pages/admin/SystemSettings";
import AdminReports from "./pages/admin/AdminReports";

function App() {
  return (
    <AuthProvider>
      <DataProvider>
        <BrowserRouter>
          <Routes>
            <Route path="/" element={<Login />} />
            <Route path="/login" element={<Login />} />
            <Route path="/register" element={<Register />} />
            <Route path="/forgot-password" element={<ForgotPassword />} />
            <Route path="/reset-password" element={<ResetPassword />} />

            <Route path="/dashboard" element={<Dashboard />} />
            <Route path="/profile" element={<Profile />} />
            <Route path="/activities" element={<Activities />} />
            <Route path="/certificates" element={<Certificates />} />
            <Route path="/portfolio" element={<Portfolio />} />

            <Route path="/faculty" element={<FacultyDashboard />} />
            <Route path="/admin" element={<AdminDashboard />} />
            <Route path="/students" element={<Students />} /> 
            <Route path="/student-details" element={<StudentDetails />} />
            <Route path="/activity-approval" element={<ActivityApproval />} />
            <Route path="/certificate-verification" element={<CertificateVerification />} />
            <Route path="/faculty-reports" element={<FacultyReports />} />
            <Route path="/student-management" element={<StudentManagement />} />
            <Route path="/faculty-management" element={<FacultyManagement />} />
            <Route path="/department-management" element={<DepartmentManagement />} />
            <Route path="/user-role-management" element={<UserRoleManagement />} />
            <Route path="/system-settings" element={<SystemSettings />} />
            <Route path="/admin-reports" element={<AdminReports />} />
          </Routes>
        </BrowserRouter>
      </DataProvider>
    </AuthProvider>
  );
}

export default App;
