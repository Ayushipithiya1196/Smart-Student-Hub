import React, { useState } from "react";
import "../styles/ActivityTable.css";
import { useData } from "../context/DataContext";
import { useAuth } from "../context/AuthContext";
import { FiEdit, FiEye, FiTrash2, FiRefreshCw } from "react-icons/fi";

function ActivityTable({ searchTerm = "", statusFilter = "All", categoryFilter = "All", onEditOrResubmit }) {
  const { activities, deleteActivity } = useData();
  const { user } = useAuth();
  const [selectedActivity, setSelectedActivity] = useState(null);

  const filtered = activities.filter((act) => {
    const matchesOwner =
      !user?.studentId ||
      !act.studentId ||
      act.studentId === user.studentId ||
      act.student === user._id;
    const q = searchTerm.toLowerCase();
    const matchesSearch =
      !q ||
      (act.title || "").toLowerCase().includes(q) ||
      (act.organization || "").toLowerCase().includes(q) ||
      (act.category || "").toLowerCase().includes(q);
    const matchesStatus = statusFilter === "All" || act.status === statusFilter;
    const matchesCategory = categoryFilter === "All" || act.category === categoryFilter;
    return matchesOwner && matchesSearch && matchesStatus && matchesCategory;
  });

  return (
    <>
      <div className="table-card">
        <table>
          <thead>
            <tr>
              <th>Activity Title</th>
              <th>Category</th>
              <th>Level / Credits</th>
              <th>Date</th>
              <th>Status</th>
              <th>Details</th>
              <th>Action</th>
            </tr>
          </thead>
          <tbody>
            {filtered.length === 0 ? (
              <tr>
                <td colSpan="7" style={{ textAlign: "center", padding: "32px", color: "#64748B" }}>
                  No activities match your filters. Click &ldquo;Add Activity&rdquo; to submit a new record.
                </td>
              </tr>
            ) : (
              filtered.map((activity) => (
                <tr key={activity.id || activity._id}>
                  <td>
                    <strong>{activity.title}</strong>
                    <div style={{ fontSize: "12px", color: "#64748B" }}>{activity.organization}</div>
                  </td>
                  <td>{activity.category}</td>
                  <td>
                    <span>{activity.achievementLevel || "Institutional"}</span>
                    <div style={{ fontSize: "11px", color: "#2563EB", fontWeight: 600 }}>
                      {activity.credits || 2} Credits
                    </div>
                  </td>
                  <td>{activity.startDate || activity.date || activity.submittedDate || "2026-10-10"}</td>
                  <td>
                    <span className={`status ${(activity.status || "Pending").toLowerCase()}`}>
                      {activity.status}
                    </span>
                    {activity.status === "Rejected" && (activity.rejectionReason || activity.remarks) && (
                      <div style={{ fontSize: "11px", color: "#DC2626", marginTop: "4px", maxWidth: "180px" }}>
                        {activity.rejectionReason || activity.remarks}
                      </div>
                    )}
                  </td>
                  <td>
                    <button
                      type="button"
                      className="view-btn"
                      onClick={() => setSelectedActivity(activity)}
                    >
                      <FiEye /> View
                    </button>
                  </td>
                  <td>
                    <div className="action-buttons">
                      {activity.status === "Pending" && onEditOrResubmit && (
                        <button
                          type="button"
                          className="icon-btn"
                          title="Edit Pending Activity"
                          onClick={() => onEditOrResubmit(activity)}
                        >
                          <FiEdit />
                        </button>
                      )}
                      {activity.status === "Rejected" && onEditOrResubmit && (
                        <button
                          type="button"
                          className="icon-btn"
                          title="Edit & Resubmit Activity"
                          style={{ color: "#2563EB" }}
                          onClick={() => onEditOrResubmit(activity)}
                        >
                          <FiRefreshCw />
                        </button>
                      )}
                      {activity.status !== "Approved" && (
                        <button
                          type="button"
                          className="icon-btn delete"
                          title="Delete Activity"
                          onClick={() => {
                            if (window.confirm(`Delete activity "${activity.title}"?`)) {
                              deleteActivity(activity.id || activity._id);
                            }
                          }}
                        >
                          <FiTrash2 />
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

      {selectedActivity && (
        <div className="modal-overlay" onClick={() => setSelectedActivity(null)}>
          <div className="modal-box" onClick={(e) => e.stopPropagation()} style={{ maxWidth: "540px" }}>
            <div className="modal-header">
              <h2>Activity Record Details</h2>
              <button type="button" onClick={() => setSelectedActivity(null)}>✖</button>
            </div>
            <div style={{ display: "grid", gap: "10px", fontSize: "13px", color: "#334155" }}>
              <div><strong>Title:</strong> {selectedActivity.title}</div>
              <div><strong>Category:</strong> {selectedActivity.category} ({selectedActivity.achievementLevel || "Institutional"})</div>
              <div><strong>Organization:</strong> {selectedActivity.organization}</div>
              <div><strong>Participation Type:</strong> {selectedActivity.participationType || "Individual"} | <strong>Credits:</strong> {selectedActivity.credits || 2}</div>
              <div><strong>Date:</strong> {selectedActivity.startDate || selectedActivity.date || selectedActivity.submittedDate}</div>
              <div><strong>Description:</strong> {selectedActivity.description}</div>
              <div><strong>Status:</strong> {selectedActivity.status}</div>
              {(selectedActivity.remarks || selectedActivity.rejectionReason) && (
                <div style={{ background: "#F8FAFC", padding: "10px", borderRadius: "8px", border: "1px solid #E2E8F0" }}>
                  <strong>Faculty Remarks ({selectedActivity.reviewerName || selectedActivity.verifiedBy || "Reviewer"}):</strong>
                  <p style={{ margin: "4px 0 0" }}>{selectedActivity.rejectionReason || selectedActivity.remarks}</p>
                </div>
              )}
              <div>
                <strong>Certificate Proof:</strong>{" "}
                {selectedActivity.certificateName || "No file attached"}
                {selectedActivity.certificateUrl && selectedActivity.certificateUrl.startsWith("/uploads/") && (
                  <a
                    href={`http://localhost:5000${selectedActivity.certificateUrl}`}
                    target="_blank"
                    rel="noreferrer"
                    style={{ marginLeft: "8px", color: "#2563EB", fontWeight: 600 }}
                  >
                    Open Document ↗
                  </a>
                )}
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
}

export default ActivityTable;
