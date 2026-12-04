import React from "react";
import "../styles/SocialLinks.css";
import { useAuth } from "../context/AuthContext";
import { FaGithub, FaLinkedin, FaGlobe } from "react-icons/fa";
import { FiMail } from "react-icons/fi";

function SocialLinks() {
  const { user } = useAuth();
  const github = user?.socialLinks?.github || "https://github.com";
  const linkedin = user?.socialLinks?.linkedin || "https://linkedin.com";
  const portfolio = user?.socialLinks?.portfolio || `/portfolio/public/${user?.studentId || "CS2022045"}`;
  const email = user?.email || "student@demo.com";

  return (
    <div className="social-card">
      <h2>Social Links</h2>

      <a href={github} target="_blank" rel="noreferrer">
        <FaGithub />
        GitHub
      </a>

      <a href={linkedin} target="_blank" rel="noreferrer">
        <FaLinkedin />
        LinkedIn
      </a>

      <a href={portfolio} target="_blank" rel="noreferrer">
        <FaGlobe />
        Portfolio
      </a>

      <a href={`mailto:${email}`}>
        <FiMail />
        Email
      </a>
    </div>
  );
}

export default SocialLinks;
