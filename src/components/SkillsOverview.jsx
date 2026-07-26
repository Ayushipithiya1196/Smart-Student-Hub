import React from "react";
import "../styles/SkillsOverview.css";

function SkillsOverview() {

  const skills = [
    { name: "React.js", value: 90 },
    { name: "Java", value: 85 },
    { name: "SQL", value: 80 },
    { name: "Power Apps", value: 88 },
    { name: "Power Automate", value: 84 },
    { name: "Python", value: 75 },
  ];

  return (
    <div className="skills-card">

      <h2>🛠 Technical Skills</h2>

      {skills.map((skill, index) => (

        <div className="skill" key={index}>

          <div className="skill-title">

            <span>{skill.name}</span>

            <span>{skill.value}%</span>

          </div>

          <div className="progress">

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

export default SkillsOverview;