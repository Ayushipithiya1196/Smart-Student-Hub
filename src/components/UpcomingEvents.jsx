import React from "react";
import "../styles/UpcomingEvents.css";
import { useData } from "../context/DataContext";
import { useNavigate } from "react-router-dom";

const DOT_COLORS = ["#3B82F6", "#8B5CF6", "#10B981", "#F59E0B"];

const UpcomingEvents = () => {
  const { opportunities } = useData();
  const navigate = useNavigate();

  const displayEvents = (opportunities || []).slice(0, 4);

  return (
    <div className="events-card">
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "12px" }}>
        <h2 style={{ margin: 0 }}>Upcoming Opportunities</h2>
        <button
          onClick={() => navigate("/opportunities")}
          style={{
            background: "transparent",
            border: "none",
            color: "#2563EB",
            fontSize: "12px",
            fontWeight: 600,
            cursor: "pointer",
          }}
        >
          View All →
        </button>
      </div>

      {displayEvents.length === 0 ? (
        <p style={{ fontSize: "13px", color: "#64748B" }}>No upcoming opportunities posted yet.</p>
      ) : (
        displayEvents.map((event, index) => (
          <div
            className="event-item"
            key={event.id || event._id || index}
            onClick={() => navigate("/opportunities")}
            style={{ cursor: "pointer" }}
          >
            <div
              className="event-dot"
              style={{ background: DOT_COLORS[index % DOT_COLORS.length] }}
            ></div>

            <div className="event-info">
              <h4>{event.title}</h4>
              <p>{event.organization} • Deadline: {event.deadline}</p>
            </div>
          </div>
        ))
      )}
    </div>
  );
};

export default UpcomingEvents;
