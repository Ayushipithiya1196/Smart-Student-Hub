import React from "react";
import "../styles/PortfolioHeader.css";

import profile from "../assets/profile.png";

import {
  FiDownload,
  FiExternalLink
    } from "react-icons/fi";

function PortfolioHeader() {
  return (
    <div className="portfolio-header">

      <div className="portfolio-left">

        <img
          src={profile}
          alt="Profile"
        />

        <div>

          <h1>Ayushi Pithiya</h1>

          <p>Computer Engineering Student</p>

          <span>Portfolio Score ⭐ 92%</span>

        </div>

      </div>

      <div className="portfolio-buttons">

        <button className="resume-btn">

          <FiDownload />

          Resume

        </button>

        <button className="portfolio-btn">

          <FiExternalLink />

          View Portfolio

        </button>

      </div>

    </div>
  );
}

export default PortfolioHeader;













