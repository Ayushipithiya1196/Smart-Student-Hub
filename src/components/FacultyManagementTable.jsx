import React from "react";
import "../styles/FacultyManagementTable.css";

import {
  FiEdit,
  FiTrash2,
} from "react-icons/fi";

const faculty = [

  {
    id: 1,
    name: "Dr. Mehta",
    department: "Computer Engineering",
    designation: "Professor",
    status: "Active",
  },

  {
    id: 2,
    name: "Dr. Shah",
    department: "Information Technology",
    designation: "Assistant Professor",
    status: "Active",
  },

  {
    id: 3,
    name: "Dr. Patel",
    department: "AI & DS",
    designation: "HOD",
    status: "Active",
  },

  {
    id: 4,
    name: "Dr. Joshi",
    department: "Mechanical",
    designation: "Lecturer",
    status: "Inactive",
  },

];

function FacultyManagementTable() {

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

          {faculty.map((member) => (

            <tr key={member.id}>

              <td>{member.name}</td>

              <td>{member.department}</td>

              <td>{member.designation}</td>

              <td>

                <span className={`status ${member.status.toLowerCase()}`}>
                  {member.status}
                </span>

              </td>

              <td>

                <button className="edit-btn">

                  <FiEdit />

                </button>

                <button className="delete-btn">

                  <FiTrash2 />

                </button>

              </td>

            </tr>

          ))}

        </tbody>

      </table>

    </div>

  );

}

export default FacultyManagementTable;