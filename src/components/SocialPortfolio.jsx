import React from "react";
import "../styles/SocialPortfolio.css";

import {
  FaGithub,
  FaLinkedin,
  FaGlobe,
} from "react-icons/fa";

import { FiMail } from "react-icons/fi";

function SocialPortfolio() {
  return (
    <div className="social-card">

      <h2>🌐 Connect With Me</h2>

      <a
        href="https://github.com/"
        target="_blank"
        rel="noreferrer"
      >
        <FaGithub />
        <span>GitHub</span>
      </a>

      <a
        href="https://linkedin.com/"
        target="_blank"
        rel="noreferrer"
      >
        <FaLinkedin />
        <span>LinkedIn</span>
      </a>

      <a
        href="https://portfolio.com"
        target="_blank"
        rel="noreferrer"
      >
        <FaGlobe />
        <span>Portfolio Website</span>
      </a>

      <a href="mailto:student@example.com">
        <FiMail />
        <span>Email</span>
      </a>

    </div>
  );
}

export default SocialPortfolio;