import React from "react";
import "../styles/StudentManagementToolbar.css";

import {
  FiSearch,
  FiPlus
} from "react-icons/fi";

function StudentManagementToolbar() {

  return (

    <div className="toolbar">

      <div className="search-box">

        <FiSearch />

        <input
          type="text"
          placeholder="Search students..."
        />

      </div>

      <button className="add-btn">

        <FiPlus />

        Add Student

      </button>

    </div>

  );

}

export default StudentManagementToolbar;