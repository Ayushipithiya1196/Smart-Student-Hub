import React from "react";
import "../styles/AcademicInfo.css";

import {
  FiBook,
  FiHash,
  FiAward,
  FiCalendar,
  FiHome,
  FiTrendingUp,
} from "react-icons/fi";

function AcademicInfo() {
  return (
    <div className="academic-card">

      <h2>Academic Information</h2>

      <div className="academic-grid">

        <div className="academic-item">
          <FiBook className="academic-icon" />
          <div>
            <span>Department</span>
            <p>Computer Engineering</p>
          </div>
        </div>

        <div className="academic-item">
          <FiHash className="academic-icon" />
          <div>
            <span>Enrollment No.</span>
            <p>23CE001</p>
          </div>
        </div>

        <div className="academic-item">
          <FiAward className="academic-icon" />
          <div>
            <span>Semester</span>
            <p>Semester 7</p>
          </div>
        </div>

        <div className="academic-item">
          <FiTrendingUp className="academic-icon" />
          <div>
            <span>CGPA</span>
            <p>8.95 / 10</p>
          </div>
        </div>

        <div className="academic-item">
          <FiHome className="academic-icon" />
          <div>
            <span>College</span>
            <p>ABC Institute of Technology</p>
          </div>
        </div>

        <div className="academic-item">
          <FiCalendar className="academic-icon" />
          <div>
            <span>Academic Year</span>
            <p>2026 - 2027</p>
          </div>
        </div>

      </div>

    </div>
  );
}

export default AcademicInfo;