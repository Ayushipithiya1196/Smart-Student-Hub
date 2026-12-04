import React from "react";
import Navbar from "../components/Navbar";
import Sidebar from "../components/Sidebar";
import AIAgentWidget from "../components/AIAgentWidget";
import { useData } from "../context/DataContext";
import "../styles/dashboardLayout.css";

const DashboardLayout = ({ children }) => {
  const { toast } = useData();

  const toastColors = {
    success: { bg: "#ECFDF5", border: "#10B981", text: "#065F46" },
    error: { bg: "#FEF2F2", border: "#EF4444", text: "#991B1B" },
    warning: { bg: "#FFFBEB", border: "#F59E0B", text: "#92400E" },
    info: { bg: "#EFF6FF", border: "#3B82F6", text: "#1E40AF" },
  };

  const activeStyle = toast ? toastColors[toast.type] || toastColors.info : null;

  return (
    <div className="layout">
      <Sidebar />

      <div className="main-content">
        <Navbar />

        {toast && activeStyle && (
          <div
            style={{
              position: "fixed",
              top: "20px",
              right: "24px",
              zIndex: 9999,
              background: activeStyle.bg,
              color: activeStyle.text,
              border: `1px solid ${activeStyle.border}`,
              padding: "12px 18px",
              borderRadius: "12px",
              fontSize: "13px",
              fontWeight: 600,
              boxShadow: "0 10px 25px rgba(15, 23, 42, 0.12)",
              maxWidth: "380px",
            }}
          >
            {toast.message}
          </div>
        )}

        <div className="page-content">{children}</div>
      </div>

      <AIAgentWidget />
    </div>
  );
};

export default DashboardLayout;
