import "../styles/CertificateCard.css";
import { FiEye, FiDownload, FiTrash2, FiFileText, FiAward, FiCheckCircle } from "react-icons/fi";

import { resolveCertificateUrl, isImageCertificate, isPdfCertificate } from "../utils/certificateUtils";

function CertificateCard({
  title,
  organization,
  date,
  fileUrl,
  fileName,
  fileSize,
  mimeType,
  verificationStatus,
  onPreview,
  onDownload,
  onDelete,
}) {
  const resolvedUrl = resolveCertificateUrl(fileUrl);
  const showImage = resolvedUrl && isImageCertificate(resolvedUrl, fileName, mimeType);
  const isPdf = isPdfCertificate(resolvedUrl, fileName, mimeType);

  return (
    <div className="certificate-card">
      <div className="certificate-image relative">
        {showImage ? (
          <img
            src={resolvedUrl}
            alt={title}
            style={{ width: "100%", height: "160px", objectFit: "cover", display: "block" }}
          />
        ) : (
          <div
            style={{
              width: "100%",
              height: "160px",
              background: isPdf
                ? "linear-gradient(135deg, #eff6ff 0%, #dbeafe 100%)"
                : "linear-gradient(135deg, #f0fdf4 0%, #dcfce7 100%)",
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              justifyContent: "center",
              padding: "16px",
              textAlign: "center",
              gap: "8px",
              borderBottom: "1px solid #e2e8f0",
            }}
          >
            <div
              style={{
                width: "46px",
                height: "46px",
                borderRadius: "14px",
                background: isPdf ? "#2563eb" : "#059669",
                color: "#fff",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                fontSize: "22px",
                boxShadow: "0 6px 14px rgba(37, 99, 235, 0.2)",
              }}
            >
              {isPdf ? <FiFileText /> : <FiAward />}
            </div>
            <div style={{ fontSize: "12px", fontWeight: 700, color: "#1e293b", maxWidth: "90%", overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>
              {fileName || (isPdf ? "Certificate.pdf" : "Verified Credential")}
            </div>
            <div style={{ display: "flex", alignItems: "center", gap: "6px", fontSize: "11px", fontWeight: 600, color: isPdf ? "#1d4ed8" : "#047857" }}>
              <FiCheckCircle />
              <span>{isPdf ? "PDF Document" : verificationStatus || "Credential"}</span>
              {fileSize ? <span>• {fileSize}</span> : null}
            </div>
          </div>
        )}
      </div>

      <div className="certificate-content">
        <h3>{title}</h3>
        <p>{organization}</p>
        <span>{date}</span>
      </div>

      <div className="certificate-actions">
        <button type="button" className="preview-btn" onClick={onPreview}>
          <FiEye />
          Preview
        </button>

        <button type="button" className="download-btn" onClick={onDownload}>
          <FiDownload />
          Download
        </button>

        {onDelete && (
          <button
            type="button"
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
