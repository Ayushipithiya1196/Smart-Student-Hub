import React from "react";
import "../styles/PersonalInfo.css";
import { useAuth } from "../context/AuthContext";

import {
  FiMail,
  FiPhone,
  FiMapPin,
  FiCalendar,
  FiHeart,
  FiUsers,
} from "react-icons/fi";

function PersonalInfo() {
  const { user } = useAuth();

  const email = user?.email || "student@demo.com";
  const phone = user?.phone || "+91 98765 43210";
  const address = user?.address || "Gujarat, India";

  return (
    <div className="info-card">
      <h2>Personal Information</h2>

      <div className="info-grid">
        <div className="info-item">
          <FiMail className="info-icon" />
          <div>
            <span>Email</span>
            <p>{email}</p>
          </div>
        </div>

        <div className="info-item">
          <FiPhone className="info-icon" />
          <div>
            <span>Phone</span>
            <p>{phone}</p>
          </div>
        </div>

        <div className="info-item">
          <FiCalendar className="info-icon" />
          <div>
            <span>Date of Birth</span>
            <p>15 Aug 2003</p>
          </div>
        </div>

        <div className="info-item">
          <FiUsers className="info-icon" />
          <div>
            <span>Academic Status</span>
            <p>Active Scholar</p>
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
            <p>{address}</p>
          </div>
        </div>
      </div>
    </div>
  );
}

export default PersonalInfo;
