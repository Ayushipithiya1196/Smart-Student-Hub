import React from "react";
import "../styles/ProfileCard.css";
import { FiEdit } from "react-icons/fi";
import { FaUserGraduate } from "react-icons/fa";

function ProfileCard() {
  return (
    <div className="profile-card">

      <div className="profile-cover"></div>

      <div className="profile-avatar">
        <FaUserGraduate />
      </div>

      <h2>Ayushi Pithiya</h2>

      <p className="student-id">
        Enrollment No: 23CE001
      </p>

      <span className="department">
        B.E. Computer Engineering
      </span>

      <div className="profile-stats">

        <div>
          <h3>25</h3>
          <span>Certificates</span>
        </div>

        <div>
          <h3>18</h3>
          <span>Activities</span>
        </div>

        <div>
          <h3>92%</h3>
          <span>Portfolio</span>
        </div>

      </div>

      <button className="edit-btn">
        <FiEdit />
        Edit Profile
      </button>

    </div>
  );
}

export default ProfileCard;