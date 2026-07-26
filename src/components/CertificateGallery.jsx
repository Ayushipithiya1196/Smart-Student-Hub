import React from "react";
import "../styles/CertificateGallery.css";

import {
  FiEye,
  FiDownload,
} from "react-icons/fi";

const certificates = [
  {
    title: "React Workshop",
    organization: "Coursera",
    date: "12 Jul 2026",
  },
  {
    title: "AI Bootcamp",
    organization: "Microsoft",
    date: "20 Jun 2026",
  },
  {
    title: "Hackathon Winner",
    organization: "IEEE",
    date: "05 May 2026",
  },
];

function CertificateGallery() {
  return (
    <div className="gallery-card">

      <h2>📜 Recent Certificates</h2>

      {certificates.map((certificate, index) => (

        <div className="certificate-item" key={index}>

          <div className="certificate-info">

            <h3>{certificate.title}</h3>

            <p>{certificate.organization}</p>

            <span>{certificate.date}</span>

          </div>

          <div className="certificate-buttons">

            <button>

              <FiEye />

              Preview

            </button>

            <button>

              <FiDownload />

              Download

            </button>

          </div>

        </div>

      ))}

    </div>
  );
}

export default CertificateGallery;