import React from "react";
import "../styles/SocialPortfolio.css";
import { useAuth } from "../context/AuthContext";
import { FaGithub, FaLinkedin, FaGlobe } from "react-icons/fa";
import { FiMail } from "react-icons/fi";

function SocialPortfolio() {
  const { user } = useAuth();
  const github = user?.socialLinks?.github || "https://github.com/";
  const linkedin = user?.socialLinks?.linkedin || "https://linkedin.com/";
  const portfolio = user?.socialLinks?.portfolio || `/portfolio/public/${user?.studentId || "CS2022045"}`;
  const email = user?.email || "student@demo.com";

  return (
    <div className="social-card">
      <h2>🌐 Connect With Me</h2>

      <a href={github} target="_blank" rel="noreferrer">
        <FaGithub />
        <span>GitHub</span>
      </a>

      <a href={linkedin} target="_blank" rel="noreferrer">
        <FaLinkedin />
        <span>LinkedIn</span>
      </a>

      <a href={portfolio} target="_blank" rel="noreferrer">
        <FaGlobe />
        <span>Public Verified Portfolio</span>
      </a>

      <a href={`mailto:${email}`}>
        <FiMail />
        <span>Email</span>
      </a>
    </div>
  );
}

export default SocialPortfolio;
