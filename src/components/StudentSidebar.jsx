import React from "react";
import "../styles/sidebar.css";
import { NavLink, useNavigate } from "react-router-dom";

import {
  FiHome,
  FiUser,
  FiBook,
  FiAward,
  FiFolder,
  FiBell,
  FiSettings,
  FiLogOut,
} from "react-icons/fi";

import { FaGraduationCap } from "react-icons/fa";
import { useAuth } from "../context/AuthContext";

function StudentSidebar() {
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
          <span>Student Hub</span>
        </div>
      </div>

      <ul className="menu">

        <li><NavLink to="/dashboard" className={({isActive})=>isActive?"menu-link active":"menu-link"}><FiHome/>Dashboard</NavLink></li>

        <li><NavLink to="/profile" className={({isActive})=>isActive?"menu-link active":"menu-link"}><FiUser/>Profile</NavLink></li>

        <li><NavLink to="/activities" className={({isActive})=>isActive?"menu-link active":"menu-link"}><FiBook/>Activities</NavLink></li>

        <li><NavLink to="/certificates" className={({isActive})=>isActive?"menu-link active":"menu-link"}><FiAward/>Certificates</NavLink></li>

        <li><NavLink to="/portfolio" className={({isActive})=>isActive?"menu-link active":"menu-link"}><FiFolder/>Portfolio</NavLink></li>

        <li><NavLink to="/notifications" className={({isActive})=>isActive?"menu-link active":"menu-link"}><FiBell/>Notifications</NavLink></li>

        <li><NavLink to="/settings" className={({isActive})=>isActive?"menu-link active":"menu-link"}><FiSettings/>Settings</NavLink></li>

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

export default StudentSidebar;