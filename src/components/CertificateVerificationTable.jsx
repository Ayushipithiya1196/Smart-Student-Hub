import { useState } from "react";
import "../styles/CertificateVerificationTable.css";
import { useData } from "../context/DataContext";
import { useAuth } from "../context/AuthContext";
import { FiEye, FiCheck, FiX } from "react-icons/fi";

function CertificateVerificationTable() {
  const { activities, verifyActivity, showToast } = useData();
  const { user } = useAuth();
  const [previewCert, setPreviewCert] = useState(null);

  const reviewerName = user?.fullName || user?.name || "Dr. Robert Chen";

  // Derive certificate verification queue directly from submitted student activities with proofs
  const certActivities = activities.filter(
    (a) => a.certificateName || a.certificateUrl || a.category === "Certification"
  );

  return (
    <>
      <div className="verification-table">
        <table>
          <thead>
            <tr>
              <th>Student</th>
              <th>Certificate / Activity Title</th>
              <th>Issuing Organization</th>
              <th>Date</th>
              <th>Status</th>
              <th>Action</th>
            </tr>
          </thead>
          <tbody>
            {certActivities.length === 0 ? (
              <tr>
                <td colSpan="6" style={{ textAlign: "center", padding: "28px", color: "#64748B" }}>
                  No certificates pending verification.
                </td>
              </tr>
            ) : (
              certActivities.map((item) => (
                <tr key={item.id || item._id}>
                  <td><strong>{item.studentName || "Alex Rivera"}</strong></td>
                  <td>{item.certificateName || item.title}</td>
                  <td>{item.organization}</td>
                  <td>{item.startDate || item.submittedDate || "2026"}</td>
                  <td>
                    <span className={`status ${(item.status || "Pending").toLowerCase()}`}>
                      {item.status === "Approved" ? "Verified" : item.status || "Pending"}
                    </span>
                  </td>
                  <td>
                    <div className="action-buttons">
                      <button
                        type="button"
                        className="preview-btn"
                        onClick={() => {
                          if (item.certificateUrl && item.certificateUrl.startsWith("/uploads/")) {
                            window.open(`http://localhost:5000${item.certificateUrl}`, "_blank");
                          } else {
                            setPreviewCert(item);
                          }
                        }}
                      >
                        <FiEye /> Preview
                      </button>
                      {item.status !== "Approved" && (
                        <button
                          type="button"
                          className="verify-btn"
                          onClick={() =>
                            verifyActivity(item.id || item._id, "Approved", "Certificate verified by faculty.", reviewerName)
                          }
                        >
                          <FiCheck /> Verify
                        </button>
                      )}
                      {item.status !== "Rejected" && (
                        <button
                          type="button"
                          className="reject-btn"
                          onClick={() => {
                            const reason = window.prompt("Enter rejection remarks:", "Credential could not be verified.");
                            if (reason && reason.trim()) {
                              verifyActivity(item.id || item._id, "Rejected", reason.trim(), reviewerName);
                            } else {
                              showToast("Rejection cancelled (reason required).", "info");
                            }
                          }}
                        >
                          <FiX /> Reject
                        </button>
                      )}
                    </div>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>

      {previewCert && (
        <div className="modal-overlay" onClick={() => setPreviewCert(null)}>
          <div className="modal-box" onClick={(e) => e.stopPropagation()} style={{ maxWidth: "480px" }}>
            <div className="modal-header">
              <h2>Credential Preview</h2>
              <button type="button" onClick={() => setPreviewCert(null)}>✖</button>
            </div>
            <div style={{ fontSize: "13px", color: "#334155", display: "grid", gap: "8px" }}>
              <div><strong>Student:</strong> {previewCert.studentName}</div>
              <div><strong>Title:</strong> {previewCert.title}</div>
              <div><strong>File:</strong> {previewCert.certificateName || "Verified Document"}</div>
              <div><strong>Issuer:</strong> {previewCert.organization}</div>
              <div><strong>Description:</strong> {previewCert.description}</div>
              {previewCert.certificateUrl && previewCert.certificateUrl.startsWith("data:image/") && (
                <img src={previewCert.certificateUrl} alt={previewCert.title} style={{ width: "100%", maxHeight: "280px", objectFit: "contain", borderRadius: "10px", marginTop: "8px", border: "1px solid #e2e8f0" }} />
              )}
              {previewCert.certificateUrl && (previewCert.certificateUrl.startsWith("data:application/pdf") || previewCert.certificateUrl.startsWith("blob:")) && (
                <iframe src={previewCert.certificateUrl} title={previewCert.title} style={{ width: "100%", height: "280px", borderRadius: "10px", marginTop: "8px", border: "1px solid #e2e8f0" }} />
              )}
            </div>
          </div>
        </div>
      )}
    </>
  );
}

export default CertificateVerificationTable;
