import React from "react";
import "../styles/StudentTable.css";
import { useData } from "../context/DataContext";
import { useNavigate } from "react-router-dom";
import { FiEye } from "react-icons/fi";

function StudentTable({ searchTerm = "", departmentFilter = "All" }) {
  const { users } = useData();
  const navigate = useNavigate();

  const students = users.filter((u) => {
    if (u.role !== "student") return false;
    const q = searchTerm.toLowerCase();
    const matchesSearch =
      !q ||
      (u.fullName || u.name || "").toLowerCase().includes(q) ||
      (u.studentId || "").toLowerCase().includes(q) ||
      (u.email || "").toLowerCase().includes(q);
    const matchesDept =
      departmentFilter === "All" ||
      (u.department || "").toLowerCase().includes(departmentFilter.toLowerCase());
    return matchesSearch && matchesDept;
  });

  return (
    <div className="student-table management-table">
      <table>
        <thead>
          <tr>
            <th>Student Name</th>
            <th>Student ID</th>
            <th>Department</th>
            <th>CGPA / Year</th>
            <th>Action</th>
          </tr>
        </thead>
        <tbody>
          {students.length === 0 ? (
            <tr>
              <td colSpan="5" style={{ textAlign: "center", padding: "28px", color: "#64748B" }}>
                No students match your filter.
              </td>
            </tr>
          ) : (
            students.map((student) => (
              <tr key={student.id || student._id}>
                <td><strong>{student.fullName || student.name}</strong></td>
                <td>{student.studentId || "CS2022045"}</td>
                <td>{student.department || "Computer Science & Engineering"}</td>
                <td>{student.cgpa ?? 8.9} CGPA • {student.academicYear || student.semester || "4th Year"}</td>
                <td>
                  <button
                    className="view-btn"
                    onClick={() => navigate(`/student-details/${encodeURIComponent(student.id || student._id || student.studentId)}`)}
                  >
                    <FiEye /> View Profile
                  </button>
                </td>
              </tr>
            ))
          )}
        </tbody>
      </table>
    </div>
  );
}

export default StudentTable;
