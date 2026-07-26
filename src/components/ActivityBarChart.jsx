import React from "react";
import "../styles/ActivityBarChart.css";

import {
  ResponsiveContainer,
  BarChart,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
  Bar,
} from "recharts";

const data = [
  { month: "Jan", activities: 2 },
  { month: "Feb", activities: 4 },
  { month: "Mar", activities: 5 },
  { month: "Apr", activities: 7 },
  { month: "May", activities: 9 },
  { month: "Jun", activities: 11 },
];

function ActivityBarChart() {
  return (
    <div className="bar-card">

      <h2>Monthly Activities</h2>

      <ResponsiveContainer width="100%" height={300}>
        <BarChart data={data}>
          <CartesianGrid strokeDasharray="3 3" />
          <XAxis dataKey="month" />
          <YAxis />
          <Tooltip />
          <Bar
            dataKey="activities"
            fill="#3B82F6"
            radius={[8,8,0,0]}
          />
        </BarChart>
      </ResponsiveContainer>

    </div>
  );
}

export default ActivityBarChart;