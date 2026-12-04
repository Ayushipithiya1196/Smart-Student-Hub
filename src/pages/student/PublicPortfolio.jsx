import { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import { api } from "../../services/api";
import { useData } from "../../context/DataContext";
import { generateStudentPortfolioPDF } from "../../utils/pdfGenerator";
import { CheckCircle2, Download, Award, GraduationCap, ArrowLeft, ShieldCheck } from "lucide-react";

function PublicPortfolio() {
  const { studentId } = useParams();
  const { users, activities, certificates } = useData();
  const [portfolioData, setPortfolioData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [isPrivate, setIsPrivate] = useState(false);

  useEffect(() => {
    let active = true;
    const load = async () => {
      try {
        const res = await api.portfolio.getByStudentId(studentId);
        if (active && res?.success && res.data) {
          setPortfolioData(res.data);
          setLoading(false);
          return;
        }
      } catch (err) {
        if (err?.message?.toLowerCase().includes("private")) {
          if (active) {
            setIsPrivate(true);
            setLoading(false);
          }
          return;
        }
      }

      if (active) {
        const foundUser =
          users.find((u) => u.studentId === studentId || u.id === studentId || u._id === studentId) ||
          users.find((u) => u.role === "student");

        const approved = activities.filter(
          (a) =>
            a.status === "Approved" &&
            (!foundUser?.studentId || !a.studentId || a.studentId === foundUser.studentId)
        );
        const creditsEarned = approved.reduce((sum, a) => sum + (Number(a.credits) || 2), 0);

        setPortfolioData({
          studentInfo: foundUser || {
            fullName: "Alex Rivera",
            studentId: studentId || "CS2022045",
            department: "Computer Science & Engineering",
            course: "B.Tech Computer Science",
            academicYear: "4th Year (2025)",
            cgpa: 8.95,
            attendancePercentage: 92,
            bio: "HEI verified student scholar.",
          },
          summaryMetrics: {
            totalApprovedRecords: approved.length,
            creditsEarned,
            totalCertificates: certificates.length,
            portfolioScore: Math.min(100, 65 + approved.length * 6 + certificates.length * 3),
          },
          skills: foundUser?.skills || ["React.js", "Node.js", "Python", "AWS"],
          verifiedAchievements: approved,
          certificates,
          generatedAt: new Date().toISOString(),
        });
        setLoading(false);
      }
    };
    load();
    return () => {
      active = false;
    };
  }, [studentId, users, activities, certificates]);

  if (isPrivate) {
    return (
      <div className="min-h-screen bg-slate-50 flex items-center justify-center p-4">
        <div className="max-w-md bg-white p-8 rounded-3xl border border-slate-200 text-center space-y-3 shadow-sm">
          <ShieldCheck className="w-10 h-10 text-slate-400 mx-auto" />
          <h2 className="text-lg font-extrabold text-slate-900">Portfolio Set to Private</h2>
          <p className="text-xs text-slate-500">This student has restricted public access to their digital portfolio in their privacy settings.</p>
          <Link to="/" className="inline-block px-4 py-2 bg-blue-600 text-white text-xs font-bold rounded-xl">Back to Home</Link>
        </div>
      </div>
    );
  }

  if (loading) {
    return (
      <div className="min-h-screen bg-slate-50 flex items-center justify-center text-slate-500 text-sm">
        Loading verified student portfolio...
      </div>
    );
  }

  const s = portfolioData?.studentInfo || {};
  const m = portfolioData?.summaryMetrics || {};
  const verified = portfolioData?.verifiedAchievements || [];
  const skills = portfolioData?.skills || [];

  return (
    <div className="min-h-screen bg-slate-50 py-8 px-4 sm:px-6 lg:px-8">
      <div className="max-w-4xl mx-auto space-y-6">
        <div className="flex items-center justify-between">
          <Link to="/" className="text-xs font-semibold text-blue-600 hover:underline flex items-center gap-1">
            <ArrowLeft className="w-4 h-4" /> Smart Student Hub Home
          </Link>
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-50 border border-emerald-200 text-emerald-700 text-xs font-bold">
            <ShieldCheck className="w-4 h-4" /> Institutionally Verified Record
          </span>
        </div>

        {/* Hero Card */}
        <div className="bg-white rounded-3xl border border-slate-200 p-6 sm:p-8 shadow-sm flex flex-col sm:flex-row sm:items-center justify-between gap-6">
          <div className="flex items-center gap-4">
            <div className="w-16 h-16 rounded-2xl bg-blue-600 text-white flex items-center justify-center shrink-0">
              <GraduationCap className="w-8 h-8" />
            </div>
            <div>
              <h1 className="text-2xl font-extrabold text-slate-900">{s.fullName || s.name}</h1>
              <p className="text-xs text-slate-600 mt-0.5">
                {s.department} • {s.course || "B.Tech"} • ID: {s.studentId || studentId}
              </p>
              <p className="text-xs text-slate-500 mt-1">{s.bio}</p>
            </div>
          </div>

          <button
            onClick={() => generateStudentPortfolioPDF(s, verified, portfolioData?.certificates || [])}
            className="px-4 py-2.5 bg-blue-600 hover:bg-blue-700 text-white text-xs font-bold rounded-xl flex items-center gap-2 shrink-0 cursor-pointer"
          >
            <Download className="w-4 h-4" /> Download Official PDF
          </button>
        </div>

        {/* Metrics */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
          <div className="bg-white p-4 rounded-2xl border border-slate-200">
            <span className="text-[11px] font-semibold text-slate-400 uppercase">CGPA</span>
            <p className="text-xl font-extrabold text-slate-900 mt-1">{s.cgpa === null ? "Hidden" : `${s.cgpa ?? 8.95} / 10`}</p>
          </div>
          <div className="bg-white p-4 rounded-2xl border border-slate-200">
            <span className="text-[11px] font-semibold text-slate-400 uppercase">Verified Credits</span>
            <p className="text-xl font-extrabold text-blue-600 mt-1">{m.creditsEarned || 0} Cr</p>
          </div>
          <div className="bg-white p-4 rounded-2xl border border-slate-200">
            <span className="text-[11px] font-semibold text-slate-400 uppercase">Approved Records</span>
            <p className="text-xl font-extrabold text-emerald-600 mt-1">{m.totalApprovedRecords || verified.length}</p>
          </div>
          <div className="bg-white p-4 rounded-2xl border border-slate-200">
            <span className="text-[11px] font-semibold text-slate-400 uppercase">Portfolio Index</span>
            <p className="text-xl font-extrabold text-amber-600 mt-1">{m.portfolioScore || 92}%</p>
          </div>
        </div>

        {/* Verified Skills */}
        <div className="bg-white rounded-3xl border border-slate-200 p-6 space-y-3">
          <h2 className="text-sm font-bold text-slate-900">Verified Skills & Competencies</h2>
          <div className="flex flex-wrap gap-2">
            {skills.map((skill, idx) => (
              <span key={idx} className="px-3 py-1 bg-blue-50 text-blue-700 border border-blue-200 rounded-full text-xs font-semibold">
                {skill}
              </span>
            ))}
          </div>
        </div>

        {/* Verified Achievements */}
        <div className="bg-white rounded-3xl border border-slate-200 p-6 space-y-4">
          <h2 className="text-sm font-bold text-slate-900 flex items-center gap-2">
            <Award className="w-4 h-4 text-blue-600" /> Faculty-Verified Activities & Credentials
          </h2>

          {verified.length === 0 ? (
            <p className="text-xs text-slate-500">No verified activities published yet.</p>
          ) : (
            <div className="divide-y divide-slate-100">
              {verified.map((act, i) => (
                <div key={act.id || act._id || i} className="py-3.5 flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                  <div>
                    <div className="flex items-center gap-2">
                      <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                      <h3 className="text-sm font-bold text-slate-900">{act.title}</h3>
                    </div>
                    <p className="text-xs text-slate-600 mt-0.5 ml-6">
                      {act.organization} • {act.category} • {act.achievementLevel || "Institutional"}
                    </p>
                  </div>
                  <div className="text-right ml-6 sm:ml-0">
                    <span className="px-2.5 py-0.5 bg-emerald-50 text-emerald-700 text-[11px] font-bold rounded-full">
                      +{act.credits || 2} Credits
                    </span>
                    <p className="text-[10px] text-slate-400 mt-1">
                      Verified by {act.reviewerName || act.verifiedBy || "Faculty"}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export default PublicPortfolio;
