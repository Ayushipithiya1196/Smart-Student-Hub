import React from "react";
import "../styles/UploadCertificateModal.css";

function UploadCertificateModal({ isOpen, onClose }) {

  if (!isOpen) return null;

  return (
    <div className="modal-overlay">

      <div className="modal-box">

        <div className="modal-header">

          <h2>Upload Certificate</h2>

          <button onClick={onClose}>✖</button>

        </div>

        <form>

          <div className="form-group">
            <label>Certificate Title</label>
            <input type="text" />
          </div>

          <div className="form-group">
            <label>Organization</label>
            <input type="text" />
          </div>

          <div className="form-group">
            <label>Date</label>
            <input type="date" />
          </div>

          <div className="form-group">
            <label>Upload Certificate</label>
            <input type="file" />
          </div>

          <button className="submit-btn">
            Upload Certificate
          </button>

        </form>

      </div>

    </div>
  );
}

export default UploadCertificateModal;