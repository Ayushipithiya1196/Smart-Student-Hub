import React from "react";
import "../styles/SocialLinks.css";

import {
  FaGithub,
  FaLinkedin,
  FaGlobe,
} from "react-icons/fa";

import { FiMail } from "react-icons/fi";

function SocialLinks() {
  return (
    <div className="social-card">

      <h2>Social Links</h2>

      <a href="#">
        <FaGithub />
        GitHub
      </a>

      <a href="#">
        <FaLinkedin />
        LinkedIn
      </a>

      <a href="#">
        <FaGlobe />
        Portfolio
      </a>

      <a href="#">
        <FiMail />
        Email
      </a>

    </div>
  );
}

export default SocialLinks;