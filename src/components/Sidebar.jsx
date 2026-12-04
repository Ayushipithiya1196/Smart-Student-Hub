import React from "react";
import { NavLink, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import "../styles/sidebar.css";

import {
  FiHome,
  FiUser,
  FiAward,
  FiFolder,
  FiBook,
  FiUsers,
  FiSettings,
  FiLogOut,
  FiCheckSquare,
  FiFileText,
  FiSliders,
  FiShield,
  FiBriefcase,
  FiBell,
  FiLink,
} from "react-icons/fi";

import { FaGraduationCap } from "react-icons/fa";

const Sidebar = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const role = user?.role || "student";

  const handleLogout = () => {
    logout();
    navigate("/");
  };

  const renderMenuItems = () => {
    if (role === "faculty") {
      return (
        <>
          <li>
            <NavLink to="/faculty" className={({ isActive }) => isActive ? "menu-link active" : "menu-link"}>
              <FiHome />
              <span>Dashboard</span>
            </NavLink>
          </li>
          <li>
            <NavLink to="/students" className={({ isActive }) => isActive ? "menu-link active" : "menu-link"}>
              <FiUsers />
              <span>Students</span>
            </NavLink>
          </li>
          <li>
            <NavLink to="/activity-approval" className={({ isActive }) => isActive ? "menu-link active" : "menu-link"}>
              <FiCheckSquare />
              <span>Approvals</span>
            </NavLink>
          </li>
          <li>
            <NavLink to="/certificate-verification" className={({ isActive }) => isActive ? "menu-link active" : "menu-link"}>
              <FiAward />
              <span>Certificates</span>
            </NavLink>
          </li>
          <li>
            <NavLink to="/faculty-reports" className={({ isActive }) => isActive ? "menu-link active" : "menu-link"}>
              <FiFileText />
              <span>Reports</span>
            </NavLink>
          </li>
          <li>
            <NavLink to="/faculty-notifications" className={({ isActive }) => isActive ? "menu-link active" : "menu-link"}>
              <FiBell />
              <span>Alerts</span>
            </NavLink>
          </li>
          <li>
            <NavLink to="/faculty-settings" className={({ isActive }) => isActive ? "menu-link active" : "menu-link"}>
              <FiSettings />
              <span>Settings</span>
            </NavLink>
          </li>
        </>
      );
    }

    if (role === "admin") {
      return (
        <>
          <li>
            <NavLink to="/admin" className={({ isActive }) => isActive ? "menu-link active" : "menu-link"}>
              <FiHome />
              <span>Dashboard</span>
            </NavLink>
          </li>
          <li>
            <NavLink to="/student-management" className={({ isActive }) => isActive ? "menu-link active" : "menu-link"}>
              <FiUsers />
              <span>Students</span>
            </NavLink>
          </li>
          <li>
            <NavLink to="/faculty-management" className={({ isActive }) => isActive ? "menu-link active" : "menu-link"}>
              <FiShield />
              <span>Faculty</span>
            </NavLink>
          </li>
          <li>
            <NavLink to="/department-management" className={({ isActive }) => isActive ? "menu-link active" : "menu-link"}>
              <FiSliders />
              <span>Departments</span>
            </NavLink>
          </li>
          <li>
            <NavLink to="/user-role-management" className={({ isActive }) => isActive ? "menu-link active" : "menu-link"}>
              <FiUser />
              <span>Roles</span>
            </NavLink>
          </li>
          <li>
            <NavLink to="/admin-opportunities" className={({ isActive }) => isActive ? "menu-link active" : "menu-link"}>
              <FiBriefcase />
              <span>Opportunities</span>
            </NavLink>
          </li>
          <li>
            <NavLink to="/admin-integrations" className={({ isActive }) => isActive ? "menu-link active" : "menu-link"}>
              <FiLink />
              <span>LMS / ERP</span>
            </NavLink>
          </li>
          <li>
            <NavLink to="/admin-reports" className={({ isActive }) => isActive ? "menu-link active" : "menu-link"}>
              <FiFileText />
              <span>NAAC Reports</span>
            </NavLink>
          </li>
          <li>
            <NavLink to="/college-settings" className={({ isActive }) => isActive ? "menu-link active" : "menu-link"}>
              <FiSettings />
              <span>College Info</span>
            </NavLink>
          </li>
          <li>
            <NavLink to="/system-settings" className={({ isActive }) => isActive ? "menu-link active" : "menu-link"}>
              <FiSettings />
              <span>Settings</span>
            </NavLink>
          </li>
        </>
      );
    }

    // Default: Student Menu
    return (
      <>
        <li>
          <NavLink to="/dashboard" className={({ isActive }) => isActive ? "menu-link active" : "menu-link"}>
            <FiHome />
            <span>Dashboard</span>
          </NavLink>
        </li>
        <li>
          <NavLink to="/profile" className={({ isActive }) => isActive ? "menu-link active" : "menu-link"}>
            <FiUser />
            <span>Profile</span>
          </NavLink>
        </li>
        <li>
          <NavLink to="/activities" className={({ isActive }) => isActive ? "menu-link active" : "menu-link"}>
            <FiBook />
            <span>Activities</span>
          </NavLink>
        </li>
        <li>
          <NavLink to="/certificates" className={({ isActive }) => isActive ? "menu-link active" : "menu-link"}>
            <FiAward />
            <span>Certificates</span>
          </NavLink>
        </li>
        <li>
          <NavLink to="/portfolio" className={({ isActive }) => isActive ? "menu-link active" : "menu-link"}>
            <FiFolder />
            <span>Portfolio</span>
          </NavLink>
        </li>
        <li>
          <NavLink to="/opportunities" className={({ isActive }) => isActive ? "menu-link active" : "menu-link"}>
            <FiBriefcase />
            <span>Opportunities</span>
          </NavLink>
        </li>
        <li>
          <NavLink to="/notifications" className={({ isActive }) => isActive ? "menu-link active" : "menu-link"}>
            <FiBell />
            <span>Notifications</span>
          </NavLink>
        </li>
        <li>
          <NavLink to="/settings" className={({ isActive }) => isActive ? "menu-link active" : "menu-link"}>
            <FiSettings />
            <span>Settings</span>
          </NavLink>
        </li>
      </>
    );
  };

  return (
    <div className="sidebar">
      <div className="logo-section">
        <div className="logo-icon">
          <FaGraduationCap />
        </div>

        <div>
          <h2>Smart</h2>
          <span>Student Hub</span>
        </div>
      </div>

      <ul className="menu">
        {renderMenuItems()}
      </ul>

      <div className="logout">
        <button onClick={handleLogout}>
          <FiLogOut />
          Logout
        </button>
      </div>
    </div>
  );
};

export default Sidebar;
