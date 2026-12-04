import React, { useState, useEffect } from "react";
import "../styles/AddActivityModal.css";
import { useData } from "../context/DataContext";
import { useAuth } from "../context/AuthContext";

const HEI_CATEGORIES = [
  "Workshop",
  "Conference",
  "Seminar",
  "Online Course",
  "Certification",
  "Internship",
  "Hackathon",
  "Competition",
  "Leadership",
  "Volunteering",
  "Community Service",
  "Research",
  "Cultural Activity",
  "Sports",
  "Other",
];

function AddActivityModal({ isOpen, onClose, editingActivity = null }) {
  const { addActivity, updateActivity, resubmitActivity } = useData();
  const { user } = useAuth();

  const [title, setTitle] = useState("");
  const [category, setCategory] = useState("Workshop");
  const [achievementLevel, setAchievementLevel] = useState("Institutional");
  const [participationType, setParticipationType] = useState("Individual");
  const [credits, setCredits] = useState(2);
  const [date, setDate] = useState(new Date().toISOString().split("T")[0]);
  const [organization, setOrganization] = useState("");
  const [skills, setSkills] = useState("");
  const [description, setDescription] = useState("");
  const [certificateFile, setCertificateFile] = useState(null);

  useEffect(() => {
    if (editingActivity) {
      setTitle(editingActivity.title || "");
      setCategory(editingActivity.category || "Workshop");
      setAchievementLevel(editingActivity.achievementLevel || editingActivity.level || "Institutional");
      setParticipationType(editingActivity.participationType || "Individual");
      setCredits(editingActivity.credits || 2);
      setDate(editingActivity.startDate || editingActivity.date || new Date().toISOString().split("T")[0]);
      setOrganization(editingActivity.organization || "");
      setSkills(Array.isArray(editingActivity.skills) ? editingActivity.skills.join(", ") : editingActivity.skills || "");
      setDescription(editingActivity.description || "");
      setCertificateFile(null);
    } else {
      setTitle("");
      setCategory("Workshop");
      setAchievementLevel("Institutional");
      setParticipationType("Individual");
      setCredits(2);
      setDate(new Date().toISOString().split("T")[0]);
      setOrganization("");
      setSkills("");
      setDescription("");
      setCertificateFile(null);
    }
  }, [editingActivity, isOpen]);

  if (!isOpen) return null;

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!title.trim()) return;

    const payload = {
      title: title.trim(),
      category,
      achievementLevel,
      participationType,
      credits: Number(credits) || 2,
      startDate: date,
      endDate: date,
      date,
      organization: organization.trim() || "Academic Institution",
      skills: skills.split(",").map((s) => s.trim()).filter(Boolean),
      description: description.trim() || "Extracurricular academic participation.",
      certificateName: certificateFile ? certificateFile.name : editingActivity?.certificateName || `${title.replace(/\s+/g, "_")}_Cert.pdf`,
    };

    if (editingActivity) {
      const id = editingActivity.id || editingActivity._id;
      if (editingActivity.status === "Rejected") {
        await resubmitActivity(id, payload);
      } else {
        await updateActivity(id, payload);
      }
    } else {
      await addActivity(payload, user, certificateFile);
    }

    onClose();
  };

  return (
    <div className="modal-overlay">
      <div className="modal-box" style={{ maxHeight: "90vh", overflowY: "auto" }}>
        <div className="modal-header">
          <h2>
            {editingActivity
              ? editingActivity.status === "Rejected"
                ? "Edit & Resubmit Activity"
                : "Edit Pending Activity"
              : "Add New Activity"}
          </h2>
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

          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "12px" }}>
            <div className="form-group">
              <label>Category</label>
              <select value={category} onChange={(e) => setCategory(e.target.value)}>
                {HEI_CATEGORIES.map((cat) => (
                  <option key={cat} value={cat}>{cat}</option>
                ))}
              </select>
            </div>

            <div className="form-group">
              <label>Achievement Level</label>
              <select value={achievementLevel} onChange={(e) => setAchievementLevel(e.target.value)}>
                <option value="Institutional">Institutional</option>
                <option value="State">State</option>
                <option value="National">National</option>
                <option value="International">International</option>
              </select>
            </div>
          </div>

          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "12px" }}>
            <div className="form-group">
              <label>Participation Role</label>
              <select value={participationType} onChange={(e) => setParticipationType(e.target.value)}>
                <option value="Individual">Individual</option>
                <option value="Team Lead">Team Lead</option>
                <option value="Team Member">Team Member</option>
                <option value="Organizer">Organizer</option>
              </select>
            </div>

            <div className="form-group">
              <label>Activity Credits</label>
              <input
                type="number"
                min="0"
                max="20"
                value={credits}
                onChange={(e) => setCredits(e.target.value)}
              />
            </div>
          </div>

          <div className="form-group">
            <label>Organizing Body / Institution</label>
            <input
              type="text"
              placeholder="e.g. Ministry of Education / IEEE / Google Cloud"
              value={organization}
              onChange={(e) => setOrganization(e.target.value)}
              required
            />
          </div>

          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "12px" }}>
            <div className="form-group">
              <label>Activity Date</label>
              <input
                type="date"
                value={date}
                onChange={(e) => setDate(e.target.value)}
                required
              />
            </div>

            <div className="form-group">
              <label>Skills Gained (comma separated)</label>
              <input
                type="text"
                placeholder="e.g. React, Python, Leadership"
                value={skills}
                onChange={(e) => setSkills(e.target.value)}
              />
            </div>
          </div>

          <div className="form-group">
            <label>Description</label>
            <textarea
              rows="3"
              placeholder="Write detailed achievements, role, or project summary..."
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              required
            ></textarea>
          </div>

          {!editingActivity && (
            <div className="form-group">
              <label>Attach Certificate / Proof (PDF, PNG, JPG)</label>
              <input
                type="file"
                accept=".pdf,.png,.jpg,.jpeg"
                onChange={(e) => setCertificateFile(e.target.files?.[0] || null)}
              />
            </div>
          )}

          <button type="submit" className="submit-btn">
            {editingActivity ? "Save & Resubmit for Verification" : "Save & Submit for Verification"}
          </button>
        </form>
      </div>
    </div>
  );
}

export default AddActivityModal;
