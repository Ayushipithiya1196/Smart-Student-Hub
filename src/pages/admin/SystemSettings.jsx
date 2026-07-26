import React from "react";
import DashboardLayout from "../../layouts/DashboardLayout";
import "../../styles/systemSettings.css";

function SystemSettings() {
  return (
    <DashboardLayout>

      <div className="page-header">

        <h1>System Settings</h1>

        <p>
          Configure Smart Student Hub settings.
        </p>

      </div>

      <div className="settings-card">

        <h2>College Information</h2>

        <div className="settings-grid">

          <div>

            <label>College Name</label>

            <input
              type="text"
              defaultValue="ABC Engineering College"
            />

          </div>

          <div>

            <label>University</label>

            <input
              type="text"
              defaultValue="GTU"
            />

          </div>

        </div>

      </div>

      <div className="settings-card">

        <h2>Academic Year</h2>

        <input
          type="text"
          defaultValue="2026 - 2027"
        />

      </div>

      <div className="settings-card">

        <h2>Notifications</h2>

        <label>
          <input type="checkbox" defaultChecked />
          Email Notification
        </label>

        <label>
          <input type="checkbox" defaultChecked />
          SMS Notification
        </label>

        <label>
          <input type="checkbox" />
          Push Notification
        </label>

      </div>

      <div className="settings-card">

        <h2>Theme</h2>

        <label>
          <input
            type="radio"
            name="theme"
            defaultChecked
          />
          Light
        </label>

        <label>
          <input
            type="radio"
            name="theme"
          />
          Dark
        </label>

        <label>
          <input
            type="radio"
            name="theme"
          />
          System
        </label>

      </div>

      <button className="save-btn">

        Save Settings

      </button>

    </DashboardLayout>
  );
}

export default SystemSettings;