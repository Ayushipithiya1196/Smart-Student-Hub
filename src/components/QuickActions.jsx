import React from "react";
import "../styles/QuickActions.css";
import { useNavigate } from "react-router-dom";

import {
  FiUpload,
  FiPlusCircle,
  FiUser,
  FiFileText,
} from "react-icons/fi";

const QuickActions = () => {
  const navigate = useNavigate();

  const actions = [
    {
      title: "Upload Certificate",
      icon: <FiUpload />,
      path: "/certificates",
    },
    {
      title: "Add Activity",
      icon: <FiPlusCircle />,
      path: "/activities",
    },
    {
      title: "Edit Profile",
      icon: <FiUser />,
      path: "/profile",
    },
    {
      title: "View Portfolio",
      icon: <FiFileText />,
      path: "/portfolio",
    },
  ];

  return (
    <div className="quick-actions">
      <h2>Quick Actions</h2>

      <div className="action-grid">
        {actions.map((item, index) => (
          <button
            key={index}
            className="action-card"
            onClick={() => navigate(item.path)}
          >
            <div className="action-icon">
              {item.icon}
            </div>

            <span>{item.title}</span>
          </button>
        ))}
      </div>
    </div>
  );
};

export default QuickActions;