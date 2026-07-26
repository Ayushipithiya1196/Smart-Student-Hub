import React from "react";
import "../styles/AddActivityModal.css";

function AddActivityModal({ isOpen, onClose }) {
  if (!isOpen) return null;

  return (
    <div className="modal-overlay">

      <div className="modal-box">

        <div className="modal-header">
          <h2>Add New Activity</h2>

          <button onClick={onClose}>✖</button>
        </div>

        <form>

          <div className="form-group">
            <label>Activity Title</label>
            <input type="text" placeholder="Enter activity title" />
          </div>

          <div className="form-group">
            <label>Category</label>

            <select>
              <option>Workshop</option>
              <option>Seminar</option>
              <option>Competition</option>
              <option>Internship</option>
              <option>Sports</option>
            </select>
          </div>

          <div className="form-group">
            <label>Date</label>
            <input type="date" />
          </div>

          <div className="form-group">
            <label>Description</label>

            <textarea
              rows="4"
              placeholder="Write description..."
            ></textarea>
          </div>

          <div className="form-group">
            <label>Upload Certificate</label>

            <input type="file" />
          </div>

          <button className="submit-btn">
            Save Activity
          </button>

        </form>

      </div>

    </div>
  );
}

export default AddActivityModal;