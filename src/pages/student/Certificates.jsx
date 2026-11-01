import React, { useState } from "react";
import DashboardLayout from "../../layouts/DashboardLayout";
import "../../styles/certificates.css";
import { useData } from "../../context/DataContext";

import CertificateToolbar from "../../components/CertificateToolbar";
import CertificateCard from "../../components/CertificateCard";
import UploadCertificateModal from "../../components/UploadCertificateModal";

function Certificates() {
  const [open, setOpen] = useState(false);
  const { certificates, deleteCertificate } = useData();

  return (
    <DashboardLayout>
      <div className="certificate-header">
        <div>
          <h1>Certificates ({certificates.length})</h1>
          <p>Manage all your academic, professional, and extracurricular certificates.</p>
        </div>
      </div>

      <CertificateToolbar
        onUpload={() => setOpen(true)}
      />

      <div className="certificate-grid">
        {certificates.map((cert) => (
          <CertificateCard
            key={cert.id}
            title={cert.title}
            organization={cert.issuer || cert.organization || "Accredited Body"}
            date={cert.issueDate || cert.date || "2026"}
            onDelete={() => {
              if (window.confirm(`Delete certificate "${cert.title}"?`)) {
                deleteCertificate(cert.id);
              }
            }}
          />
        ))}
      </div>

      <UploadCertificateModal
        isOpen={open}
        onClose={() => setOpen(false)}
      />
    </DashboardLayout>
  );
}

export default Certificates;