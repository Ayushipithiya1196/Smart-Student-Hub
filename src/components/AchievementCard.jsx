import React from "react";
import "../styles/AchievementCard.css";

import {
  FiAward,
  FiBriefcase,
  FiStar,
  FiTarget,
} from "react-icons/fi";

function AchievementCard() {
  return (
    <div className="achievement-card">

      <h2>🏆 Achievements</h2>

      <div className="achievement-item">

        <FiAward className="achievement-icon" />

        <div>
          <h3>25 Certificates</h3>
          <p>Professional & Academic Certifications</p>
        </div>

      </div>

      <div className="achievement-item">

        <FiTarget className="achievement-icon" />

        <div>
          <h3>18 Activities</h3>
          <p>Workshops, Seminars & Competitions</p>
        </div>

      </div>

      <div className="achievement-item">

        <FiBriefcase className="achievement-icon" />

        <div>
          <h3>4 Internships</h3>
          <p>Industrial Training Experience</p>
        </div>

      </div>

      <div className="achievement-item">

        <FiStar className="achievement-icon" />

        <div>
          <h3>Portfolio Score 92%</h3>
          <p>Excellent Student Performance</p>
        </div>

      </div>

    </div>
  );
}

export default AchievementCard;