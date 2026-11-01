import React from "react";
import AdminLayout from "../../layouts/AdminLayout";
import "../../styles/collegeSettings.css";

function CollegeSettings() {
  return (
    <AdminLayout>

      <div className="college-header">

        <h1>College Settings</h1>

        <p>
          Manage your college information and academic settings.
        </p>

      </div>

      {/* College Information */}

      <div className="college-card">

        <h2>College Information</h2>

        <div className="college-grid">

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
              defaultValue="Gujarat Technological University"
            />

          </div>

          <div>

            <label>Email</label>

            <input
              type="email"
              defaultValue="info@college.edu"
            />

          </div>

          <div>

            <label>Phone</label>

            <input
              type="text"
              defaultValue="+91 9876543210"
            />

          </div>

          <div>

            <label>Website</label>

            <input
              type="text"
              defaultValue="www.college.edu"
            />

          </div>

          <div>

            <label>Academic Year</label>

            <input
              type="text"
              defaultValue="2026 - 2027"
            />

          </div>

        </div>

      </div>

      {/* Address */}

      <div className="college-card">

        <h2>College Address</h2>

        <textarea
          rows="4"
          defaultValue="123 College Road, Ahmedabad, Gujarat"
        />

      </div>

      {/* Departments */}

      <div className="college-card">

        <h2>Departments</h2>

        <select>

          <option>Computer Engineering</option>

          <option>Information Technology</option>

          <option>AI & DS</option>

          <option>Mechanical Engineering</option>

          <option>Civil Engineering</option>

        </select>

      </div>

      {/* Social Links */}

      <div className="college-card">

        <h2>Social Media</h2>

        <input
          type="text"
          placeholder="Facebook URL"
        />

        <input
          type="text"
          placeholder="Instagram URL"
        />

        <input
          type="text"
          placeholder="LinkedIn URL"
        />

      </div>

      {/* Logo */}

      <div className="college-card">

        <h2>College Logo</h2>

        <input
          type="file"
        />

      </div>

      <button className="save-btn">

        Save Settings

      </button>

    </AdminLayout>
  );
}

export default CollegeSettings;