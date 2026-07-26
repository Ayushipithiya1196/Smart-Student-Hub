import React from "react";
import "../styles/CertificatePieChart.css";

import {
  PieChart,
  Pie,
  Cell,
  Tooltip,
  ResponsiveContainer,
} from "recharts";

const data = [
  { name: "Technical", value: 12 },
  { name: "Workshops", value: 8 },
  { name: "Sports", value: 5 },
  { name: "Others", value: 3 },
];

const COLORS = [
  "#3B82F6",
  "#60A5FA",
  "#8B5CF6",
  "#10B981",
];

function CertificatePieChart() {
  return (
    <div className="pie-card">
      <h2>Certificate Distribution</h2>

      <ResponsiveContainer width="100%" height={300}>
        <PieChart>
          <Pie
            data={data}
            cx="50%"
            cy="50%"
            outerRadius={90}
            dataKey="value"
            label
          >
            {data.map((entry, index) => (
              <Cell
                key={index}
                fill={COLORS[index]}
              />
            ))}
          </Pie>

          <Tooltip />
        </PieChart>
      </ResponsiveContainer>
    </div>
  );
}

export default CertificatePieChart;