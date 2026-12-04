import React from "react";
import "../styles/sidebar.css";
import { NavLink, useNavigate } from "react-router-dom";

import {
  FiHome,
  FiUsers,
  FiUserCheck,
  FiGrid,
  FiShield,
  FiSettings,
  FiBarChart2,
  FiLogOut,
} from "react-icons/fi";

import { FaGraduationCap } from "react-icons/fa";
import { useAuth } from "../context/AuthContext";

function AdminSidebar() {
  const navigate = useNavigate();
  const { logout } = useAuth();
  return (
    <div className="sidebar">

      {/* Logo */}
      <div className="logo-section">
        <div className="logo-icon">
          <FaGraduationCap />
        </div>

        <div>
          <h2>Smart</h2>
          <span>Admin Portal</span>
        </div>
      </div>

      {/* Menu */}
      <ul className="menu">

        <li>
          <NavLink
            to="/admin"
            className={({ isActive }) =>
              isActive ? "menu-link active" : "menu-link"
            }
          >
            <FiHome />
            Dashboard
          </NavLink>
        </li>

        <li>
          <NavLink
            to="/student-management"
            className={({ isActive }) =>
              isActive ? "menu-link active" : "menu-link"
            }
          >
            <FiUsers />
            Student Management
          </NavLink>
        </li>

        <li>
          <NavLink
            to="/faculty-management"
            className={({ isActive }) =>
              isActive ? "menu-link active" : "menu-link"
            }
          >
            <FiUserCheck />
            Faculty Management
          </NavLink>
        </li>

        <li>
          <NavLink
            to="/department-management"
            className={({ isActive }) =>
              isActive ? "menu-link active" : "menu-link"
            }
          >
            <FiGrid />
            Department Management
          </NavLink>
        </li>

        <li>
          <NavLink
            to="/user-role-management"
            className={({ isActive }) =>
              isActive ? "menu-link active" : "menu-link"
            }
          >
            <FiShield />
            User Role Management
          </NavLink>
        </li>

        <li>
          <NavLink
            to="/college-settings"
            className={({ isActive }) =>
              isActive ? "menu-link active" : "menu-link"
            }
          >
            <FiSettings />
            College Settings
          </NavLink>
        </li>

        <li>
          <NavLink
            to="/system-settings"
            className={({ isActive }) =>
              isActive ? "menu-link active" : "menu-link"
            }
          >
            <FiSettings />
            System Settings
          </NavLink>
        </li>

        <li>
          <NavLink
            to="/admin-reports"
            className={({ isActive }) =>
              isActive ? "menu-link active" : "menu-link"
            }
          >
            <FiBarChart2 />
            Reports
          </NavLink>
        </li>

      </ul>

      {/* Logout */}
      <div className="logout">
  <button onClick={() => { logout(); navigate("/"); }}>
    <FiLogOut />
    Logout
  </button>
</div>
    </div>
  );
}

export default AdminSidebar;