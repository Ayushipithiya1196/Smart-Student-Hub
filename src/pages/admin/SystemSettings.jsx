import React, { useState } from "react";
import DashboardLayout from "../../layouts/DashboardLayout";
import "../../styles/systemSettings.css";
import { useData } from "../../context/DataContext";

function SystemSettings() {
  const { showToast } = useData();

  const [collegeName, setCollegeName] = useState("ABC Engineering College");
  const [university, setUniversity] = useState("GTU");
  const [academicYear, setAcademicYear] = useState("2026 - 2027");

  const handleSave = () => {
    localStorage.setItem("ssh_system_settings", JSON.stringify({
      collegeName,
      university,
      academicYear
    }));
    showToast("System configurations saved successfully!", "success");
    alert("System Settings saved successfully!");
  };

  return (
    <DashboardLayout>
      <div className="page-header">
        <h1>System Settings</h1>
        <p>Configure Smart Student Hub institutional parameters and portal preferences.</p>
      </div>

      <div className="settings-card">
        <h2>College Information</h2>
        <div className="settings-grid">
          <div>
            <label>College Name</label>
            <input
              type="text"
              value={collegeName}
              onChange={(e) => setCollegeName(e.target.value)}
            />
          </div>

          <div>
            <label>University Affiliation</label>
            <input
              type="text"
              value={university}
              onChange={(e) => setUniversity(e.target.value)}
            />
          </div>
        </div>
      </div>

      <div className="settings-card">
        <h2>Academic Year</h2>
        <input
          type="text"
          value={academicYear}
          onChange={(e) => setAcademicYear(e.target.value)}
        />
      </div>

      <div className="settings-card">
        <h2>Notification Channels</h2>
        <label>
          <input type="checkbox" defaultChecked /> Email Notification
        </label>
        <label>
          <input type="checkbox" defaultChecked /> SMS Notification
        </label>
        <label>
          <input type="checkbox" defaultChecked /> Push Notification
        </label>
      </div>

      <div className="settings-card">
        <h2>Theme Preference</h2>
        <label>
          <input type="radio" name="theme" defaultChecked /> Light
        </label>
        <label>
          <input type="radio" name="theme" /> Dark
        </label>
        <label>
          <input type="radio" name="theme" /> System
        </label>
      </div>

      <button className="save-btn" onClick={handleSave} style={{ cursor: "pointer" }}>
        Save Settings
      </button>
    </DashboardLayout>
  );
}

export default SystemSettings;