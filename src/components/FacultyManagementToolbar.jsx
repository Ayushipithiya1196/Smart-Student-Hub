import React from "react";
import "../styles/FacultyManagementToolbar.css";

import {
  FiSearch,
  FiPlus,
} from "react-icons/fi";

function FacultyManagementToolbar() {

  return (

    <div className="toolbar">

      <div className="search-box">

        <FiSearch />

        <input
          type="text"
          placeholder="Search faculty..."
        />

      </div>

      <button className="add-btn">

        <FiPlus />

        Add Faculty

      </button>

    </div>

  );

}

export default FacultyManagementToolbar;