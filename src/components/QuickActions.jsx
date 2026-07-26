import React from "react";
import "../styles/QuickActions.css";

import {
  FiUpload,
  FiPlusCircle,
  FiUser,
  FiFileText,
} from "react-icons/fi";

const actions = [
  {
    title: "Upload Certificate",
    icon: <FiUpload />,
  },
  {
    title: "Add Activity",
    icon: <FiPlusCircle />,
  },
  {
    title: "Edit Profile",
    icon: <FiUser />,
  },
  {
    title: "View Portfolio",
    icon: <FiFileText />,
  },
];

const QuickActions = () => {
  return (
    <div className="quick-actions">

      <h2>Quick Actions</h2>

      <div className="action-grid">

        {actions.map((item, index) => (

          <button
            key={index}
            className="action-card"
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