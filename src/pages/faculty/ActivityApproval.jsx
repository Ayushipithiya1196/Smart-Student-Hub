import React from "react";
import DashboardLayout from "../../layouts/DashboardLayout";
import "../../styles/ActivityApproval.css";

import ActivityApprovalTable from "../../components/ActivityApprovalTable";

function ActivityApproval() {

  return (

    <DashboardLayout>

      <div className="page-header">

        <h1>Activity Approval</h1>

        <p>
          Review and approve student activity requests.
        </p>

      </div>

      <ActivityApprovalTable />

    </DashboardLayout>

  );

}

export default ActivityApproval;