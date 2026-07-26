import React from "react";
import "../styles/UpcomingEvents.css";

const events = [
  {
    title: "AI Workshop",
    date: "28 July",
    color: "#3B82F6",
  },
  {
    title: "Hackathon",
    date: "30 July",
    color: "#8B5CF6",
  },
  {
    title: "Resume Building",
    date: "2 Aug",
    color: "#10B981",
  },
];

const UpcomingEvents = () => {
  return (
    <div className="events-card">

      <h2>Upcoming Events</h2>

      {events.map((event, index) => (

        <div
          className="event-item"
          key={index}
        >

          <div
            className="event-dot"
            style={{ background: event.color }}
          ></div>

          <div className="event-info">

            <h4>{event.title}</h4>

            <p>{event.date}</p>

          </div>

        </div>

      ))}

    </div>
  );
};

export default UpcomingEvents;