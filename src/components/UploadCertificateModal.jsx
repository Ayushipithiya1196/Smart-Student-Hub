import React, { useState } from "react";
import "../styles/UploadCertificateModal.css";
import { useData } from "../context/DataContext";

function UploadCertificateModal({ isOpen, onClose }) {
  const { uploadCertificate } = useData();

  const [title, setTitle] = useState("");
  const [organization, setOrganization] = useState("");
  const [date, setDate] = useState(new Date().toISOString().split("T")[0]);

  if (!isOpen) return null;

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!title.trim()) return;

    uploadCertificate({
      title: title.trim(),
      issuer: organization.trim() || "Accredited Body",
      issueDate: date,
      fileName: `${title.replace(/\s+/g, "_")}.pdf`,
      fileSize: "1.8 MB",
    });

    setTitle("");
    setOrganization("");
    onClose();
  };

  return (
    <div className="modal-overlay">
      <div className="modal-box">
        <div className="modal-header">
          <h2>Upload Certificate</h2>
          <button type="button" onClick={onClose}>✖</button>
        </div>

        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label>Certificate Title</label>
            <input
              type="text"
              placeholder="e.g. AWS Certified Solutions Architect"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              required
            />
          </div>

          <div className="form-group">
            <label>Issuing Organization</label>
            <input
              type="text"
              placeholder="e.g. Amazon Web Services (AWS)"
              value={organization}
              onChange={(e) => setOrganization(e.target.value)}
              required
            />
          </div>

          <div className="form-group">
            <label>Issue Date</label>
            <input
              type="date"
              value={date}
              onChange={(e) => setDate(e.target.value)}
              required
            />
          </div>

          <div className="form-group">
            <label>Certificate File (PDF or Image)</label>
            <input type="file" />
          </div>

          <button type="submit" className="submit-btn">
            Upload & Save Certificate
          </button>
        </form>
      </div>
    </div>
  );
}

export default UploadCertificateModal;