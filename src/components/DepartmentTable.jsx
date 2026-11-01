import React, { useState } from "react";
import "../styles/DepartmentTable.css";
import { FiEdit, FiTrash2 } from "react-icons/fi";

const INITIAL_DEPARTMENTS = [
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
  const [departments, setDepartments] = useState(() => {
    const saved = localStorage.getItem("ssh_departments");
    if (saved) {
      try { return JSON.parse(saved); } catch {}
    }
    return INITIAL_DEPARTMENTS;
  });

  const handleDelete = (id, name) => {
    if (window.confirm(`Delete department "${name}"?`)) {
      const updated = departments.filter((d) => d.id !== id);
      setDepartments(updated);
      localStorage.setItem("ssh_departments", JSON.stringify(updated));
    }
  };

  const handleEditHOD = (id, currentHOD, name) => {
    const newHOD = prompt(`Enter new Head of Department (HOD) for ${name}:`, currentHOD);
    if (newHOD && newHOD.trim()) {
      const updated = departments.map((d) => d.id === id ? { ...d, hod: newHOD.trim() } : d);
      setDepartments(updated);
      localStorage.setItem("ssh_departments", JSON.stringify(updated));
    }
  };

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
              <td><strong>{department.name}</strong></td>
              <td>{department.hod}</td>
              <td>{department.students}</td>
              <td>{department.faculty}</td>
              <td>
                <div className="action-buttons">
                  <button
                    className="edit-btn"
                    title="Change Head of Department"
                    onClick={() => handleEditHOD(department.id, department.hod, department.name)}
                  >
                    <FiEdit />
                  </button>
                  <button
                    className="delete-btn"
                    title="Delete Department"
                    onClick={() => handleDelete(department.id, department.name)}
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

export default DepartmentTable;
