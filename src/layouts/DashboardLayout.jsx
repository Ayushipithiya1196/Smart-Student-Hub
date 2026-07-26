import React from "react";
import Navbar from "../components/Navbar";
import Sidebar from "../components/Sidebar";
import "../styles/dashboardLayout.css";

const DashboardLayout = ({ children }) => {
  return (
    <div className="layout">

      <Sidebar />

      <div className="main-content">

        <Navbar />

        <div className="page-content">

          {children}

        </div>

      </div>

    </div>
  );
};

export default DashboardLayout;