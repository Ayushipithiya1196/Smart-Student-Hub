import React, { useState } from "react";
import "../styles/ActivityApprovalTable.css";
import { useData } from "../context/DataContext";
import { useAuth } from "../context/AuthContext";
import { FiCheck, FiX, FiEye } from "react-icons/fi";

function ActivityApprovalTable() {
  const { activities, verifyActivity } = useData();
  const { user } = useAuth();

  const [filterTab, setFilterTab] = useState("Pending");
  const [rejectTarget, setRejectTarget] = useState(null);
  const [rejectReason, setRejectReason] = useState("");
  const [previewAct, setPreviewAct] = useState(null);

  const reviewerName = user?.fullName || user?.name || "Dr. Robert Chen";

  const listToRender = activities.filter((a) => {
    if (filterTab === "All") return true;
    return a.status === filterTab;
  });

  const handleConfirmReject = async (e) => {
    e.preventDefault();
    if (!rejectTarget || !rejectReason.trim()) return;
    await verifyActivity(rejectTarget.id || rejectTarget._id, "Rejected", rejectReason.trim(), reviewerName);
    setRejectTarget(null);
    setRejectReason("");
  };

  return (
    <>
      <div style={{ display: "flex", gap: "8px", marginBottom: "16px", flexWrap: "wrap" }}>
        {["Pending", "Approved", "Rejected", "All"].map((tab) => (
          <button
            key={tab}
            type="button"
            onClick={() => setFilterTab(tab)}
            style={{
              padding: "8px 16px",
              borderRadius: "10px",
              border: "1px solid #E2E8F0",
              background: filterTab === tab ? "#2563EB" : "#FFFFFF",
              color: filterTab === tab ? "#FFFFFF" : "#475569",
              fontWeight: 600,
              fontSize: "13px",
              cursor: "pointer",
            }}
          >
            {tab} ({tab === "All" ? activities.length : activities.filter((a) => a.status === tab).length})
          </button>
        ))}
      </div>

      <div className="approval-table">
        <table>
          <thead>
            <tr>
              <th>Student</th>
              <th>Activity Title</th>
              <th>Category / Credits</th>
              <th>Date</th>
              <th>Status</th>
              <th>Action</th>
            </tr>
          </thead>
          <tbody>
            {listToRender.length === 0 ? (
              <tr>
                <td colSpan="6" style={{ textAlign: "center", padding: "28px", color: "#64748B" }}>
                  No {filterTab.toLowerCase()} submissions found.
                </td>
              </tr>
            ) : (
              listToRender.map((act) => (
                <tr key={act.id || act._id}>
                  <td>
                    <strong>{act.studentName || "Alex Rivera"}</strong>
                    <div style={{ fontSize: "11px", color: "#64748B" }}>{act.studentId || ""}</div>
                  </td>
                  <td>
                    {act.title}
                    <div style={{ fontSize: "11px", color: "#64748B" }}>{act.organization}</div>
                  </td>
                  <td>
                    {act.category} • <strong>{act.credits || 2} Cr</strong>
                  </td>
                  <td>{act.submittedDate || act.startDate || "2026-10-10"}</td>
                  <td>
                    <span className={`status ${(act.status || "Pending").toLowerCase()}`}>
                      {act.status || "Pending"}
                    </span>
                  </td>
                  <td>
                    <div className="action-buttons">
                      <button
                        type="button"
                        className="preview-btn"
                        style={{ padding: "6px 10px", borderRadius: "8px", border: "1px solid #CBD5E1", background: "#F8FAFC", cursor: "pointer", display: "inline-flex", alignItems: "center", gap: "4px" }}
                        onClick={() => setPreviewAct(act)}
                      >
                        <FiEye /> Inspect
                      </button>
                      {act.status !== "Approved" && (
                        <button
                          type="button"
                          className="approve-btn"
                          title="Approve Activity"
                          onClick={() =>
                            verifyActivity(act.id || act._id, "Approved", "Verified against official HEI records.", reviewerName)
                          }
                        >
                          <FiCheck /> Approve
                        </button>
                      )}
                      {act.status !== "Rejected" && (
                        <button
                          type="button"
                          className="reject-btn"
                          title="Reject Activity"
                          onClick={() => {
                            setRejectTarget(act);
                            setRejectReason("");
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

      {/* Reject Reason Modal */}
      {rejectTarget && (
        <div className="modal-overlay" onClick={() => setRejectTarget(null)}>
          <div className="modal-box" onClick={(e) => e.stopPropagation()} style={{ maxWidth: "440px" }}>
            <div className="modal-header">
              <h2>Reject Activity Submission</h2>
              <button type="button" onClick={() => setRejectTarget(null)}>✖</button>
            </div>
            <form onSubmit={handleConfirmReject}>
              <p style={{ fontSize: "13px", color: "#475569", marginBottom: "12px" }}>
                Providing clear remarks helps <strong>{rejectTarget.studentName}</strong> fix and resubmit &ldquo;{rejectTarget.title}&rdquo;.
              </p>
              <div className="form-group">
                <label>Mandatory Rejection Reason</label>
                <textarea
                  rows="3"
                  required
                  placeholder="e.g. Official issuer stamp or credential ID missing..."
                  value={rejectReason}
                  onChange={(e) => setRejectReason(e.target.value)}
                />
              </div>
              <button type="submit" className="submit-btn" style={{ background: "#DC2626" }}>
                Confirm Rejection
              </button>
            </form>
          </div>
        </div>
      )}

      {/* Inspect Modal */}
      {previewAct && (
        <div className="modal-overlay" onClick={() => setPreviewAct(null)}>
          <div className="modal-box" onClick={(e) => e.stopPropagation()} style={{ maxWidth: "520px" }}>
            <div className="modal-header">
              <h2>Submission Evidence</h2>
              <button type="button" onClick={() => setPreviewAct(null)}>✖</button>
            </div>
            <div style={{ display: "grid", gap: "8px", fontSize: "13px", color: "#334155" }}>
              <div><strong>Student:</strong> {previewAct.studentName} ({previewAct.studentId})</div>
              <div><strong>Title:</strong> {previewAct.title}</div>
              <div><strong>Category:</strong> {previewAct.category} ({previewAct.achievementLevel || "Institutional"})</div>
              <div><strong>Organization:</strong> {previewAct.organization}</div>
              <div><strong>Description:</strong> {previewAct.description}</div>
              <div><strong>Attached Certificate:</strong> {previewAct.certificateName || "Not attached"}</div>
              {previewAct.certificateUrl && previewAct.certificateUrl.startsWith("/uploads/") && (
                <a
                  href={`http://localhost:5000${previewAct.certificateUrl}`}
                  target="_blank"
                  rel="noreferrer"
                  style={{ color: "#2563EB", fontWeight: 600 }}
                >
                  Open Uploaded Proof File ↗
                </a>
              )}
            </div>
          </div>
        </div>
      )}
    </>
  );
}

export default ActivityApprovalTable;
