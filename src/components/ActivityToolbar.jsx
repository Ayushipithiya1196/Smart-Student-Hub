import React from "react";
import "../styles/ActivityToolbar.css";

import {
  FiSearch,
  FiFilter,
  FiPlus,
} from "react-icons/fi";

function ActivityToolbar({ onAdd }) {
  return (
    <div className="toolbar">
      {/* Search Box */}
      <div className="search-box">
        <FiSearch />

        <input
          type="text"
          placeholder="Search activities..."
        />
      </div>

      {/* Right Side Buttons */}
      <div className="toolbar-right">
        <button className="filter-btn">
          <FiFilter />
          Filter
        </button>

        <button
          className="add-btn"
          onClick={onAdd}
        >
          <FiPlus />
          Add Activity
        </button>
      </div>
    </div>
  );
}

export default ActivityToolbar;