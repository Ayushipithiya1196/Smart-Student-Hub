import React from "react";
import "../styles/CertificateToolbar.css";
import { FiSearch, FiUpload } from "react-icons/fi";

function CertificateToolbar({ onUpload, searchTerm = "", onSearchChange, statusFilter = "All", onStatusChange }) {
  return (
    <div className="toolbar" style={{ flexWrap: "wrap", gap: "12px" }}>
      <div className="search-box">
        <FiSearch />
        <input
          placeholder="Search certificates or issuers..."
          value={searchTerm}
          onChange={(e) => onSearchChange && onSearchChange(e.target.value)}
        />
      </div>

      <div className="toolbar-right" style={{ gap: "10px" }}>
        <select
          value={statusFilter}
          onChange={(e) => onStatusChange && onStatusChange(e.target.value)}
          className="filter-btn"
          style={{ padding: "8px 12px", borderRadius: "10px", border: "1px solid #E2E8F0", background: "#fff", cursor: "pointer" }}
        >
          <option value="All">All Statuses</option>
          <option value="Verified">Verified</option>
          <option value="Pending">Pending</option>
          <option value="Self Uploaded">Self Uploaded</option>
        </select>

        <button className="add-btn" onClick={onUpload}>
          <FiUpload />
          Upload Certificate
        </button>
      </div>
    </div>
  );
}

export default CertificateToolbar;
