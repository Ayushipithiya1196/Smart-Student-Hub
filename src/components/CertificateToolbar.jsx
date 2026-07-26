import React from "react";
import "../styles/CertificateToolbar.css";

import {
  FiSearch,
  FiFilter,
  FiUpload
} from "react-icons/fi";

function CertificateToolbar({ onUpload }) {

  return (

    <div className="toolbar">

      <div className="search-box">

        <FiSearch />

        <input
          placeholder="Search certificates..."
        />

      </div>

      <div className="toolbar-right">

        <button className="filter-btn">

          <FiFilter />

          Filter

        </button>

        <button
          className="add-btn"
          onClick={onUpload}
        >

          <FiUpload />

          Upload Certificate

        </button>

      </div>

    </div>

  );

}

export default CertificateToolbar;