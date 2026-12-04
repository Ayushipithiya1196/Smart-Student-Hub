import "../styles/CertificateGallery.css";
import { useData } from "../context/DataContext";
import { resolveCertificateUrl } from "../utils/certificateUtils";
import { FiEye, FiDownload } from "react-icons/fi";

function CertificateGallery() {
  const { certificates, showToast } = useData();
  const displayCerts = certificates.slice(0, 5);

  const handleOpen = (cert, download = false) => {
    const resolved = resolveCertificateUrl(cert.fileUrl);
    if (resolved) {
      if (download) {
        const a = document.createElement("a");
        a.href = resolved;
        a.download = cert.fileName || `${(cert.title || "certificate").replace(/\s+/g, "_")}.pdf`;
        a.target = "_blank";
        document.body.appendChild(a);
        a.click();
        document.body.removeChild(a);
      } else {
        window.open(resolved, "_blank");
      }
    } else {
      showToast(`Verified credential: ${cert.title} (${cert.fileName || "PDF"})`, "info");
    }
  };

  return (
    <div className="gallery-card">
      <h2>📜 Verified Certificates</h2>

      {displayCerts.length === 0 ? (
        <p style={{ fontSize: "13px", color: "#64748B" }}>No certificates uploaded yet.</p>
      ) : (
        displayCerts.map((certificate, index) => (
          <div className="certificate-item" key={certificate.id || certificate._id || index}>
            <div className="certificate-info">
              <h3>{certificate.title}</h3>
              <p>{certificate.issuer || certificate.organization} • {certificate.verificationStatus || "Verified"}</p>
              <span>{certificate.issueDate || certificate.date || "2026"}</span>
            </div>

            <div className="certificate-buttons">
              <button type="button" onClick={() => handleOpen(certificate, false)}>
                <FiEye />
                Preview
              </button>

              <button type="button" onClick={() => handleOpen(certificate, true)}>
                <FiDownload />
                Download
              </button>
            </div>
          </div>
        ))
      )}
    </div>
  );
}

export default CertificateGallery;
