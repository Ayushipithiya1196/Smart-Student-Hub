import React from "react";
import "../styles/DepartmentTable.css";

import {
  FiEdit,
  FiTrash2,
} from "react-icons/fi";

const departments = [

  {
    id: 1,
    name: "Computer Engineering",
    hod: "Dr. Mehta",
    students: 120,
    faculty: 18,
  },

  {
    id: 2,
    name: "Information Technology",
    hod: "Dr. Shah",
    students: 105,
    faculty: 15,
  },

  {
    id: 3,
    name: "AI & DS",
    hod: "Dr. Patel",
    students: 90,
    faculty: 12,
  },

  {
    id: 4,
    name: "Mechanical",
    hod: "Dr. Joshi",
    students: 140,
    faculty: 20,
  },

];

function DepartmentTable() {

  return (

    <div className="management-table">

      <table>

        <thead>

          <tr>

            <th>Department</th>
            <th>HOD</th>
            <th>Students</th>
            <th>Faculty</th>
            <th>Action</th>

          </tr>

        </thead>

        <tbody>

          {departments.map((department) => (

            <tr key={department.id}>

              <td>{department.name}</td>

              <td>{department.hod}</td>

              <td>{department.students}</td>

              <td>{department.faculty}</td>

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

export default DepartmentTable;
