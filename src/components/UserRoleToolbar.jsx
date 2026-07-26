import React from "react";
import "../styles/UserRoleToolbar.css";

import {
  FiSearch,
  FiFilter
} from "react-icons/fi";

function UserRoleToolbar() {

  return (

    <div className="toolbar">

      <div className="search-box">

        <FiSearch />

        <input
          type="text"
          placeholder="Search user..."
        />

      </div>

      <button className="filter-btn">

        <FiFilter />

        Filter Role

      </button>

    </div>

  );

}

export default UserRoleToolbar;