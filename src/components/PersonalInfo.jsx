import React from "react";
import "../styles/PersonalInfo.css";

import {
  FiMail,
  FiPhone,
  FiMapPin,
  FiCalendar,
  FiHeart,
  FiUsers,
} from "react-icons/fi";

function PersonalInfo() {
  return (
    <div className="info-card">

      <h2>Personal Information</h2>

      <div className="info-grid">

        <div className="info-item">
          <FiMail className="info-icon" />
          <div>
            <span>Email</span>
            <p>ayushi@example.com</p>
          </div>
        </div>

        <div className="info-item">
          <FiPhone className="info-icon" />
          <div>
            <span>Phone</span>
            <p>+91 9876543210</p>
          </div>
        </div>

        <div className="info-item">
          <FiCalendar className="info-icon" />
          <div>
            <span>Date of Birth</span>
            <p>12 Jan 2004</p>
          </div>
        </div>

        <div className="info-item">
          <FiUsers className="info-icon" />
          <div>
            <span>Gender</span>
            <p>Female</p>
          </div>
        </div>

        <div className="info-item">
          <FiHeart className="info-icon" />
          <div>
            <span>Blood Group</span>
            <p>O+</p>
          </div>
        </div>

        <div className="info-item">
          <FiMapPin className="info-icon" />
          <div>
            <span>Address</span>
            <p>Rajkot, Gujarat</p>
          </div>
        </div>

      </div>

    </div>
  );
}

export default PersonalInfo;
