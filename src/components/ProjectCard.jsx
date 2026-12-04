import React from "react";
import "../styles/ProjectCard.css";
import { useAuth } from "../context/AuthContext";
import { FiGithub, FiExternalLink } from "react-icons/fi";

function ProjectCard() {
  const { user } = useAuth();
  const projects =
    user?.projects && user.projects.length > 0
      ? user.projects
      : [
          {
            title: "Smart Student Hub",
            description: "Centralized student achievement management & faculty verification platform built with React & Node.js.",
            githubUrl: "https://github.com/",
            liveUrl: "/portfolio",
          },
          {
            title: "Academic Credit & NAAC Analytics Engine",
            description: "Automated co-curricular credit tracking and institutional accreditation reporting module.",
            githubUrl: "https://github.com/",
            liveUrl: "",
          },
        ];

  return (
    <div className="project-card">
      <h2>💻 Featured Projects</h2>

      {projects.map((proj, idx) => (
        <div className="project-item" key={idx}>
          <h3>{proj.title}</h3>
          <p>{proj.description}</p>
          <div className="project-links">
            {proj.githubUrl && (
              <a href={proj.githubUrl} target="_blank" rel="noreferrer" style={{ textDecoration: "none" }}>
                <button type="button">
                  <FiGithub />
                  GitHub
                </button>
              </a>
            )}
            {proj.liveUrl && (
              <a href={proj.liveUrl} target="_blank" rel="noreferrer" style={{ textDecoration: "none" }}>
                <button type="button">
                  <FiExternalLink />
                  Live Demo
                </button>
              </a>
            )}
          </div>
        </div>
      ))}
    </div>
  );
}

export default ProjectCard;
