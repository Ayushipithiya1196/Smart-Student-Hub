import React, { useState } from "react";
import DashboardLayout from "../../layouts/DashboardLayout";
import "../../styles/collegeSettings.css";
import { useData } from "../../context/DataContext";

function CollegeSettings() {
  const { systemSettings, saveSystemSettings } = useData();

  const [form, setForm] = useState({
    collegeName: systemSettings?.collegeName || "ABC Engineering College",
    university: systemSettings?.university || "Gujarat Technological University",
    email: systemSettings?.email || "info@college.edu",
    phone: systemSettings?.phone || "+91 9876543210",
    website: systemSettings?.website || "www.college.edu",
    academicYear: systemSettings?.academicYear || "2026 - 2027",
    address: systemSettings?.address || "123 College Road, Ahmedabad, Gujarat",
  });

  const handleSave = (e) => {
    e.preventDefault();
    saveSystemSettings(form);
  };

  return (
    <DashboardLayout>
      <div className="college-header">
        <h1>College Settings</h1>
        <p>Manage institutional profile, university affiliation, and academic calendar.</p>
      </div>

      <form onSubmit={handleSave}>
        <div className="college-card">
          <h2>College Information</h2>
          <div className="college-grid">
            <div>
              <label>College Name</label>
              <input
                type="text"
                value={form.collegeName}
                onChange={(e) => setForm({ ...form, collegeName: e.target.value })}
              />
            </div>

            <div>
              <label>University</label>
              <input
                type="text"
                value={form.university}
                onChange={(e) => setForm({ ...form, university: e.target.value })}
              />
            </div>

            <div>
              <label>Email</label>
              <input
                type="email"
                value={form.email}
                onChange={(e) => setForm({ ...form, email: e.target.value })}
              />
            </div>

            <div>
              <label>Phone</label>
              <input
                type="text"
                value={form.phone}
                onChange={(e) => setForm({ ...form, phone: e.target.value })}
              />
            </div>

            <div>
              <label>Website</label>
              <input
                type="text"
                value={form.website}
                onChange={(e) => setForm({ ...form, website: e.target.value })}
              />
            </div>

            <div>
              <label>Academic Year</label>
              <input
                type="text"
                value={form.academicYear}
                onChange={(e) => setForm({ ...form, academicYear: e.target.value })}
              />
            </div>
          </div>
        </div>

        <div className="college-card">
          <h2>College Address</h2>
          <textarea
            rows="3"
            value={form.address}
            onChange={(e) => setForm({ ...form, address: e.target.value })}
          />
        </div>

        <button type="submit" className="save-btn" style={{ cursor: "pointer" }}>
          Save College Settings
        </button>
      </form>
    </DashboardLayout>
  );
}

export default CollegeSettings;
