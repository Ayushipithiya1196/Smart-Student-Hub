import React from "react";
import "../styles/NotificationCard.css";
import { useData } from "../context/DataContext";
import {
  FiCalendar,
  FiCheckCircle,
  FiBell,
  FiInfo,
  FiAlertTriangle
} from "react-icons/fi";

const getNotificationIcon = (type) => {
  switch (type) {
    case "success":
      return <FiCheckCircle />;
    case "warning":
    case "error":
      return <FiAlertTriangle />;
    case "calendar":
      return <FiCalendar />;
    default:
      return <FiInfo />;
  }
};

const NotificationCard = () => {
  const { notifications, markAllNotificationsRead } = useData();

  const displayList = notifications && notifications.length > 0 ? notifications.slice(0, 4) : [
    {
      id: "n-1",
      title: "Certificate Approved 🎉",
      message: "Your React & Cloud Certificate was verified by Dr. Robert Chen.",
      date: "Just now",
      type: "success"
    },
    {
      id: "n-2",
      title: "New Verification Request 📩",
      message: "SIH 2025 Submission submitted for faculty review.",
      date: "1 hour ago",
      type: "info"
    },
    {
      id: "n-3",
      title: "Academic Deadline Alert ⏰",
      message: "Submit 7th Semester Activity Records before Nov 15.",
      date: "Yesterday",
      type: "warning"
    }
  ];

  return (
    <div className="notification-card">
      <div className="notification-header">
        <h2>
          <FiBell />
          Notifications
        </h2>
        <span style={{ cursor: "pointer" }} onClick={markAllNotificationsRead}>
          Mark all read
        </span>
      </div>

      {displayList.map((item, index) => (
        <div className="notification-item" key={item.id || index}>
          <div className="notification-icon">
            {getNotificationIcon(item.type)}
          </div>
          <div className="notification-content">
            <h4>{item.title}</h4>
            <p>{item.message}</p>
            <small>{item.date || item.time || "Recently"}</small>
          </div>
        </div>
      ))}
    </div>
  );
};

export default NotificationCard;