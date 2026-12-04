import React, { useState } from "react";
import DashboardLayout from "../../layouts/DashboardLayout";
import "../../styles/certificates.css";
import { useData } from "../../context/DataContext";

import CertificateToolbar from "../../components/CertificateToolbar";
import CertificateCard from "../../components/CertificateCard";
import UploadCertificateModal from "../../components/UploadCertificateModal";

function Certificates() {
  const [open, setOpen] = useState(false);
  const [searchTerm, setSearchTerm] = useState("");
  const [statusFilter, setStatusFilter] = useState("All");
  const { certificates, deleteCertificate } = useData();

  const filteredCerts = certificates.filter((cert) => {
    const q = searchTerm.toLowerCase();
    const matchesSearch =
      !q ||
      (cert.title || "").toLowerCase().includes(q) ||
      (cert.issuer || cert.organization || "").toLowerCase().includes(q);
    const status = cert.verificationStatus || "Verified";
    const matchesStatus = statusFilter === "All" || status === statusFilter;
    return matchesSearch && matchesStatus;
  });

  return (
    <DashboardLayout>
      <div className="certificate-header">
        <div>
          <h1>Certificates ({filteredCerts.length})</h1>
          <p>Manage all your academic, professional, and extracurricular certificates.</p>
        </div>
      </div>

      <CertificateToolbar
        onUpload={() => setOpen(true)}
        searchTerm={searchTerm}
        onSearchChange={setSearchTerm}
        statusFilter={statusFilter}
        onStatusChange={setStatusFilter}
      />

      <div className="certificate-grid">
        {filteredCerts.length === 0 ? (
          <p style={{ color: "#64748B", fontSize: "14px" }}>No matching certificates found.</p>
        ) : (
          filteredCerts.map((cert) => (
            <CertificateCard
              key={cert.id || cert._id}
              title={cert.title}
              organization={`${cert.issuer || cert.organization || "Accredited Body"} • ${cert.verificationStatus || "Verified"}`}
              date={cert.issueDate || cert.date || "2026"}
              onDelete={() => {
                if (window.confirm(`Delete certificate "${cert.title}"?`)) {
                  deleteCertificate(cert.id || cert._id);
                }
              }}
            />
          ))
        )}
      </div>

      <UploadCertificateModal
        isOpen={open}
        onClose={() => setOpen(false)}
      />
    </DashboardLayout>
  );
}

export default Certificates;
