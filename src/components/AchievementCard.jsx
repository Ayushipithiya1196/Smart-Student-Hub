import React from "react";
import "../styles/AchievementCard.css";
import { useData } from "../context/DataContext";
import { FiAward, FiBriefcase, FiStar, FiTarget } from "react-icons/fi";

function AchievementCard() {
  const { activities, certificates } = useData();
  const approved = activities.filter((a) => a.status === "Approved");
  const internships = activities.filter((a) => a.category === "Internship");
  const credits = approved.reduce((sum, a) => sum + (Number(a.credits) || 2), 0);
  const score = Math.min(100, 65 + approved.length * 6 + certificates.length * 3);

  return (
    <div className="achievement-card">
      <h2>🏆 Verified Achievements</h2>

      <div className="achievement-item">
        <FiAward className="achievement-icon" />
        <div>
          <h3>{certificates.length} Certificates</h3>
          <p>Verified & Uploaded Academic Credentials</p>
        </div>
      </div>

      <div className="achievement-item">
        <FiTarget className="achievement-icon" />
        <div>
          <h3>{approved.length} Approved Activities</h3>
          <p>Workshops, Conferences, MOOCs & Contests ({credits} Credits)</p>
        </div>
      </div>

      <div className="achievement-item">
        <FiBriefcase className="achievement-icon" />
        <div>
          <h3>{internships.length} Internships</h3>
          <p>Industrial & Open-Source Training</p>
        </div>
      </div>

      <div className="achievement-item">
        <FiStar className="achievement-icon" />
        <div>
          <h3>Portfolio Score {score}%</h3>
          <p>Institutional Verification Index</p>
        </div>
      </div>
    </div>
  );
}

export default AchievementCard;
