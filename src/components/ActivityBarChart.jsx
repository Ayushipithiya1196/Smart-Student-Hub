import React from "react";
import "../styles/ActivityBarChart.css";
import { useData } from "../context/DataContext";
import {
  ResponsiveContainer,
  BarChart,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
  Bar,
} from "recharts";

function ActivityBarChart() {
  const { activities } = useData();

  const statusMap = {
    Approved: activities.filter((a) => a.status === "Approved").length,
    Pending: activities.filter((a) => a.status === "Pending").length,
    Rejected: activities.filter((a) => a.status === "Rejected").length,
  };

  const catMap = {};
  activities.forEach((a) => {
    const key = (a.category || "Other").slice(0, 12);
    catMap[key] = (catMap[key] || 0) + 1;
  });

  const data =
    Object.keys(catMap).length > 0
      ? Object.entries(catMap).map(([name, activitiesCount]) => ({
          name,
          activities: activitiesCount,
        }))
      : Object.entries(statusMap).map(([name, activitiesCount]) => ({
          name,
          activities: activitiesCount,
        }));

  return (
    <div className="bar-card">
      <h2>Activities by Category</h2>

      <ResponsiveContainer width="100%" height={300}>
        <BarChart data={data}>
          <CartesianGrid strokeDasharray="3 3" />
          <XAxis dataKey="name" />
          <YAxis allowDecimals={false} />
          <Tooltip />
          <Bar dataKey="activities" fill="#3B82F6" radius={[8, 8, 0, 0]} />
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
}

export default ActivityBarChart;
