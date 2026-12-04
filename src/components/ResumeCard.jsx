import { useRef, useState } from "react";
import "../styles/ResumeCard.css";
import { FiDownload, FiUpload, FiFileText, FiEye } from "react-icons/fi";
import { useAuth } from "../context/AuthContext";
import { useData } from "../context/DataContext";
import { generateStudentPortfolioPDF } from "../utils/pdfGenerator";

function ResumeCard() {
  const { user, updateProfile } = useAuth();
  const { activities, certificates, showToast } = useData();
  const fileInputRef = useRef(null);
  const [resumeInfo, setResumeInfo] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem("ssh_uploaded_resume") || "null");
    } catch {
      return null;
    }
  });

  const handleUploadChange = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = async () => {
      const dataUrl = typeof reader.result === "string" ? reader.result : URL.createObjectURL(file);
      const next = {
        name: file.name,
        size: `${(file.size / (1024 * 1024)).toFixed(2)} MB`,
        type: file.type,
        dataUrl,
        uploadedAt: new Date().toISOString(),
      };
      setResumeInfo(next);
      try {
        localStorage.setItem("ssh_uploaded_resume", JSON.stringify(next));
      } catch {
        // Ignore quota limit for large files
      }
      await updateProfile({ resumeName: file.name }).catch(() => {});
      showToast(`Resume "${file.name}" uploaded successfully!`, "success");
    };
    reader.readAsDataURL(file);
  };

  const handleDownload = () => {
    generateStudentPortfolioPDF(user, activities, certificates);
    showToast("Official HEI Portfolio PDF downloaded!", "success");
  };

  const handlePreviewUploaded = () => {
    if (!resumeInfo?.dataUrl) return;
    window.open(resumeInfo.dataUrl, "_blank");
  };

  return (
    <div className="resume-card">
      <h2>Resume & Portfolio PDF</h2>

      <p>
        Upload your resume from local files or download your verified HEI academic activities as an official PDF portfolio.
      </p>

      {resumeInfo && (
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            gap: "10px",
            padding: "10px 12px",
            marginBottom: "16px",
            background: "#f0fdf4",
            border: "1px solid #bbf7d0",
            borderRadius: "12px",
            fontSize: "12px",
            color: "#166534",
          }}
        >
          <div style={{ display: "flex", alignItems: "center", gap: "8px", minWidth: 0 }}>
            <FiFileText style={{ flexShrink: 0 }} />
            <span style={{ fontWeight: 600, overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>
              {resumeInfo.name}
            </span>
          </div>
          <button
            type="button"
            onClick={handlePreviewUploaded}
            style={{
              border: "none",
              background: "#dcfce7",
              color: "#15803d",
              padding: "4px 8px",
              borderRadius: "8px",
              fontSize: "11px",
              fontWeight: 700,
              cursor: "pointer",
              display: "inline-flex",
              alignItems: "center",
              gap: "4px",
              flexShrink: 0,
            }}
          >
            <FiEye /> View
          </button>
        </div>
      )}

      <input
        ref={fileInputRef}
        type="file"
        accept=".pdf,.doc,.docx,image/*"
        style={{ display: "none" }}
        onChange={handleUploadChange}
      />

      <div className="resume-buttons">
        <button
          type="button"
          className="upload-btn"
          onClick={() => fileInputRef.current?.click()}
        >
          <FiUpload />
          <span>{resumeInfo ? "Replace Resume" : "Upload Resume"}</span>
        </button>

        <button
          type="button"
          className="download-btn"
          onClick={handleDownload}
        >
          <FiDownload />
          <span>Download Portfolio PDF</span>
        </button>
      </div>
    </div>
  );
}

export default ResumeCard;
