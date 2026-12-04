import React from "react";
import "../styles/DepartmentTable.css";
import { useData } from "../context/DataContext";
import { FiEdit, FiTrash2 } from "react-icons/fi";

function DepartmentTable({ searchTerm = "" }) {
  const { departments, updateDepartment, deleteDepartment } = useData();

  const q = searchTerm.toLowerCase();
  const filtered = (departments || []).filter(
    (d) =>
      !q ||
      (d.name || "").toLowerCase().includes(q) ||
      (d.hod || "").toLowerCase().includes(q)
  );

  const handleEditHOD = (dept) => {
    const newHOD = window.prompt(`Enter new Head of Department (HOD) for ${dept.name}:`, dept.hod);
    if (newHOD && newHOD.trim()) {
      updateDepartment(dept.id || dept._id, { hod: newHOD.trim() });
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
            <th>Accreditation</th>
            <th>Action</th>
          </tr>
        </thead>
        <tbody>
          {filtered.map((department) => (
            <tr key={department.id || department._id}>
              <td><strong>{department.name}</strong></td>
              <td>{department.hod}</td>
              <td>{department.studentsCount ?? department.students ?? 60}</td>
              <td>{department.facultyCount ?? department.faculty ?? 10}</td>
              <td>
                <span className="status active">{department.accreditationStatus || "NAAC Accredited"}</span>
              </td>
              <td>
                <div className="action-buttons">
                  <button
                    className="edit-btn"
                    title="Change Head of Department"
                    onClick={() => handleEditHOD(department)}
                  >
                    <FiEdit />
                  </button>
                  <button
                    className="delete-btn"
                    title="Delete Department"
                    onClick={() => {
                      if (window.confirm(`Delete department "${department.name}"?`)) {
                        deleteDepartment(department.id || department._id);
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

export default DepartmentTable;
