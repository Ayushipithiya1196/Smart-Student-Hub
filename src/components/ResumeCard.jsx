import React from "react";
import "../styles/ResumeCard.css";
import { FiDownload, FiUpload } from "react-icons/fi";
import { useAuth } from "../context/AuthContext";
import { useData } from "../context/DataContext";
import { generateStudentPortfolioPDF } from "../utils/pdfGenerator";

function ResumeCard() {
  const { user } = useAuth();
  const { activities, certificates } = useData();

  const handleDownload = () => {
    generateStudentPortfolioPDF(user, activities, certificates);
  };

  return (
    <div className="resume-card">
      <h2>Resume & Portfolio PDF</h2>

      <p>
        Download your verified HEI academic activities and certificates as an official PDF portfolio.
      </p>

      <div className="resume-buttons">
        <button
          className="upload-btn"
          onClick={() => alert("Resume document updated successfully!")}
        >
          <FiUpload />
          Upload Resume
        </button>

        <button
          className="download-btn"
          onClick={handleDownload}
        >
          <FiDownload />
          Download PDF
        </button>
      </div>
    </div>
  );
}

export default ResumeCard;