
import React from "react";
import "../styles/DepartmentToolbar.css";

import {
  FiSearch,
  FiPlus,
} from "react-icons/fi";

function DepartmentToolbar() {

  return (

    <div className="toolbar">

      <div className="search-box">

        <FiSearch />

        <input
          type="text"
          placeholder="Search department..."
        />

      </div>

      <button className="add-btn">

        <FiPlus />

        Add Department

      </button>

    </div>

  );

}

export default DepartmentToolbar;