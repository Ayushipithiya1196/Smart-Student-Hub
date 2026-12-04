import React from "react";
import "../styles/UserRoleTable.css";
import { useData } from "../context/DataContext";
import { FiEdit, FiShield } from "react-icons/fi";

function UserRoleTable({ searchTerm = "", roleFilter = "All" }) {
  const { users, toggleUserStatus, updateUserAdmin } = useData();

  const q = searchTerm.toLowerCase();
  const filteredUsers = users.filter((u) => {
    const matchesSearch =
      !q ||
      (u.fullName || u.name || "").toLowerCase().includes(q) ||
      (u.email || "").toLowerCase().includes(q);
    const matchesRole = roleFilter === "All" || u.role === roleFilter;
    return matchesSearch && matchesRole;
  });

  const handleRoleToggle = (user) => {
    const roles = ["student", "faculty", "admin"];
    const nextRole = roles[(roles.indexOf(user.role) + 1) % roles.length];
    updateUserAdmin(user.id || user._id, { role: nextRole });
  };

  return (
    <div className="management-table">
      <table>
        <thead>
          <tr>
            <th>Name</th>
            <th>Email</th>
            <th>Role</th>
            <th>Status</th>
            <th>Action</th>
          </tr>
        </thead>
        <tbody>
          {filteredUsers.map((user) => (
            <tr key={user.id || user._id}>
              <td><strong>{user.fullName || user.name}</strong></td>
              <td>{user.email}</td>
              <td>
                <span
                  style={{
                    padding: "4px 10px",
                    borderRadius: "14px",
                    fontSize: "12px",
                    fontWeight: "600",
                    background: user.role === "admin" ? "#F3E8FF" : user.role === "faculty" ? "#E0F2FE" : "#DCFCE7",
                    color: user.role === "admin" ? "#7E22CE" : user.role === "faculty" ? "#0369A1" : "#15803D",
                    cursor: "pointer"
                  }}
                  title="Click to cycle role (Student -> Faculty -> Admin)"
                  onClick={() => handleRoleToggle(user)}
                >
                  <FiShield style={{ verticalAlign: "-2px", marginRight: "4px" }} />
                  {user.role ? (user.role.charAt(0).toUpperCase() + user.role.slice(1)) : "Student"}
                </span>
              </td>
              <td>
                <span
                  className={`status ${(user.status || "Active").toLowerCase()}`}
                  style={{ cursor: "pointer" }}
                  onClick={() => toggleUserStatus(user.id || user._id)}
                  title="Click to toggle Active/Inactive"
                >
                  {user.status || "Active"}
                </span>
              </td>
              <td>
                <div className="action-buttons">
                  <button
                    className="edit-btn"
                    title="Change User Role"
                    onClick={() => handleRoleToggle(user)}
                  >
                    <FiEdit />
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

export default UserRoleTable;
