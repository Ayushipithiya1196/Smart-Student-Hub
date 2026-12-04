import React, { useState } from "react";
import "../styles/UploadCertificateModal.css";
import { useData } from "../context/DataContext";

function UploadCertificateModal({ isOpen, onClose }) {
  const { uploadCertificate, activities } = useData();

  const [title, setTitle] = useState("");
  const [organization, setOrganization] = useState("");
  const [date, setDate] = useState(new Date().toISOString().split("T")[0]);
  const [activityId, setActivityId] = useState("");
  const [file, setFile] = useState(null);

  if (!isOpen) return null;

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!title.trim()) return;

    await uploadCertificate(
      {
        title: title.trim(),
        issuer: organization.trim() || "Accredited Body",
        issueDate: date,
        activityId: activityId || undefined,
        fileName: file ? file.name : `${title.replace(/\s+/g, "_")}.pdf`,
        fileSize: file ? `${(file.size / (1024 * 1024)).toFixed(2)} MB` : "1.8 MB",
      },
      file
    );

    setTitle("");
    setOrganization("");
    setActivityId("");
    setFile(null);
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
            <label>Link to Existing Activity (Optional)</label>
            <select value={activityId} onChange={(e) => setActivityId(e.target.value)}>
              <option value="">Create as new Certification Record</option>
              {activities.map((a) => (
                <option key={a.id || a._id} value={a._id || a.id}>
                  {a.title} ({a.status})
                </option>
              ))}
            </select>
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
            <label>Certificate File (PDF, JPG, or PNG)</label>
            <input
              type="file"
              accept=".pdf,.png,.jpg,.jpeg"
              onChange={(e) => setFile(e.target.files?.[0] || null)}
            />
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
