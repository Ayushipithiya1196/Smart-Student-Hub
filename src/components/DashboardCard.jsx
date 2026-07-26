import React from "react";
import "../styles/DashboardCard.css";

const DashboardCard = ({
  title,
  value,
  icon,
  color,
  growth,
}) => {
  return (
    <div className="dashboard-card">

      <div
        className="card-icon"
        style={{ background: color }}
      >
        {icon}
      </div>

      <div className="card-content">

        <h4>{title}</h4>

        <h2>{value}</h2>

        <span>{growth}</span>

      </div>

    </div>
  );
};

export default DashboardCard;