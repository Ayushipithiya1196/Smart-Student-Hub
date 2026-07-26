import React from "react";
import "../styles/AchievementTimeline.css";

const achievements = [
  {
    title: "React.js Certification",
    date: "March 2026",
    description: "Successfully completed React.js certification from Coursera.",
  },
  {
    title: "Hackathon Winner",
    date: "April 2026",
    description: "Secured 1st position in the National Level Hackathon.",
  },
  {
    title: "Internship Completed",
    date: "May 2026",
    description: "Completed Software Development Internship.",
  },
  {
    title: "AI Workshop",
    date: "June 2026",
    description: "Participated in Artificial Intelligence Workshop.",
  },
];

function AchievementTimeline() {
  return (
    <div className="timeline-card">

      <h2>Achievements</h2>

      <div className="timeline">

        {achievements.map((item, index) => (

          <div className="timeline-item" key={index}>

            <div className="timeline-dot"></div>

            <div className="timeline-content">

              <h3>{item.title}</h3>

              <span>{item.date}</span>

              <p>{item.description}</p>

            </div>

          </div>

        ))}

      </div>

    </div>
  );
}

export default AchievementTimeline;