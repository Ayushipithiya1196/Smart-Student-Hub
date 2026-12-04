import React from "react";
import "../styles/ActivityToolbar.css";
import { FiSearch, FiPlus } from "react-icons/fi";

function ActivityToolbar({
  onAdd,
  searchTerm = "",
  onSearchChange,
  statusFilter = "All",
  onStatusChange,
  categoryFilter = "All",
  onCategoryChange,
}) {
  return (
    <div className="toolbar" style={{ flexWrap: "wrap", gap: "12px" }}>
      {/* Search Box */}
      <div className="search-box">
        <FiSearch />
        <input
          type="text"
          placeholder="Search activities, organizations, or skills..."
          value={searchTerm}
          onChange={(e) => onSearchChange && onSearchChange(e.target.value)}
        />
      </div>

      {/* Right Side Controls */}
      <div className="toolbar-right" style={{ flexWrap: "wrap", gap: "10px" }}>
        <select
          value={categoryFilter}
          onChange={(e) => onCategoryChange && onCategoryChange(e.target.value)}
          className="filter-btn"
          style={{ padding: "8px 12px", borderRadius: "10px", border: "1px solid #E2E8F0", background: "#fff", cursor: "pointer" }}
        >
          <option value="All">All Categories</option>
          <option value="Workshop">Workshop</option>
          <option value="Conference">Conference</option>
          <option value="Seminar">Seminar</option>
          <option value="Online Course">Online Course (MOOC)</option>
          <option value="Certification">Certification</option>
          <option value="Internship">Internship</option>
          <option value="Hackathon">Hackathon</option>
          <option value="Competition">Competition</option>
          <option value="Leadership">Leadership</option>
          <option value="Volunteering">Volunteering</option>
          <option value="Community Service">Community Service</option>
          <option value="Research">Research</option>
          <option value="Cultural Activity">Cultural Activity</option>
          <option value="Sports">Sports</option>
        </select>

        <select
          value={statusFilter}
          onChange={(e) => onStatusChange && onStatusChange(e.target.value)}
          className="filter-btn"
          style={{ padding: "8px 12px", borderRadius: "10px", border: "1px solid #E2E8F0", background: "#fff", cursor: "pointer" }}
        >
          <option value="All">All Statuses</option>
          <option value="Approved">Approved</option>
          <option value="Pending">Pending</option>
          <option value="Rejected">Rejected</option>
        </select>

        <button className="add-btn" onClick={onAdd}>
          <FiPlus />
          Add Activity
        </button>
      </div>
    </div>
  );
}

export default ActivityToolbar;
