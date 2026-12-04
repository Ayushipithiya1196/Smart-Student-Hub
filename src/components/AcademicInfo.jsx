import React from "react";
import "../styles/AcademicInfo.css";
import { useAuth } from "../context/AuthContext";
import { useData } from "../context/DataContext";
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
  const { activities } = useData();

  const department = user?.department || "Computer Science & Engineering";
  const enrollmentNo = user?.studentId || user?.enrollmentNumber || "CS2022045";
  const semester = user?.semester || "Semester 7";
  const course = user?.course || "B.Tech Computer Science";
  const cgpa = user?.cgpa ?? 8.95;
  const attendance = user?.attendancePercentage ?? 92;
  const earnedCredits = activities
    .filter((a) => a.status === "Approved")
    .reduce((sum, a) => sum + (Number(a.credits) || 2), 0);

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
            <span>Semester & Attendance</span>
            <p>{semester} ({attendance}%)</p>
          </div>
        </div>

        <div className="academic-item">
          <FiTrendingUp className="academic-icon" />
          <div>
            <span>CGPA & Activity Credits</span>
            <p>{cgpa} / 10 • {earnedCredits} Cr</p>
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
            <p>{user?.academicYear || "2026 - 2027"}</p>
          </div>
        </div>
      </div>
    </div>
  );
}

export default AcademicInfo;
