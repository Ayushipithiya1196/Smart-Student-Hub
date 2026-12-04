import React, { useState } from "react";
import DashboardLayout from "../../layouts/DashboardLayout";
import "../../styles/activities.css";

import ActivityToolbar from "../../components/ActivityToolbar";
import ActivityTable from "../../components/ActivityTable";
import AddActivityModal from "../../components/AddActivityModal";

function Activities() {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingActivity, setEditingActivity] = useState(null);
  const [searchTerm, setSearchTerm] = useState("");
  const [statusFilter, setStatusFilter] = useState("All");
  const [categoryFilter, setCategoryFilter] = useState("All");

  const handleOpenAdd = () => {
    setEditingActivity(null);
    setIsModalOpen(true);
  };

  const handleOpenEdit = (activity) => {
    setEditingActivity(activity);
    setIsModalOpen(true);
  };

  return (
    <DashboardLayout>
      <div className="activities-header">
        <div>
          <h1>Activity Tracker</h1>
          <p>Document workshops, conferences, MOOCs, internships, volunteering, and competitions for faculty verification.</p>
        </div>
      </div>

      <ActivityToolbar
        onAdd={handleOpenAdd}
        searchTerm={searchTerm}
        onSearchChange={setSearchTerm}
        statusFilter={statusFilter}
        onStatusChange={setStatusFilter}
        categoryFilter={categoryFilter}
        onCategoryChange={setCategoryFilter}
      />

      <ActivityTable
        searchTerm={searchTerm}
        statusFilter={statusFilter}
        categoryFilter={categoryFilter}
        onEditOrResubmit={handleOpenEdit}
      />

      <AddActivityModal
        isOpen={isModalOpen}
        onClose={() => {
          setIsModalOpen(false);
          setEditingActivity(null);
        }}
        editingActivity={editingActivity}
      />
    </DashboardLayout>
  );
}

export default Activities;
