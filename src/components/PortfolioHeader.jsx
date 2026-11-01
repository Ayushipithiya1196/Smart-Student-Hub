import React, { useState } from "react";
import "../styles/PortfolioHeader.css";
import { useAuth } from "../context/AuthContext";
import { useData } from "../context/DataContext";
import { generateStudentPortfolioPDF } from "../utils/pdfGenerator";
import profile from "../assets/profile.png";

import {
  FiDownload,
  FiShare2,
  FiCheck,
} from "react-icons/fi";

function PortfolioHeader() {
  const { user } = useAuth();
  const { activities, certificates } = useData();

  const [copied, setCopied] = useState(false);
  const [downloading, setDownloading] = useState(false);

  const studentName = user?.fullName || user?.name || "Alex Rivera";
  const department = user?.department || "Computer Science & Engineering Student";

  const handleDownloadPDF = () => {
    try {
      setDownloading(true);
      generateStudentPortfolioPDF(user, activities, certificates);
      setTimeout(() => setDownloading(false), 800);
    } catch (err) {
      console.error("Error generating portfolio PDF:", err);
      setDownloading(false);
      alert("Failed to generate PDF. Please try again.");
    }
  };

  const handleShare = () => {
    navigator.clipboard.writeText(window.location.href);
    setCopied(true);
    setTimeout(() => setCopied(false), 2500);
  };

  return (
    <div className="portfolio-header">
      <div className="portfolio-left">
        <img
          src={user?.avatar || profile}
          alt={studentName}
          style={{ width: "80px", height: "80px", borderRadius: "50%", objectFit: "cover" }}
        />

        <div>
          <h1>{studentName}</h1>
          <p>{department}</p>
          <span>Portfolio Score ⭐ 94% (HEI Verified)</span>
        </div>
      </div>

      <div className="portfolio-buttons">
        <button
          className="resume-btn"
          onClick={handleDownloadPDF}
          disabled={downloading}
          style={{ cursor: "pointer" }}
        >
          <FiDownload />
          {downloading ? "Generating PDF..." : "Download PDF Portfolio"}
        </button>

        <button
          className="portfolio-btn"
          onClick={handleShare}
          style={{ cursor: "pointer" }}
        >
          {copied ? <FiCheck /> : <FiShare2 />}
          {copied ? "Link Copied!" : "Share Portfolio"}
        </button>
      </div>
    </div>
  );
}

export default PortfolioHeader;
