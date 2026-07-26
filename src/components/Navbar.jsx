import React from "react";
import "../styles/navbar.css";

import {
  FiBell,
  FiSearch,
  FiUser,
} from "react-icons/fi";

function Navbar() {
  return (
    <nav className="navbar">

      <div className="search-box">

        <FiSearch />

        <input
          type="text"
          placeholder="Search..."
        />

      </div>

      <div className="nav-right">

        <button className="icon-btn">
          <FiBell />
        </button>

        <div className="profile">

          <div className="profile-img">
            <FiUser />
          </div>

          <div>
            <h4>Ayushi</h4>
            <p>Student</p>
          </div>

        </div>

      </div>

    </nav>
  );
}

export default Navbar;