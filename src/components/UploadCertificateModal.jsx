import { useState, useRef } from "react";
import "../styles/UploadCertificateModal.css";
import { useData } from "../context/DataContext";
import { FiImage, FiFileText, FiUploadCloud, FiCheckCircle, FiX } from "react-icons/fi";

function UploadCertificateModal({ isOpen, onClose }) {
  const { uploadCertificate, activities, showToast } = useData();
  const galleryInputRef = useRef(null);
  const docInputRef = useRef(null);

  const [title, setTitle] = useState("");
  const [organization, setOrganization] = useState("");
  const [date, setDate] = useState(new Date().toISOString().split("T")[0]);
  const [activityId, setActivityId] = useState("");
  const [file, setFile] = useState(null);
  const [previewUrl, setPreviewUrl] = useState("");
  const [submitting, setSubmitting] = useState(false);

  if (!isOpen) return null;

  const handleFileChosen = (selected) => {
    if (previewUrl) {
      URL.revokeObjectURL(previewUrl);
    }
    if (!selected) {
      setFile(null);
      setPreviewUrl("");
      return;
    }
    setFile(selected);
    if (selected.type.startsWith("image/")) {
      setPreviewUrl(URL.createObjectURL(selected));
    } else {
      setPreviewUrl("");
    }
    if (!title.trim()) {
      const cleanName = selected.name.replace(/\.[^/.]+$/, "").replace(/[_-]+/g, " ");
      setTitle(cleanName);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!title.trim()) {
      showToast("Please enter a certificate title.", "error");
      return;
    }
    if (!file) {
      showToast("Please select a certificate image or PDF from your gallery/files.", "error");
      return;
    }

    setSubmitting(true);
    try {
      await uploadCertificate(
        {
          title: title.trim(),
          issuer: organization.trim() || "Accredited Body",
          issueDate: date,
          activityId: activityId || undefined,
          fileName: file.name,
          fileSize: `${(file.size / (1024 * 1024)).toFixed(2)} MB`,
        },
        file
      );

      if (previewUrl) URL.revokeObjectURL(previewUrl);
      setTitle("");
      setOrganization("");
      setActivityId("");
      setFile(null);
      setPreviewUrl("");
      onClose();
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-box" onClick={(e) => e.stopPropagation()} style={{ maxHeight: "92vh", overflowY: "auto" }}>
        <div className="modal-header">
          <h2>Upload Certificate</h2>
          <button type="button" onClick={onClose}>✖</button>
        </div>

        <form onSubmit={handleSubmit}>
          {/* Local Gallery & File Picker */}
          <div className="form-group">
            <label>Select Certificate from Local Gallery or Files</label>

            {/* Hidden Native Pickers */}
            <input
              ref={galleryInputRef}
              type="file"
              accept="image/*"
              style={{ display: "none" }}
              onChange={(e) => handleFileChosen(e.target.files?.[0] || null)}
            />
            <input
              ref={docInputRef}
              type="file"
              accept=".pdf,image/*"
              style={{ display: "none" }}
              onChange={(e) => handleFileChosen(e.target.files?.[0] || null)}
            />

            {!file ? (
              <div
                style={{
                  border: "2px dashed #93c5fd",
                  background: "#f8fafc",
                  borderRadius: "16px",
                  padding: "20px",
                  textAlign: "center",
                  display: "flex",
                  flexDirection: "column",
                  alignItems: "center",
                  gap: "12px",
                }}
              >
                <div
                  style={{
                    width: "44px",
                    height: "44px",
                    borderRadius: "12px",
                    background: "#dbeafe",
                    color: "#2563eb",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    fontSize: "20px",
                  }}
                >
                  <FiUploadCloud />
                </div>
                <p style={{ fontSize: "13px", color: "#475569", margin: 0 }}>
                  Choose a certificate photo from your <strong>Local Gallery</strong> or pick a <strong>PDF</strong> document
                </p>
                <div style={{ display: "flex", gap: "10px", flexWrap: "wrap", justifyContent: "center" }}>
                  <button
                    type="button"
                    onClick={() => galleryInputRef.current?.click()}
                    style={{
                      padding: "10px 16px",
                      background: "#2563eb",
                      color: "#ffffff",
                      border: "none",
                      borderRadius: "10px",
                      fontSize: "13px",
                      fontWeight: 700,
                      cursor: "pointer",
                      display: "inline-flex",
                      alignItems: "center",
                      gap: "7px",
                    }}
                  >
                    <FiImage /> Open Local Gallery
                  </button>
                  <button
                    type="button"
                    onClick={() => docInputRef.current?.click()}
                    style={{
                      padding: "10px 16px",
                      background: "#ffffff",
                      color: "#1e293b",
                      border: "1px solid #cbd5e1",
                      borderRadius: "10px",
                      fontSize: "13px",
                      fontWeight: 700,
                      cursor: "pointer",
                      display: "inline-flex",
                      alignItems: "center",
                      gap: "7px",
                    }}
                  >
                    <FiFileText /> Choose PDF / File
                  </button>
                </div>
              </div>
            ) : (
              <div
                style={{
                  border: "1px solid #bfdbfe",
                  background: "#eff6ff",
                  borderRadius: "14px",
                  padding: "12px",
                  display: "flex",
                  flexDirection: "column",
                  gap: "10px",
                }}
              >
                {previewUrl && (
                  <img
                    src={previewUrl}
                    alt="Selected certificate preview"
                    style={{
                      width: "100%",
                      maxHeight: "160px",
                      objectFit: "contain",
                      borderRadius: "10px",
                      background: "#ffffff",
                      border: "1px solid #e2e8f0",
                    }}
                  />
                )}
                <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: "10px" }}>
                  <div style={{ display: "flex", alignItems: "center", gap: "8px", minWidth: 0 }}>
                    <FiCheckCircle style={{ color: "#059669", flexShrink: 0 }} />
                    <div style={{ minWidth: 0 }}>
                      <div style={{ fontSize: "13px", fontWeight: 700, color: "#0f172a", overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>
                        {file.name}
                      </div>
                      <div style={{ fontSize: "11px", color: "#64748b" }}>
                        {(file.size / 1024).toFixed(1)} KB
                      </div>
                    </div>
                  </div>
                  <div style={{ display: "flex", gap: "6px", flexShrink: 0 }}>
                    <button
                      type="button"
                      onClick={() => galleryInputRef.current?.click()}
                      style={{
                        padding: "6px 10px",
                        background: "#ffffff",
                        border: "1px solid #cbd5e1",
                        borderRadius: "8px",
                        fontSize: "11px",
                        fontWeight: 700,
                        cursor: "pointer",
                        color: "#2563eb",
                      }}
                    >
                      Change
                    </button>
                    <button
                      type="button"
                      onClick={() => handleFileChosen(null)}
                      style={{
                        padding: "6px 8px",
                        background: "#fee2e2",
                        border: "none",
                        borderRadius: "8px",
                        cursor: "pointer",
                        color: "#dc2626",
                        display: "flex",
                        alignItems: "center",
                      }}
                    >
                      <FiX />
                    </button>
                  </div>
                </div>
              </div>
            )}
          </div>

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

          <button type="submit" disabled={submitting} className="submit-btn">
            {submitting ? "Uploading..." : "Upload & Save Certificate"}
          </button>
        </form>
      </div>
    </div>
  );
}

export default UploadCertificateModal;
