import React from "react";
import "../styles/SkillsOverview.css";
import { useAuth } from "../context/AuthContext";
import { useData } from "../context/DataContext";

function SkillsOverview() {
  const { user } = useAuth();
  const { activities } = useData();

  const skillSet = new Set(user?.skills || ["React.js", "Node.js", "Python", "AWS"]);
  activities
    .filter((a) => a.status === "Approved")
    .forEach((a) => {
      const list = Array.isArray(a.skills)
        ? a.skills
        : typeof a.skills === "string"
        ? a.skills.split(",").map((s) => s.trim())
        : [];
      list.filter(Boolean).forEach((s) => skillSet.add(s));
    });

  const skills = Array.from(skillSet)
    .slice(0, 8)
    .map((name, idx) => ({
      name,
      value: Math.max(70, 94 - idx * 3),
    }));

  return (
    <div className="skills-card">
      <h2>🛠 Verified Technical & Soft Skills</h2>

      {skills.map((skill, index) => (
        <div className="skill" key={index}>
          <div className="skill-title">
            <span>{skill.name}</span>
            <span>{skill.value}%</span>
          </div>

          <div className="progress">
            <div className="progress-fill" style={{ width: `${skill.value}%` }}></div>
          </div>
        </div>
      ))}
    </div>
  );
}

export default SkillsOverview;
