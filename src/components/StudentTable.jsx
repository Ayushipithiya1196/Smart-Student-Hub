import React from "react";
import "../styles/StudentTable.css";
import { useData } from "../context/DataContext";
import { useNavigate } from "react-router-dom";
import { FiEye } from "react-icons/fi";

function StudentTable() {
  const { users } = useData();
  const navigate = useNavigate();

  const students = users.filter((u) => u.role === "student");

  return (
    <div className="student-table management-table">
      <table>
        <thead>
          <tr>
            <th>Student Name</th>
            <th>Student ID</th>
            <th>Department</th>
            <th>Year / Semester</th>
            <th>Action</th>
          </tr>
        </thead>
        <tbody>
          {students.map((student) => (
            <tr key={student.id || student._id}>
              <td><strong>{student.fullName || student.name}</strong></td>
              <td>{student.studentId || "CS2022045"}</td>
              <td>{student.department || "Computer Science & Engineering"}</td>
              <td>{student.academicYear || student.semester || "4th Year"}</td>
              <td>
                <button
                  className="view-btn"
                  onClick={() => navigate("/student-details")}
                >
                  <FiEye /> View Profile
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default StudentTable;