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
  onDelete
}) {
  return (
    <div className="certificate-card">
      <div className="certificate-image">
        <img
          src="https://images.unsplash.com/photo-1589330694653-dad6ef019d19?w=500&auto=format&fit=crop&q=80"
          alt={title}
          style={{ width: "100%", height: "160px", objectFit: "cover" }}
        />
      </div>

      <div className="certificate-content">
        <h3>{title}</h3>
        <p>{organization}</p>
        <span>{date}</span>
      </div>

      <div className="certificate-actions">
        <button
          className="preview-btn"
          onClick={() => alert(`Previewing Verified Credential: ${title} issued by ${organization}`)}
        >
          <FiEye />
          Preview
        </button>

        <button
          className="download-btn"
          onClick={() => alert(`Downloading verified certificate PDF for: ${title}`)}
        >
          <FiDownload />
          Download
        </button>

        {onDelete && (
          <button
            className="delete-btn"
            title="Delete Certificate"
            onClick={onDelete}
          >
            <FiTrash2 />
          </button>
        )}
      </div>
    </div>
  );
}

export default CertificateCard;