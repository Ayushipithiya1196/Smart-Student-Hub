import React from "react";
import "../styles/SkillsCard.css";

const skills = [
  { name: "React.js", value: 90 },
  { name: "Java", value: 85 },
  { name: "SQL", value: 80 },
  { name: "UI/UX Design", value: 75 },
  { name: "Power Platform", value: 88 },
];

function SkillsCard() {
  return (
    <div className="skills-card">

      <h2>Skills</h2>

      {skills.map((skill, index) => (
        <div className="skill-item" key={index}>

          <div className="skill-header">
            <span>{skill.name}</span>
            <span>{skill.value}%</span>
          </div>

          <div className="progress-bar">

            <div
              className="progress-fill"
              style={{ width: `${skill.value}%` }}
            ></div>

          </div>

        </div>
      ))}

    </div>
  );
}

export default SkillsCard;