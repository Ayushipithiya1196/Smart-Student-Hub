import React from "react";
import "../styles/FacultyManagementTable.css";
import { useData } from "../context/DataContext";
import { FiEdit, FiTrash2 } from "react-icons/fi";

function FacultyManagementTable() {
  const { users, toggleUserStatus } = useData();

  const facultyList = users.filter((u) => u.role === "faculty");

  // Fallback list if only one faculty is in initial data
  const displayFaculty = facultyList.length >= 3 ? facultyList : [
    ...facultyList,
    {
      id: "fac-2",
      name: "Dr. Sunita Mehta",
      department: "Information Technology",
      course: "Head of IT Department",
      status: "Active"
    },
    {
      id: "fac-3",
      name: "Prof. Rajesh Patel",
      department: "AI & Data Science",
      course: "Associate Professor",
      status: "Active"
    },
    {
      id: "fac-4",
      name: "Dr. Anirudh Joshi",
      department: "Mechanical Engineering",
      course: "Department Coordinator",
      status: "Inactive"
    }
  ];

  return (
    <div className="management-table">
      <table>
        <thead>
          <tr>
            <th>Name</th>
            <th>Department</th>
            <th>Designation</th>
            <th>Status</th>
            <th>Action</th>
          </tr>
        </thead>
        <tbody>
          {displayFaculty.map((member) => (
            <tr key={member.id || member._id}>
              <td><strong>{member.fullName || member.name}</strong></td>
              <td>{member.department || "Computer Science & Engineering"}</td>
              <td>{member.course || member.designation || "Academic Verifier"}</td>
              <td>
                <span
                  className={`status ${(member.status || "Active").toLowerCase()}`}
                  style={{ cursor: "pointer" }}
                  onClick={() => toggleUserStatus(member.id || member._id)}
                  title="Click to toggle status"
                >
                  {member.status || "Active"}
                </span>
              </td>
              <td>
                <div className="action-buttons">
                  <button
                    className="edit-btn"
                    title="Toggle Faculty Active/Inactive Status"
                    onClick={() => toggleUserStatus(member.id || member._id)}
                  >
                    <FiEdit />
                  </button>
                  <button
                    className="delete-btn"
                    title="Toggle Faculty Status"
                    onClick={() => {
                      if (window.confirm(`Toggle status for ${member.fullName || member.name}?`)) {
                        toggleUserStatus(member.id || member._id);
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

export default FacultyManagementTable;