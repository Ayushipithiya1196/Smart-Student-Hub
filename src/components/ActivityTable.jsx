import React from "react";
import "../styles/ActivityTable.css";
import { useData } from "../context/DataContext";
import {
  FiEdit,
  FiEye,
  FiTrash2,
} from "react-icons/fi";

function ActivityTable() {
  const { activities, deleteActivity } = useData();

  return (
    <div className="table-card">
      <table>
        <thead>
          <tr>
            <th>Activity Title</th>
            <th>Category</th>
            <th>Date</th>
            <th>Status</th>
            <th>Certificate</th>
            <th>Action</th>
          </tr>
        </thead>
        <tbody>
          {activities.map((activity) => (
            <tr key={activity.id}>
              <td><strong>{activity.title}</strong></td>
              <td>{activity.category}</td>
              <td>{activity.date || activity.submittedDate || "2026-10-10"}</td>
              <td>
                <span
                  className={`status ${(activity.status || "Pending").toLowerCase()}`}
                >
                  {activity.status}
                </span>
              </td>
              <td>
                <button
                  type="button"
                  className="view-btn"
                  onClick={() => alert(`Certificate verification document: ${activity.certificateName || "Verified Digital Credential"}`)}
                >
                  <FiEye /> View
                </button>
              </td>
              <td>
                <div className="action-buttons">
                  <button
                    type="button"
                    className="icon-btn delete"
                    title="Delete Activity"
                    onClick={() => {
                      if (window.confirm(`Delete activity "${activity.title}"?`)) {
                        deleteActivity(activity.id);
                      }
                    }}
                  >
                    <FiTrash2 />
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

export default ActivityTable;