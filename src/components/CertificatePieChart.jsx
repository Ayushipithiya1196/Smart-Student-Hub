import React from "react";
import "../styles/CertificatePieChart.css";
import { useData } from "../context/DataContext";
import {
  PieChart,
  Pie,
  Cell,
  Tooltip,
  ResponsiveContainer,
  Legend,
} from "recharts";

const COLORS = ["#3B82F6", "#60A5FA", "#8B5CF6", "#10B981", "#F59E0B", "#EC4899"];

function CertificatePieChart() {
  const { activities, certificates } = useData();

  const categoryMap = {};
  activities.forEach((a) => {
    const cat = a.category || "Other";
    categoryMap[cat] = (categoryMap[cat] || 0) + 1;
  });

  if (Object.keys(categoryMap).length === 0) {
    certificates.forEach((c) => {
      const cat = c.category || "Certification";
      categoryMap[cat] = (categoryMap[cat] || 0) + 1;
    });
  }

  const data = Object.entries(categoryMap)
    .map(([name, value]) => ({ name, value }))
    .slice(0, 6);

  return (
    <div className="pie-card">
      <h2>Category Distribution</h2>

      <ResponsiveContainer width="100%" height={300}>
        <PieChart>
          <Pie
            data={data}
            cx="50%"
            cy="50%"
            outerRadius={88}
            dataKey="value"
            label
          >
            {data.map((entry, index) => (
              <Cell key={entry.name} fill={COLORS[index % COLORS.length]} />
            ))}
          </Pie>
          <Tooltip />
          <Legend />
        </PieChart>
      </ResponsiveContainer>
    </div>
  );
}

export default CertificatePieChart;
