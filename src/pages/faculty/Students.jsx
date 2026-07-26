import React from "react";
import DashboardLayout from "../../layouts/DashboardLayout";
import "../../styles/students.css";

import StudentTable from "../../components/StudentTable";
import StudentToolbar from "../../components/StudentToolbar";

function Students() {

    return (

        <DashboardLayout>

            <div className="page-header">

                <h1>Students</h1>

                <p>
                    View and manage all students.
                </p>

            </div>

            <StudentToolbar />

            <StudentTable />

        </DashboardLayout>

    );

}

export default Students;