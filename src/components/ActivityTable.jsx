import React from "react";
import "../styles/ActivityTable.css";

import {
  FiEdit,
  FiEye,
  FiTrash2,
} from "react-icons/fi";

const activities = [
  {
    id: 1,
    title: "React Workshop",
    category: "Workshop",
    date: "12 Jul 2026",
    status: "Approved",
  },
  {
    id: 2,
    title: "Hackathon",
    category: "Competition",
    date: "20 Jun 2026",
    status: "Pending",
  },
  {
    id: 3,
    title: "AI Seminar",
    category: "Seminar",
    date: "05 Jun 2026",
    status: "Rejected",
  },
  {
    id: 4,
    title: "Python Bootcamp",
    category: "Training",
    date: "15 May 2026",
    status: "Approved",
  },
];

function ActivityTable() {
  return (
    <div className="table-card">

      <table>

        <thead>

          <tr>
            <th>Activity</th>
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

              <td>{activity.title}</td>

              <td>{activity.category}</td>

              <td>{activity.date}</td>

              <td>

                <span
                  className={`status ${activity.status.toLowerCase()}`}
                >
                  {activity.status}
                </span>

              </td>

              <td>

                <button className="view-btn">

                  <FiEye />

                  View

                </button>

              </td>

              <td>

                <button className="icon-btn">

                  <FiEdit />

                </button>

                <button className="icon-btn delete">

                  <FiTrash2 />

                </button>

              </td>

            </tr>

          ))}

        </tbody>

      </table>

    </div>
  );
}

export default ActivityTable;