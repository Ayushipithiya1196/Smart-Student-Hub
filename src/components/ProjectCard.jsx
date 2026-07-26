import React from "react";
import "../styles/ProjectCard.css";

import {
  FiGithub,
  FiExternalLink
} from "react-icons/fi";

function ProjectCard() {
  return (
    <div className="project-card">

      <h2>💻 My Projects</h2>

      <div className="project-item">

        <h3>Smart Student Hub</h3>

        <p>
          Centralized student achievement management
          platform developed using React.js.
        </p>

        <div className="project-links">

          <button>
            <FiGithub />
            GitHub
          </button>

          <button>
            <FiExternalLink />
            Live Demo
          </button>

        </div>

      </div>

      <div className="project-item">

        <h3>Leave Management System</h3>

        <p>
          HR leave management application using
          Microsoft Copilot Studio and Power Automate.
        </p>

        <div className="project-links">

          <button>
            <FiGithub />
            GitHub
          </button>

          <button>
            <FiExternalLink />
            Demo
          </button>

        </div>

      </div>

    </div>
  );
}

export default ProjectCard;