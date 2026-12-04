import { useState, useRef } from "react";
import "../styles/ProfileCard.css";
import { useAuth } from "../context/AuthContext";
import { useData } from "../context/DataContext";
import { FiEdit2, FiCamera } from "react-icons/fi";
import { FaUserGraduate } from "react-icons/fa";

function ProfileCard() {
  const { user, updateProfile } = useAuth();
  const { activities, certificates, showToast } = useData();
  const [editOpen, setEditOpen] = useState(false);
  const photoInputRef = useRef(null);

  const [form, setForm] = useState({
    fullName: user?.fullName || user?.name || "",
    phone: user?.phone || "",
    address: user?.address || "",
    bio: user?.bio || "",
    skills: Array.isArray(user?.skills) ? user.skills.join(", ") : "",
    github: user?.socialLinks?.github || "",
    linkedin: user?.socialLinks?.linkedin || "",
    portfolio: user?.socialLinks?.portfolio || "",
  });

  const name = user?.fullName || user?.name || "Student User";
  const studentId = user?.studentId || user?.enrollmentNumber || "CS2022045";
  const department = user?.department || "Computer Science & Engineering";

  const totalCertificates = certificates.length;
  const totalActivities = activities.length;
  const approvedCount = activities.filter((a) => a.status === "Approved").length;
  const portfolioScore = Math.min(100, 65 + approvedCount * 6 + totalCertificates * 3);

  const handleOpenEdit = () => {
    setForm({
      fullName: user?.fullName || user?.name || "",
      phone: user?.phone || "",
      address: user?.address || "",
      bio: user?.bio || "",
      skills: Array.isArray(user?.skills) ? user.skills.join(", ") : "",
      github: user?.socialLinks?.github || "",
      linkedin: user?.socialLinks?.linkedin || "",
      portfolio: user?.socialLinks?.portfolio || "",
    });
    setEditOpen(true);
  };

  const handleAvatarChange = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    if (!file.type.startsWith("image/")) {
      showToast("Please select an image file from your gallery.", "error");
      return;
    }
    const reader = new FileReader();
    reader.onload = async () => {
      if (typeof reader.result === "string") {
        await updateProfile({ avatar: reader.result, profileImage: reader.result });
        showToast("Profile photo updated from gallery!", "success");
      }
    };
    reader.readAsDataURL(file);
  };

  const handleSave = async (e) => {
    e.preventDefault();
    await updateProfile({
      fullName: form.fullName,
      phone: form.phone,
      address: form.address,
      bio: form.bio,
      skills: form.skills.split(",").map((s) => s.trim()).filter(Boolean),
      socialLinks: {
        github: form.github,
        linkedin: form.linkedin,
        portfolio: form.portfolio,
      },
    });
    showToast("Profile updated successfully!", "success");
    setEditOpen(false);
  };

  return (
    <>
      <div className="profile-card">
        <div className="profile-cover"></div>

        <div className="profile-avatar-wrapper">
          <div className="profile-avatar">
            {user?.avatar || user?.profileImage ? (
              <img
                src={user.avatar || user.profileImage}
                alt={name}
                style={{ width: "100%", height: "100%", borderRadius: "50%", objectFit: "cover" }}
              />
            ) : (
              <FaUserGraduate />
            )}
          </div>
          <button
            type="button"
            className="profile-avatar-upload"
            title="Choose Photo from Gallery"
            onClick={() => photoInputRef.current?.click()}
          >
            <FiCamera size={15} />
          </button>
          <input
            ref={photoInputRef}
            type="file"
            accept="image/*"
            style={{ display: "none" }}
            onChange={handleAvatarChange}
          />
        </div>

        <h2>{name}</h2>
        <p className="student-id">Student ID: {studentId}</p>
        <span className="department">{department}</span>

        <div className="profile-stats">
          <div>
            <h3>{totalCertificates}</h3>
            <span>Certificates</span>
          </div>
          <div>
            <h3>{totalActivities}</h3>
            <span>Activities</span>
          </div>
          <div>
            <h3>{portfolioScore}%</h3>
            <span>Portfolio</span>
          </div>
        </div>

        <button type="button" className="profile-edit-btn" onClick={handleOpenEdit}>
          <FiEdit2 size={16} />
          <span>Edit Profile</span>
        </button>
      </div>

      {editOpen && (
        <div className="modal-overlay" onClick={() => setEditOpen(false)}>
          <div className="modal-box" onClick={(e) => e.stopPropagation()} style={{ maxHeight: "90vh", overflowY: "auto" }}>
            <div className="modal-header">
              <h2>Edit Student Profile</h2>
              <button type="button" onClick={() => setEditOpen(false)}>✖</button>
            </div>
            <form onSubmit={handleSave}>
              <div className="form-group">
                <label>Full Name</label>
                <input type="text" value={form.fullName} onChange={(e) => setForm({ ...form, fullName: e.target.value })} required />
              </div>
              <div className="form-group">
                <label>Phone</label>
                <input type="text" value={form.phone} onChange={(e) => setForm({ ...form, phone: e.target.value })} />
              </div>
              <div className="form-group">
                <label>Address</label>
                <input type="text" value={form.address} onChange={(e) => setForm({ ...form, address: e.target.value })} />
              </div>
              <div className="form-group">
                <label>Skills (comma separated)</label>
                <input type="text" value={form.skills} onChange={(e) => setForm({ ...form, skills: e.target.value })} />
              </div>
              <div className="form-group">
                <label>Bio</label>
                <textarea rows="2" value={form.bio} onChange={(e) => setForm({ ...form, bio: e.target.value })} />
              </div>
              <div className="form-group">
                <label>GitHub URL</label>
                <input type="url" placeholder="https://github.com/..." value={form.github} onChange={(e) => setForm({ ...form, github: e.target.value })} />
              </div>
              <div className="form-group">
                <label>LinkedIn URL</label>
                <input type="url" placeholder="https://linkedin.com/in/..." value={form.linkedin} onChange={(e) => setForm({ ...form, linkedin: e.target.value })} />
              </div>
              <div className="form-group">
                <label>Personal Portfolio URL</label>
                <input type="url" placeholder="https://..." value={form.portfolio} onChange={(e) => setForm({ ...form, portfolio: e.target.value })} />
              </div>
              <button type="submit" className="submit-btn">Save Profile Changes</button>
            </form>
          </div>
        </div>
      )}
    </>
  );
}

export default ProfileCard;
