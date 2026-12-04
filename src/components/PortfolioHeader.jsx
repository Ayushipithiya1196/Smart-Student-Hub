import React, { useState } from "react";
import "../styles/PortfolioHeader.css";
import { useAuth } from "../context/AuthContext";
import { useData } from "../context/DataContext";
import { generateStudentPortfolioPDF } from "../utils/pdfGenerator";
import profile from "../assets/profile.png";
import { FiDownload, FiShare2, FiCheck, FiExternalLink } from "react-icons/fi";
import { Link } from "react-router-dom";

function PortfolioHeader() {
  const { user } = useAuth();
  const { activities, certificates, showToast } = useData();

  const [copied, setCopied] = useState(false);
  const [downloading, setDownloading] = useState(false);

  const studentName = user?.fullName || user?.name || "Alex Rivera";
  const studentId = user?.studentId || "CS2022045";
  const department = user?.department || "Computer Science & Engineering";

  const approvedActivities = activities.filter((a) => a.status === "Approved");
  const earnedCredits = approvedActivities.reduce((sum, a) => sum + (Number(a.credits) || 2), 0);
  const portfolioScore = Math.min(100, 65 + approvedActivities.length * 6 + certificates.length * 3);

  const publicUrl = `${window.location.origin}/portfolio/public/${encodeURIComponent(studentId)}`;

  const handleDownloadPDF = () => {
    try {
      setDownloading(true);
      generateStudentPortfolioPDF(user, approvedActivities.length ? approvedActivities : activities, certificates);
      showToast("Verified PDF Portfolio downloaded!", "success");
      setTimeout(() => setDownloading(false), 600);
    } catch (err) {
      console.error("Error generating portfolio PDF:", err);
      setDownloading(false);
      showToast("Failed to generate PDF.", "error");
    }
  };

  const handleShare = () => {
    navigator.clipboard?.writeText(publicUrl);
    setCopied(true);
    showToast("Shareable verified portfolio link copied!", "success");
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
          <p>{department} • ID: {studentId}</p>
          <span>Portfolio Score ⭐ {portfolioScore}% • {earnedCredits} Verified Credits</span>
        </div>
      </div>

      <div className="portfolio-buttons" style={{ flexWrap: "wrap" }}>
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
          {copied ? "Public Link Copied!" : "Copy Share Link"}
        </button>

        <Link
          to={`/portfolio/public/${encodeURIComponent(studentId)}`}
          className="portfolio-btn"
          style={{ textDecoration: "none", display: "inline-flex", alignItems: "center", gap: "6px" }}
        >
          <FiExternalLink />
          Public View
        </Link>
      </div>
    </div>
  );
}

export default PortfolioHeader;
