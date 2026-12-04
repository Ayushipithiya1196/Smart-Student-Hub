import React, { useState } from "react";
import "../styles/DepartmentToolbar.css";
import { useData } from "../context/DataContext";
import { FiSearch, FiPlus } from "react-icons/fi";

function DepartmentToolbar({ searchTerm = "", onSearchChange }) {
  const { addDepartment } = useData();
  const [open, setOpen] = useState(false);
  const [form, setForm] = useState({ name: "", code: "", hod: "", studentsCount: 60, facultyCount: 8 });

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!form.name.trim() || !form.hod.trim()) return;
    await addDepartment({
      name: form.name.trim(),
      code: form.code.trim() || form.name.substring(0, 4).toUpperCase(),
      hod: form.hod.trim(),
      studentsCount: Number(form.studentsCount) || 60,
      facultyCount: Number(form.facultyCount) || 8,
      accreditationStatus: "NAAC Accredited",
    });
    setForm({ name: "", code: "", hod: "", studentsCount: 60, facultyCount: 8 });
    setOpen(false);
  };

  return (
    <>
      <div className="toolbar">
        <div className="search-box">
          <FiSearch />
          <input
            type="text"
            placeholder="Search department or HOD..."
            value={searchTerm}
            onChange={(e) => onSearchChange && onSearchChange(e.target.value)}
          />
        </div>

        <button className="add-btn" onClick={() => setOpen(true)}>
          <FiPlus />
          Add Department
        </button>
      </div>

      {open && (
        <div className="modal-overlay" onClick={() => setOpen(false)}>
          <div className="modal-box" onClick={(e) => e.stopPropagation()} style={{ maxWidth: "440px" }}>
            <div className="modal-header">
              <h2>Add Academic Department</h2>
              <button type="button" onClick={() => setOpen(false)}>✖</button>
            </div>
            <form onSubmit={handleSubmit}>
              <div className="form-group">
                <label>Department Name</label>
                <input required value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} placeholder="e.g. Electronics & Communication" />
              </div>
              <div className="form-group">
                <label>Department Code</label>
                <input value={form.code} onChange={(e) => setForm({ ...form, code: e.target.value })} placeholder="e.g. ECE" />
              </div>
              <div className="form-group">
                <label>Head of Department (HOD)</label>
                <input required value={form.hod} onChange={(e) => setForm({ ...form, hod: e.target.value })} placeholder="e.g. Dr. K. Sharma" />
              </div>
              <button type="submit" className="submit-btn">Save Department</button>
            </form>
          </div>
        </div>
      )}
    </>
  );
}

export default DepartmentToolbar;
