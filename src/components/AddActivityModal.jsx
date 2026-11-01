import React, { useState } from "react";
import "../styles/AddActivityModal.css";
import { useData } from "../context/DataContext";
import { useAuth } from "../context/AuthContext";

function AddActivityModal({ isOpen, onClose }) {
  const { addActivity } = useData();
  const { user } = useAuth();

  const [title, setTitle] = useState("");
  const [category, setCategory] = useState("Workshop");
  const [date, setDate] = useState(new Date().toISOString().split("T")[0]);
  const [organization, setOrganization] = useState("");
  const [description, setDescription] = useState("");

  if (!isOpen) return null;

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!title.trim()) return;

    addActivity({
      title: title.trim(),
      category,
      date,
      organization: organization.trim() || "Academic Institution",
      description: description.trim() || "Extracurricular academic participation.",
      certificateName: `${title.replace(/\s+/g, "_")}_Cert.pdf`,
    }, user);

    // Reset & close
    setTitle("");
    setOrganization("");
    setDescription("");
    onClose();
  };

  return (
    <div className="modal-overlay">
      <div className="modal-box">
        <div className="modal-header">
          <h2>Add New Activity</h2>
          <button type="button" onClick={onClose}>✖</button>
        </div>

        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label>Activity Title</label>
            <input
              type="text"
              placeholder="e.g. Smart India Hackathon Winner"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              required
            />
          </div>

          <div className="form-group">
            <label>Category</label>
            <select
              value={category}
              onChange={(e) => setCategory(e.target.value)}
            >
              <option value="Workshop">Workshop</option>
              <option value="Seminar">Seminar</option>
              <option value="Hackathon">Hackathon</option>
              <option value="Internship">Internship</option>
              <option value="Certification">Certification</option>
              <option value="Sports">Sports</option>
            </select>
          </div>

          <div className="form-group">
            <label>Organizing Body / Institution</label>
            <input
              type="text"
              placeholder="e.g. Ministry of Education / Google Cloud"
              value={organization}
              onChange={(e) => setOrganization(e.target.value)}
            />
          </div>

          <div className="form-group">
            <label>Date</label>
            <input
              type="date"
              value={date}
              onChange={(e) => setDate(e.target.value)}
              required
            />
          </div>

          <div className="form-group">
            <label>Description</label>
            <textarea
              rows="3"
              placeholder="Write detailed achievements or project summary..."
              value={description}
              onChange={(e) => setDescription(e.target.value)}
            ></textarea>
          </div>

          <button type="submit" className="submit-btn">
            Save & Submit for Verification
          </button>
        </form>
      </div>
    </div>
  );
}

export default AddActivityModal;