import React from "react";
import DashboardLayout from "../../layouts/DashboardLayout";
import "../../styles/certificateVerification.css";

import CertificateVerificationTable from "../../components/CertificateVerificationTable";

function CertificateVerification() {

  return (

    <DashboardLayout>

      <div className="page-header">

        <h1>Certificate Verification</h1>

        <p>
          Review uploaded certificates and verify their authenticity.
        </p>

      </div>

      <CertificateVerificationTable />

    </DashboardLayout>

  );

}

export default CertificateVerification;