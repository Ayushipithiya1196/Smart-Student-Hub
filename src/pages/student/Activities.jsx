import React, { useState } from "react";
import DashboardLayout from "../../layouts/DashboardLayout";
import "../../styles/activities.css";

import ActivityToolbar from "../../components/ActivityToolbar";
import ActivityTable from "../../components/ActivityTable";
import AddActivityModal from "../../components/AddActivityModal";

function Activities() {

  const [isModalOpen, setIsModalOpen] = useState(false);

  return (
    <DashboardLayout>

      <div className="activities-header">

        <div>
          <h1>Activities</h1>
          <p>Manage your extracurricular and academic activities.</p>
        </div>

      </div>

      <ActivityToolbar
        onAdd={() => setIsModalOpen(true)}
      />

      <ActivityTable />

      <AddActivityModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
      />

    </DashboardLayout>
  );
}

export default Activities;