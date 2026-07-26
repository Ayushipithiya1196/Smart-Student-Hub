import React, { useState } from "react";
import DashboardLayout from "../../layouts/DashboardLayout";
import "../../styles/certificates.css";

import CertificateToolbar from "../../components/CertificateToolbar";
import CertificateCard from "../../components/CertificateCard";
import UploadCertificateModal from "../../components/UploadCertificateModal";

function Certificates() {

  const [open, setOpen] = useState(false);

  return (
    <DashboardLayout>

      <div className="certificate-header">

        <div>
          <h1>Certificates</h1>
          <p>Manage all your academic and extracurricular certificates.</p>
        </div>

      </div>

      <CertificateToolbar
        onUpload={() => setOpen(true)}
      />

      <div className="certificate-grid">

        <CertificateCard
          title="React Workshop"
          organization="Coursera"
          date="12 Jul 2026"
        />

        <CertificateCard
          title="AI Bootcamp"
          organization="Microsoft"
          date="18 Jun 2026"
        />

        <CertificateCard
          title="Hackathon Winner"
          organization="IEEE"
          date="02 May 2026"
        />

        <CertificateCard
          title="Python Course"
          organization="Udemy"
          date="20 Apr 2026"
        />

      </div>

      <UploadCertificateModal
        isOpen={open}
        onClose={() => setOpen(false)}
      />

    </DashboardLayout>
  );
}

export default Certificates;