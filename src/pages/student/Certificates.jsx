import { useState } from "react";
import DashboardLayout from "../../layouts/DashboardLayout";
import "../../styles/certificates.css";
import { useData } from "../../context/DataContext";
import { useAuth } from "../../context/AuthContext";
import { generateStudentPortfolioPDF } from "../../utils/pdfGenerator";

import CertificateToolbar from "../../components/CertificateToolbar";
import CertificateCard from "../../components/CertificateCard";
import {
  resolveCertificateUrl,
  isImageCertificate,
  isPdfCertificate,
} from "../../utils/certificateUtils";
import UploadCertificateModal from "../../components/UploadCertificateModal";
import { X, Download, ExternalLink, FileText, Award } from "lucide-react";

function Certificates() {
  const [open, setOpen] = useState(false);
  const [searchTerm, setSearchTerm] = useState("");
  const [statusFilter, setStatusFilter] = useState("All");
  const [previewCert, setPreviewCert] = useState(null);
  const { certificates, deleteCertificate, activities, showToast } = useData();
  const { user } = useAuth();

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

  const handleDownload = (cert) => {
    const url = resolveCertificateUrl(cert.fileUrl);
    if (url) {
      const a = document.createElement("a");
      a.href = url;
      a.download = cert.fileName || `${(cert.title || "certificate").replace(/\s+/g, "_")}.pdf`;
      a.target = "_blank";
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
      showToast(`Downloading ${cert.fileName || cert.title}...`, "success");
      return;
    }

    // Fallback for seeded demo certificates without an uploaded binary file
    generateStudentPortfolioPDF(
      user || { fullName: "Student", studentId: "CS2022045", department: "Computer Science" },
      activities.filter((a) => a.status === "Approved"),
      [cert]
    );
    showToast(`Generated credential PDF for "${cert.title}"`, "success");
  };

  const previewUrl = previewCert ? resolveCertificateUrl(previewCert.fileUrl) : "";
  const previewIsImage = previewCert
    ? Boolean(previewUrl && isImageCertificate(previewUrl, previewCert.fileName, previewCert.mimeType))
    : false;
  const previewIsPdf = previewCert
    ? Boolean(previewUrl && isPdfCertificate(previewUrl, previewCert.fileName, previewCert.mimeType))
    : false;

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
              fileUrl={cert.fileUrl}
              fileName={cert.fileName}
              fileSize={cert.fileSize}
              mimeType={cert.mimeType}
              verificationStatus={cert.verificationStatus}
              onPreview={() => setPreviewCert(cert)}
              onDownload={() => handleDownload(cert)}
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

      {/* Document Preview Modal */}
      {previewCert && (
        <div
          className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-sm flex items-center justify-center p-4"
          onClick={() => setPreviewCert(null)}
        >
          <div
            className="bg-white rounded-3xl shadow-2xl border border-slate-200 max-w-3xl w-full overflow-hidden flex flex-col max-h-[90vh]"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="px-6 py-4 border-b border-slate-100 flex items-center justify-between gap-4">
              <div className="min-w-0">
                <h3 className="text-base font-bold text-slate-900 truncate">{previewCert.title}</h3>
                <p className="text-xs text-slate-500">
                  {previewCert.issuer || previewCert.organization} • {previewCert.issueDate || previewCert.date} •{" "}
                  {previewCert.fileName || "Document"}
                </p>
              </div>
              <button
                type="button"
                onClick={() => setPreviewCert(null)}
                className="p-2 rounded-xl text-slate-400 hover:text-slate-700 hover:bg-slate-100 cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="p-6 bg-slate-50 flex-1 overflow-auto flex items-center justify-center min-h-[320px]">
              {previewIsImage ? (
                <img
                  src={previewUrl}
                  alt={previewCert.title}
                  className="max-h-[60vh] max-w-full rounded-xl shadow-md object-contain bg-white"
                />
              ) : previewIsPdf ? (
                <iframe
                  src={previewUrl}
                  title={previewCert.title}
                  className="w-full h-[60vh] rounded-xl border border-slate-200 bg-white"
                />
              ) : (
                <div className="text-center space-y-3 max-w-md bg-white p-8 rounded-2xl border border-slate-200 shadow-sm">
                  <div className="w-14 h-14 mx-auto rounded-2xl bg-blue-50 text-blue-600 flex items-center justify-center">
                    {previewCert.fileName?.toLowerCase().endsWith(".pdf") ? (
                      <FileText className="w-7 h-7" />
                    ) : (
                      <Award className="w-7 h-7" />
                    )}
                  </div>
                  <h4 className="text-sm font-bold text-slate-900">{previewCert.title}</h4>
                  <p className="text-xs text-slate-500">
                    Issued by <strong>{previewCert.issuer || previewCert.organization}</strong> on{" "}
                    {previewCert.issueDate || previewCert.date}.
                  </p>
                  <p className="text-[11px] text-slate-400">
                    {previewUrl
                      ? "Preview not supported in inline viewer — open or download the file below."
                      : "This is a seeded sample record without an attached binary file. Upload a PDF, PNG, or JPG file to preview it directly."}
                  </p>
                </div>
              )}
            </div>

            <div className="px-6 py-4 border-t border-slate-100 bg-white flex items-center justify-end gap-3">
              {previewUrl && (
                <a
                  href={previewUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="px-4 py-2 bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-bold rounded-xl inline-flex items-center gap-2"
                >
                  <ExternalLink className="w-4 h-4" /> Open in New Tab
                </a>
              )}
              <button
                type="button"
                onClick={() => handleDownload(previewCert)}
                className="px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white text-xs font-bold rounded-xl inline-flex items-center gap-2 cursor-pointer"
              >
                <Download className="w-4 h-4" /> Download
              </button>
            </div>
          </div>
        </div>
      )}
    </DashboardLayout>
  );
}

export default Certificates;
