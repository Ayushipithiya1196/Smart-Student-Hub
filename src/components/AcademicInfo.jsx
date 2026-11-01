import React from "react";
import "../styles/AcademicInfo.css";
import { useAuth } from "../context/AuthContext";

import {
  FiBook,
  FiHash,
  FiAward,
  FiCalendar,
  FiHome,
  FiTrendingUp,
} from "react-icons/fi";

function AcademicInfo() {
  const { user } = useAuth();

  const department = user?.department || "Computer Science & Engineering";
  const enrollmentNo = user?.studentId || user?.enrollmentNumber || "CS2022045";
  const semester = user?.semester || "Semester 7";
  const course = user?.course || "B.Tech Computer Science";

  return (
    <div className="academic-card">
      <h2>Academic Information</h2>

      <div className="academic-grid">
        <div className="academic-item">
          <FiBook className="academic-icon" />
          <div>
            <span>Department</span>
            <p>{department}</p>
          </div>
        </div>

        <div className="academic-item">
          <FiHash className="academic-icon" />
          <div>
            <span>Enrollment No.</span>
            <p>{enrollmentNo}</p>
          </div>
        </div>

        <div className="academic-item">
          <FiAward className="academic-icon" />
          <div>
            <span>Semester</span>
            <p>{semester}</p>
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
            <span>Program / Course</span>
            <p>{course}</p>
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