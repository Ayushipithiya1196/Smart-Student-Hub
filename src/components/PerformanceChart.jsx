import React from "react";
import "../styles/PerformanceChart.css";

import {
  ResponsiveContainer,
  LineChart,
  Line,
  CartesianGrid,
  XAxis,
  YAxis,
  Tooltip,
} from "recharts";

const data = [
  { month: "Jan", certificates: 2 },
  { month: "Feb", certificates: 4 },
  { month: "Mar", certificates: 5 },
  { month: "Apr", certificates: 8 },
  { month: "May", certificates: 10 },
  { month: "Jun", certificates: 12 },
];

function PerformanceChart() {
  return (
    <div className="performance-chart">

      <h2>Performance Overview</h2>

      <ResponsiveContainer width="100%" height={320}>

        <LineChart data={data}>

          <CartesianGrid strokeDasharray="3 3" />

          <XAxis dataKey="month" />

          <YAxis />

          <Tooltip />

          <Line
            type="monotone"
            dataKey="certificates"
            stroke="#3B82F6"
            strokeWidth={3}
          />

        </LineChart>

      </ResponsiveContainer>

    </div>
  );
}

export default PerformanceChart;