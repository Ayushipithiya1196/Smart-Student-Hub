import React from "react";
import "../styles/navbar.css";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import { useData } from "../context/DataContext";
import { FiBell, FiSearch, FiUser } from "react-icons/fi";

function Navbar() {
  const { user } = useAuth();
  const { notifications } = useData();
  const navigate = useNavigate();

  const displayName = user?.fullName || user?.name || "Guest User";
  const displayRole = user?.role
    ? user.role.charAt(0).toUpperCase() + user.role.slice(1)
    : "Member";

  const unreadCount = notifications.filter((n) => !n.read).length;

  const handleBellClick = () => {
    if (user?.role === "faculty") {
      navigate("/faculty-notifications");
    } else if (user?.role === "admin") {
      navigate("/admin-reports");
    } else {
      navigate("/notifications");
    }
  };

  return (
    <nav className="navbar">
      <div className="search-box">
        <FiSearch />
        <input
          type="text"
          placeholder="Quick jump (e.g. activities, portfolio, reports)..."
          onKeyDown={(e) => {
            if (e.key === "Enter") {
              const q = e.target.value.trim().toLowerCase();
              if (q.includes("act")) navigate(user?.role === "faculty" ? "/activity-approval" : "/activities");
              else if (q.includes("cert")) navigate(user?.role === "faculty" ? "/certificate-verification" : "/certificates");
              else if (q.includes("port")) navigate("/portfolio");
              else if (q.includes("opp")) navigate(user?.role === "admin" ? "/admin-opportunities" : "/opportunities");
              else if (q.includes("rep")) navigate(user?.role === "faculty" ? "/faculty-reports" : "/admin-reports");
              else if (q.includes("int") || q.includes("lms") || q.includes("erp")) navigate("/admin-integrations");
            }
          }}
        />
      </div>

      <div className="nav-right">
        <button
          className="icon-btn"
          onClick={handleBellClick}
          title="View Notifications"
          style={{ position: "relative" }}
        >
          <FiBell />
          {unreadCount > 0 && (
            <span
              style={{
                position: "absolute",
                top: "-4px",
                right: "-4px",
                background: "#EF4444",
                color: "#fff",
                fontSize: "10px",
                fontWeight: 700,
                borderRadius: "999px",
                minWidth: "16px",
                height: "16px",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                padding: "0 4px",
              }}
            >
              {unreadCount > 9 ? "9+" : unreadCount}
            </span>
          )}
        </button>

        <div
          className="profile"
          style={{ cursor: "pointer" }}
          onClick={() => navigate(user?.role === "student" ? "/profile" : user?.role === "faculty" ? "/faculty-settings" : "/system-settings")}
        >
          <div className="profile-img" style={{ overflow: "hidden", display: "flex", alignItems: "center", justifyContent: "center" }}>
            {user?.avatar ? (
              <img
                src={user.avatar}
                alt={displayName}
                style={{ width: "100%", height: "100%", borderRadius: "50%", objectFit: "cover" }}
              />
            ) : (
              <FiUser />
            )}
          </div>

          <div>
            <h4>{displayName}</h4>
            <p>{displayRole}</p>
          </div>
        </div>
      </div>
    </nav>
  );
}

export default Navbar;
