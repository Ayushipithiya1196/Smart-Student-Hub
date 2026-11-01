import React from "react";
import "../styles/navbar.css";
import { useAuth } from "../context/AuthContext";
import { FiBell, FiSearch, FiUser } from "react-icons/fi";

function Navbar() {
  const { user } = useAuth();

  const displayName = user?.fullName || user?.name || "Guest User";
  const displayRole = user?.role
    ? user.role.charAt(0).toUpperCase() + user.role.slice(1)
    : "Member";

  return (
    <nav className="navbar">
      <div className="search-box">
        <FiSearch />
        <input type="text" placeholder="Search..." />
      </div>

      <div className="nav-right">
        <button className="icon-btn">
          <FiBell />
        </button>

        <div className="profile">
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