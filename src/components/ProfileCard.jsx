import React from "react";
import "../styles/ProfileCard.css";
import { useAuth } from "../context/AuthContext";
import { useData } from "../context/DataContext";
import { FiEdit } from "react-icons/fi";
import { FaUserGraduate } from "react-icons/fa";

function ProfileCard() {
  const { user } = useAuth();
  const { activities, certificates } = useData();

  const name = user?.fullName || user?.name || "Student User";
  const studentId = user?.studentId || user?.enrollmentNumber || "CS2022045";
  const department = user?.department || "Computer Science & Engineering";

  const totalCertificates = certificates.length;
  const totalActivities = activities.length;

  return (
    <div className="profile-card">
      <div className="profile-cover"></div>

      <div className="profile-avatar">
        {user?.avatar ? (
          <img
            src={user.avatar}
            alt={name}
            style={{ width: "100%", height: "100%", borderRadius: "50%", objectFit: "cover" }}
          />
        ) : (
          <FaUserGraduate />
        )}
      </div>

      <h2>{name}</h2>

      <p className="student-id">
        Student ID: {studentId}
      </p>

      <span className="department">
        {department}
      </span>

      <div className="profile-stats">
        <div>
          <h3>{totalCertificates}</h3>
          <span>Certificates</span>
        </div>

        <div>
          <h3>{totalActivities}</h3>
          <span>Activities</span>
        </div>

        <div>
          <h3>94%</h3>
          <span>Portfolio</span>
        </div>
      </div>

      <button
        className="edit-btn"
        onClick={() => alert(`Profile management for ${name} (${studentId})`)}
      >
        <FiEdit />
        Edit Profile
      </button>
    </div>
  );
}

export default ProfileCard;