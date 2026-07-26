import React from "react";
import "../styles/NotificationCard.css";

import {
  FiAward,
  FiCalendar,
  FiCheckCircle,
  FiBell,
} from "react-icons/fi";

const notifications = [
  {
    icon: <FiAward />,
    title: "Certificate Approved",
    message: "Your React Certificate has been verified.",
    time: "5 min ago",
  },
  {
    icon: <FiCalendar />,
    title: "Workshop Tomorrow",
    message: "AI Workshop starts at 10:00 AM.",
    time: "1 hour ago",
  },
  {
    icon: <FiCheckCircle />,
    title: "Activity Verified",
    message: "Community Service activity approved.",
    time: "Yesterday",
  },
];

const NotificationCard = () => {
  return (
    <div className="notification-card">

      <div className="notification-header">

        <h2>
          <FiBell />
          Notifications
        </h2>

        <span>View All</span>

      </div>

      {notifications.map((item, index) => (

        <div
          className="notification-item"
          key={index}
        >

          <div className="notification-icon">

            {item.icon}

          </div>

          <div className="notification-content">

            <h4>{item.title}</h4>

            <p>{item.message}</p>

            <small>{item.time}</small>

          </div>

        </div>

      ))}

    </div>
  );
};

export default NotificationCard;