import React, { useState } from "react";
import DashboardLayout from "../../layouts/DashboardLayout";
import "../../styles/systemSettings.css";
import { useData } from "../../context/DataContext";

function SystemSettings() {
  const { systemSettings, saveSystemSettings, resetDemoData } = useData();

  const [collegeName, setCollegeName] = useState(systemSettings?.collegeName || "ABC Engineering College");
  const [university, setUniversity] = useState(systemSettings?.university || "Gujarat Technological University");
  const [academicYear, setAcademicYear] = useState(systemSettings?.academicYear || "2026 - 2027");
  const [emailNotif, setEmailNotif] = useState(systemSettings?.notificationChannels?.email ?? true);
  const [smsNotif, setSmsNotif] = useState(systemSettings?.notificationChannels?.sms ?? false);
  const [pushNotif, setPushNotif] = useState(systemSettings?.notificationChannels?.push ?? true);

  const handleSave = () => {
    saveSystemSettings({
      collegeName,
      university,
      academicYear,
      notificationChannels: { email: emailNotif, sms: smsNotif, push: pushNotif },
    });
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
            <input type="text" value={collegeName} onChange={(e) => setCollegeName(e.target.value)} />
          </div>

          <div>
            <label>University Affiliation</label>
            <input type="text" value={university} onChange={(e) => setUniversity(e.target.value)} />
          </div>
        </div>
      </div>

      <div className="settings-card">
        <h2>Academic Year</h2>
        <input type="text" value={academicYear} onChange={(e) => setAcademicYear(e.target.value)} />
      </div>

      <div className="settings-card">
        <h2>Notification Channels</h2>
        <label>
          <input type="checkbox" checked={emailNotif} onChange={(e) => setEmailNotif(e.target.checked)} /> Email Notification
        </label>
        <label>
          <input type="checkbox" checked={smsNotif} onChange={(e) => setSmsNotif(e.target.checked)} /> SMS Notification
        </label>
        <label>
          <input type="checkbox" checked={pushNotif} onChange={(e) => setPushNotif(e.target.checked)} /> Push Notification
        </label>
      </div>

      <div style={{ display: "flex", gap: "12px", flexWrap: "wrap" }}>
        <button className="save-btn" onClick={handleSave} style={{ cursor: "pointer" }}>
          Save Settings
        </button>
        <button
          type="button"
          onClick={resetDemoData}
          style={{
            padding: "12px 20px",
            borderRadius: "10px",
            border: "1px solid #FCA5A5",
            background: "#FEF2F2",
            color: "#B91C1C",
            fontWeight: 600,
            cursor: "pointer",
          }}
        >
          Reset Demo Data
        </button>
      </div>
    </DashboardLayout>
  );
}

export default SystemSettings;
