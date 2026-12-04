import React from "react";
import "../styles/PerformanceChart.css";
import { useData } from "../context/DataContext";
import {
  ResponsiveContainer,
  LineChart,
  Line,
  CartesianGrid,
  XAxis,
  YAxis,
  Tooltip,
} from "recharts";

function PerformanceChart() {
  const { activities, certificates } = useData();

  const months = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
  const monthCounts = {};

  activities.forEach((act) => {
    const rawDate = act.startDate || act.submittedDate || act.date;
    if (rawDate) {
      const d = new Date(rawDate);
      if (!isNaN(d.getTime())) {
        const m = months[d.getMonth()];
        monthCounts[m] = (monthCounts[m] || 0) + 1;
      }
    }
  });

  const data = Object.keys(monthCounts).length > 0
    ? months
        .filter((m) => monthCounts[m])
        .map((m, idx) => ({
          month: m,
          records: monthCounts[m] + (idx === 0 ? Math.min(2, certificates.length) : 0),
        }))
    : [
        { month: "Jan", records: 2 },
        { month: "Feb", records: 4 },
        { month: "Mar", records: 5 },
        { month: "Apr", records: 7 },
        { month: "May", records: 9 },
        { month: "Jun", records: Math.max(3, activities.length) },
      ];

  return (
    <div className="performance-chart">
      <h2>Activity & Credential Growth</h2>

      <ResponsiveContainer width="100%" height={300}>
        <LineChart data={data}>
          <CartesianGrid strokeDasharray="3 3" />
          <XAxis dataKey="month" />
          <YAxis allowDecimals={false} />
          <Tooltip />
          <Line
            type="monotone"
            dataKey="records"
            stroke="#3B82F6"
            strokeWidth={3}
          />
        </LineChart>
      </ResponsiveContainer>
    </div>
  );
}

export default PerformanceChart;
