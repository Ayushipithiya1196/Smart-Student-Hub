import React, { useState } from "react";
import "../styles/CertificateVerificationTable.css";
import { useData } from "../context/DataContext";
import { FiEye, FiCheck, FiX } from "react-icons/fi";

const INITIAL_CERT_QUEUE = [
  {
    id: 1,
    student: "Alex Rivera",
    studentId: "CS2022045",
    certificate: "AWS Certified Solutions Architect",
    organization: "Amazon Web Services (AWS)",
    date: "2025-01-15",
    status: "Pending"
  },
  {
    id: 2,
    student: "Priya Sharma",
    studentId: "CS2022089",
    certificate: "Google Summer of Code UI Contributor",
    organization: "Google Open Source",
    date: "2024-08-20",
    status: "Pending"
  },
  {
    id: 3,
    student: "Rahul Patel",
    studentId: "IT2023012",
    certificate: "Smart India Hackathon 2025 Winner",
    organization: "Ministry of Education & AICTE",
    date: "2025-02-12",
    status: "Pending"
  }
];

function CertificateVerificationTable() {
  const { certificates, showToast } = useData();

  const [queue, setQueue] = useState(() => {
    const saved = localStorage.getItem("ssh_cert_queue");
    if (saved) {
      try { return JSON.parse(saved); } catch {}
    }
    return INITIAL_CERT_QUEUE;
  });

  const handleVerify = (id, certName, studentName) => {
    const updated = queue.map((c) => c.id === id ? { ...c, status: "Verified" } : c);
    setQueue(updated);
    localStorage.setItem("ssh_cert_queue", JSON.stringify(updated));
    showToast(`Certificate "${certName}" verified for ${studentName}!`, "success");
  };

  const handleReject = (id, certName, studentName) => {
    const reason = prompt("Enter Rejection Remarks (e.g. Invalid credential link):", "Credential link could not be validated.");
    if (!reason) return;
    const updated = queue.map((c) => c.id === id ? { ...c, status: "Rejected" } : c);
    setQueue(updated);
    localStorage.setItem("ssh_cert_queue", JSON.stringify(updated));
    showToast(`Certificate "${certName}" rejected.`, "error");
  };

  return (
    <div className="verification-table">
      <table>
        <thead>
          <tr>
            <th>Student</th>
            <th>Certificate Title</th>
            <th>Issuing Organization</th>
            <th>Date</th>
            <th>Status</th>
            <th>Action</th>
          </tr>
        </thead>
        <tbody>
          {queue.map((certificate) => (
            <tr key={certificate.id}>
              <td><strong>{certificate.student}</strong></td>
              <td>{certificate.certificate}</td>
              <td>{certificate.organization}</td>
              <td>{certificate.date}</td>
              <td>
                <span className={`status ${(certificate.status || "Pending").toLowerCase()}`}>
                  {certificate.status || "Pending"}
                </span>
              </td>
              <td>
                <div className="action-buttons">
                  <button
                    className="preview-btn"
                    onClick={() => alert(`Previewing official credential: "${certificate.certificate}" issued by ${certificate.organization} for ${certificate.student}`)}
                  >
                    <FiEye /> Preview
                  </button>
                  <button
                    className="verify-btn"
                    onClick={() => handleVerify(certificate.id, certificate.certificate, certificate.student)}
                  >
                    <FiCheck /> Verify
                  </button>
                  <button
                    className="reject-btn"
                    onClick={() => handleReject(certificate.id, certificate.certificate, certificate.student)}
                  >
                    <FiX /> Reject
                  </button>
                </div>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default CertificateVerificationTable;