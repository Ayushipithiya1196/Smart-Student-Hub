import React from "react";
import "../styles/CertificateCard.css";

import {
  FiEye,
  FiDownload,
  FiTrash2,
} from "react-icons/fi";

function CertificateCard({
  title,
  organization,
  date,
}) {
  return (
    <div className="certificate-card">

      <div className="certificate-image">

        <img
          src="https://placehold.co/500x300/eaf4ff/3B82F6?text=Certificate"
          alt={title}
        />

      </div>

      <div className="certificate-content">

        <h3>{title}</h3>

        <p>{organization}</p>

        <span>{date}</span>

      </div>

      <div className="certificate-actions">

        <button className="preview-btn">
          <FiEye />
          Preview
        </button>

        <button className="download-btn">
          <FiDownload />
          Download
        </button>

        <button className="delete-btn">
          <FiTrash2 />
        </button>

      </div>

    </div>
  );
}

export default CertificateCard;