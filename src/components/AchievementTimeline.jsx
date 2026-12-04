import React from "react";
import "../styles/AchievementTimeline.css";
import { useData } from "../context/DataContext";

function AchievementTimeline() {
  const { activities } = useData();

  const approved = activities.filter((a) => a.status === "Approved").slice(0, 5);
  const displayItems = approved.length > 0 ? approved : activities.slice(0, 4);

  return (
    <div className="timeline-card">
      <h2>Verified Achievement Timeline</h2>

      <div className="timeline">
        {displayItems.length === 0 ? (
          <p style={{ fontSize: "13px", color: "#64748B" }}>No achievements recorded yet.</p>
        ) : (
          displayItems.map((item, index) => (
            <div className="timeline-item" key={item.id || item._id || index}>
              <div className="timeline-dot"></div>
              <div className="timeline-content">
                <h3>{item.title}</h3>
                <span>
                  {item.startDate || item.submittedDate || "2026"} • {item.category} ({item.status})
                </span>
                <p>{item.description}</p>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
}

export default AchievementTimeline;
