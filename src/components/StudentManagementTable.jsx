import React from "react";
import "../styles/StudentManagementTable.css";
import { useData } from "../context/DataContext";
import { FiEdit, FiTrash2 } from "react-icons/fi";

function StudentManagementTable() {
  const { users, toggleUserStatus } = useData();

  const students = users.filter((u) => u.role === "student");

  return (
    <div className="management-table">
      <table>
        <thead>
          <tr>
            <th>Student ID</th>
            <th>Name</th>
            <th>Department</th>
            <th>Course / Year</th>
            <th>Status</th>
            <th>Action</th>
          </tr>
        </thead>
        <tbody>
          {students.map((student) => (
            <tr key={student.id || student._id}>
              <td><strong>{student.studentId || "CS2022045"}</strong></td>
              <td>{student.fullName || student.name}</td>
              <td>{student.department || "Computer Science & Engineering"}</td>
              <td>{student.academicYear || student.course || "4th Year"}</td>
              <td>
                <span
                  className={`status ${(student.status || "Active").toLowerCase()}`}
                  style={{ cursor: "pointer" }}
                  onClick={() => toggleUserStatus(student.id || student._id)}
                  title="Click to toggle status"
                >
                  {student.status || "Active"}
                </span>
              </td>
              <td>
                <div className="action-buttons">
                  <button
                    className="edit-btn"
                    title="Toggle Student Active/Inactive Status"
                    onClick={() => toggleUserStatus(student.id || student._id)}
                  >
                    <FiEdit />
                  </button>
                  <button
                    className="delete-btn"
                    title="Delete Student Record"
                    onClick={() => {
                      if (window.confirm(`Deactivate student ${student.fullName || student.name}?`)) {
                        toggleUserStatus(student.id || student._id);
                      }
                    }}
                  >
                    <FiTrash2 />
                  </button>
                </div>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default StudentManagementTable;
