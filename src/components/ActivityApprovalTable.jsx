import React from "react";
import "../styles/ActivityApprovalTable.css";
import { useData } from "../context/DataContext";
import { FiCheck, FiX } from "react-icons/fi";

function ActivityApprovalTable() {
  const { activities, verifyActivity } = useData();

  // Filter pending or show all activities needing review
  const pendingActivities = activities.filter(a => a.status === "Pending");
  const listToRender = pendingActivities.length > 0 ? pendingActivities : activities.slice(0, 5);

  return (
    <div className="approval-table">
      <table>
        <thead>
          <tr>
            <th>Student</th>
            <th>Activity Title</th>
            <th>Category</th>
            <th>Date</th>
            <th>Status</th>
            <th>Action</th>
          </tr>
        </thead>
        <tbody>
          {listToRender.map((act) => (
            <tr key={act.id}>
              <td><strong>{act.studentName || act.student || "Alex Rivera"}</strong></td>
              <td>{act.title || act.activity}</td>
              <td>{act.category || "Hackathon"}</td>
              <td>{act.submittedDate || act.date || "2026-10-10"}</td>
              <td>
                <span className={`status ${(act.status || "Pending").toLowerCase()}`}>
                  {act.status || "Pending"}
                </span>
              </td>
              <td>
                <div className="action-buttons">
                  <button
                    className="approve-btn"
                    title="Approve Activity"
                    onClick={() => verifyActivity(act.id, "Approved", "Approved by Faculty verifier.")}
                  >
                    <FiCheck /> Approve
                  </button>
                  <button
                    className="reject-btn"
                    title="Reject Activity"
                    onClick={() => verifyActivity(act.id, "Rejected", "Documentation needs correction.")}
                  >
                    <FiX /> Reject
                  </button>
                </div>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default ActivityApprovalTable;