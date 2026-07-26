import React from "react";
import { NavLink } from "react-router-dom";
import "../styles/sidebar.css";

import {
  FiHome,
  FiUser,
  FiAward,
  FiFolder,
  FiBook,
  FiUsers,
  FiSettings,
  FiLogOut
} from "react-icons/fi";

import { FaGraduationCap } from "react-icons/fa";

const Sidebar = () => {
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

        <li>
          <NavLink to="/dashboard" className={({ isActive }) =>
    isActive ? "menu-link active" : "menu-link"
}>
            <FiHome />
            <span>Dashboard</span>
          </NavLink>
        </li>

        <li>
          <NavLink to="/profile" className={({ isActive }) =>
    isActive ? "menu-link active" : "menu-link"
}>
            <FiUser />
            <span>Profile</span>
          </NavLink>
        </li>

        <li>
          <NavLink to="/activities" className={({ isActive }) =>
    isActive ? "menu-link active" : "menu-link"
}>
            <FiBook />
            <span>Activities</span>
          </NavLink>
        </li>

        <li>
          <NavLink to="/certificates" className={({ isActive }) =>
    isActive ? "menu-link active" : "menu-link"
}>
            <FiAward />
            <span>Certificates</span>
          </NavLink>
        </li>

        <li>
          <NavLink to="/portfolio" className={({ isActive }) =>
    isActive ? "menu-link active" : "menu-link"
}>
            <FiFolder />
            <span>Portfolio</span>
          </NavLink>
        </li>

        <li>
          <NavLink to="/faculty" className={({ isActive }) =>
    isActive ? "menu-link active" : "menu-link"
}>
            <FiUsers />
            <span>Faculty</span>
          </NavLink>
        </li>

        <li>
          <NavLink to="/admin" className={({ isActive }) =>
    isActive ? "menu-link active" : "menu-link"
}>
            <FiSettings />
            <span>Settings</span>
          </NavLink>
        </li>

      </ul>

      <div className="logout">

        <button>
          <FiLogOut />
          Logout
        </button>

      </div>

    </div>
  );
};

export default Sidebar;