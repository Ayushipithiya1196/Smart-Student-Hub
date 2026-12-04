import React from "react";
import "../styles/sidebar.css";
import { NavLink, useNavigate } from "react-router-dom";

import {
  FiHome,
  FiUsers,
  FiUser,
  FiCheckSquare,
  FiAward,
  FiBarChart2,
  FiSettings,
  FiLogOut,
} from "react-icons/fi";

import { FaGraduationCap } from "react-icons/fa";
import { useAuth } from "../context/AuthContext";

function FacultySidebar() {
  const navigate = useNavigate();
  const { logout } = useAuth();
  return (
    <div className="sidebar">

      <div className="logo-section">
        <div className="logo-icon">
          <FaGraduationCap />
        </div>

        <div>
          <h2>Smart</h2>
          <span>Faculty Portal</span>
        </div>
      </div>

      <ul className="menu">

        <li>
          <NavLink
            to="/faculty"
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
            to="/students"
            className={({ isActive }) =>
              isActive ? "menu-link active" : "menu-link"
            }
          >
            <FiUsers />
            Students
          </NavLink>
        </li>

        <li>
          <NavLink
            to="/student-details"
            className={({ isActive }) =>
              isActive ? "menu-link active" : "menu-link"
            }
          >
            <FiUser />
            Student Details
          </NavLink>
        </li>

        <li>
          <NavLink
            to="/activity-approval"
            className={({ isActive }) =>
              isActive ? "menu-link active" : "menu-link"
            }
          >
            <FiCheckSquare />
            Activity Approval
          </NavLink>
        </li>

        <li>
          <NavLink
            to="/certificate-verification"
            className={({ isActive }) =>
              isActive ? "menu-link active" : "menu-link"
            }
          >
            <FiAward />
            Certificate Verification
          </NavLink>
        </li>

        <li>
          <NavLink
            to="/faculty-reports"
            className={({ isActive }) =>
              isActive ? "menu-link active" : "menu-link"
            }
          >
            <FiBarChart2 />
            Reports
          </NavLink>
        </li>

        <li>
          <NavLink
            to="/faculty-settings"
            className={({ isActive }) =>
              isActive ? "menu-link active" : "menu-link"
            }
          >
            <FiSettings />
            Settings
          </NavLink>
        </li>

      </ul>

      <div className="logout">
  <button onClick={() => { logout(); navigate("/"); }}>
    <FiLogOut />
    Logout
  </button>
</div>

    </div>
  );
}

export default FacultySidebar;