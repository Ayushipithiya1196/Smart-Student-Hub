import React from "react";
import "../styles/ResumeCard.css";
import { FiDownload, FiUpload } from "react-icons/fi";

function ResumeCard() {
  return (
    <div className="resume-card">

      <h2>Resume</h2>

      <p>
        Upload your latest resume to showcase your
        professional profile.
      </p>

      <div className="resume-buttons">

        <button className="upload-btn">
          <FiUpload />
          Upload Resume
        </button>

        <button className="download-btn">
          <FiDownload />
          Download
        </button>

      </div>

    </div>
  );
}

export default ResumeCard;