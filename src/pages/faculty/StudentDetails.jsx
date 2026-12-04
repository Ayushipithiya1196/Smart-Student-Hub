import React, { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import DashboardLayout from "../../layouts/DashboardLayout";
import "../../styles/StudentDetails.css";
import { useData } from "../../context/DataContext";
import { api } from "../../services/api";
import DashboardCard from "../../components/DashboardCard";
import {
  FiAward,
  FiBookOpen,
  FiBriefcase,
  FiTrendingUp,
  FiArrowLeft,
} from "react-icons/fi";

function StudentDetails() {
  const { id } = useParams();
  const { users, activities, certificates } = useData();
  const [remoteDetails, setRemoteDetails] = useState(null);

  useEffect(() => {
    if (!id) return;
    api.faculty.getStudentDetails(id).then((res) => {
      if (res?.success && res.data) {
        setRemoteDetails(res.data);
      }
    }).catch(() => {});
  }, [id]);

  const localStudent =
    users.find((u) => u.id === id || u._id === id || u.studentId === id) ||
    users.find((u) => u.role === "student") || {
      fullName: "Alex Rivera",
      email: "student@demo.com",
      studentId: "CS2022045",
      department: "Computer Science & Engineering",
      semester: "Semester 7",
      cgpa: 8.95,
      attendancePercentage: 92,
    };

  const student = remoteDetails?.student || localStudent;
  const studentActivities =
    remoteDetails?.activities ||
    activities.filter((a) => !student.studentId || a.studentId === student.studentId || a.student === student._id);
  const approvedCount = studentActivities.filter((a) => a.status === "Approved").length;
  const internshipsCount = studentActivities.filter((a) => a.category === "Internship").length;
  const creditsEarned = studentActivities
    .filter((a) => a.status === "Approved")
    .reduce((sum, a) => sum + (Number(a.credits) || 2), 0);
  const score = remoteDetails?.stats?.portfolioScore ?? Math.min(100, 65 + approvedCount * 6 + certificates.length * 3);

  return (
    <DashboardLayout>
      <div style={{ marginBottom: "14px" }}>
        <Link to="/students" style={{ display: "inline-flex", alignItems: "center", gap: "6px", color: "#2563EB", fontSize: "13px", fontWeight: 600, textDecoration: "none" }}>
          <FiArrowLeft /> Back to Students Directory
        </Link>
      </div>

      <div className="student-header">
        <h1>{student.fullName || student.name}</h1>
        <p>
          {student.department || "Computer Science & Engineering"} • {student.semester || "Semester 7"} • Attendance: {student.attendancePercentage ?? 92}%
        </p>
      </div>

      <div className="student-info">
        <div>
          <strong>Email</strong>
          <p>{student.email}</p>
        </div>
        <div>
          <strong>Enrollment / ID</strong>
          <p>{student.studentId || student.enrollmentNumber || "CS2022045"}</p>
        </div>
        <div>
          <strong>Verified Credits</strong>
          <p>{creditsEarned} Credits</p>
        </div>
        <div>
          <strong>CGPA</strong>
          <p>{student.cgpa ?? 8.95} / 10</p>
        </div>
      </div>

      <div className="dashboard-grid">
        <DashboardCard
          title="Approved Activities"
          value={approvedCount}
          growth={`${studentActivities.length} Total`}
          color="#3B82F6"
          icon={<FiBookOpen />}
        />
        <DashboardCard
          title="Certificates"
          value={remoteDetails?.certificates?.length ?? certificates.length}
          growth="Verified"
          color="#8B5CF6"
          icon={<FiAward />}
        />
        <DashboardCard
          title="Internships"
          value={internshipsCount}
          growth="Career"
          color="#10B981"
          icon={<FiBriefcase />}
        />
        <DashboardCard
          title="Portfolio Score"
          value={`${score}%`}
          growth="HEI Index"
          color="#F59E0B"
          icon={<FiTrendingUp />}
        />
      </div>

      <div className="bg-white rounded-2xl border border-slate-200 p-6 mt-6">
        <h2 className="text-base font-bold text-slate-900 mb-4">Activity & Verification History</h2>
        {studentActivities.length === 0 ? (
          <p className="text-xs text-slate-500">No activities recorded for this student yet.</p>
        ) : (
          <div className="divide-y divide-slate-100">
            {studentActivities.map((act) => (
              <div key={act.id || act._id} className="py-3 flex items-center justify-between gap-4">
                <div>
                  <p className="text-sm font-bold text-slate-800">{act.title}</p>
                  <p className="text-xs text-slate-500">
                    {act.category} • {act.organization} • {act.credits || 2} Credits
                  </p>
                </div>
                <span className={`status ${(act.status || "Pending").toLowerCase()}`}>{act.status}</span>
              </div>
            ))}
          </div>
        )}
      </div>
    </DashboardLayout>
  );
}

export default StudentDetails;
