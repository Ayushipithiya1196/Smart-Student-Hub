import React, { useState } from "react";
import { useData } from "../../context/DataContext";
import { useAuth } from "../../context/AuthContext";
import { formatDate, getStatusBadgeClass, getCategoryBadgeClass } from "../../utils/helpers";
import {
  CheckSquare,
  Search,
  Filter,
  CheckCircle2,
  XCircle,
  RotateCcw,
  Eye,
  FileText,
  AlertCircle,
  X,
  User,
  ShieldCheck,
  Building,
  Award,
  ExternalLink
} from "lucide-react";

function FacultyVerifications() {
  const { user } = useAuth();
  const { activities, verifyActivity } = useData();

  const [searchTerm, setSearchTerm] = useState("");
  const [selectedStatus, setSelectedStatus] = useState("Pending");
  const [selectedCategory, setSelectedCategory] = useState("All");

  // Verification Review Modal State
  const [activeActivity, setActiveActivity] = useState(null);
  const [remarksInput, setRemarksInput] = useState("");
  const [showRejectModal, setShowRejectModal] = useState(false);
  const [actionType, setActionType] = useState("Reject"); // "Reject" or "Return"

  const filteredSubmissions = activities.filter(act => {
    const matchesSearch = act.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                          act.studentName.toLowerCase().includes(searchTerm.toLowerCase()) ||
                          act.studentId.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesStatus = selectedStatus === "All" || act.status === selectedStatus;
    const matchesCategory = selectedCategory === "All" || act.category === selectedCategory;
    return matchesSearch && matchesStatus && matchesCategory;
  });

  const handleApprove = (act) => {
    verifyActivity(act.id, "Approved", "Verified against HEI records & certificate.", user?.name || "Dr. Robert Chen");
    setActiveActivity(null);
  };

  const handleRejectOrReturnConfirm = (e) => {
    e.preventDefault();
    if (!remarksInput.trim()) return;

    verifyActivity(
      activeActivity.id,
      "Rejected",
      remarksInput,
      user?.name || "Dr. Robert Chen"
    );

    setShowRejectModal(false);
    setActiveActivity(null);
    setRemarksInput("");
  };

  return (
    <div className="space-y-6">
      {/* Top Title */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-extrabold text-slate-900 tracking-tight">Faculty Verification Panel</h1>
          <p className="text-xs text-slate-500">Review student achievement submissions, verify certificates, and grant digital record approvals</p>
        </div>

        <div className="flex items-center gap-2">
          <span className="px-3 py-1 bg-amber-50 text-amber-800 border border-amber-200 text-xs font-bold rounded-xl">
            {activities.filter(a => a.status === "Pending").length} Pending Queue
          </span>
          <span className="px-3 py-1 bg-emerald-50 text-emerald-800 border border-emerald-200 text-xs font-bold rounded-xl">
            {activities.filter(a => a.status === "Approved").length} Verified
          </span>
        </div>
      </div>

      {/* Toolbar Search & Filter */}
      <div className="bg-white p-4 rounded-2xl border border-slate-200/80 shadow-sm flex flex-col md:flex-row items-center gap-3">
        <div className="relative flex-1 w-full">
          <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
          <input
            type="text"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            placeholder="Search by student name, roll ID, or activity title..."
            className="w-full bg-slate-50 border border-slate-200 rounded-xl pl-9 pr-4 py-2 text-xs text-slate-800 focus:outline-none focus:ring-2 focus:ring-emerald-600"
          />
        </div>

        <select
          value={selectedStatus}
          onChange={(e) => setSelectedStatus(e.target.value)}
          className="w-full md:w-44 bg-slate-50 border border-slate-200 rounded-xl px-3 py-2 text-xs text-slate-700 focus:outline-none focus:ring-2 focus:ring-emerald-600 font-semibold"
        >
          <option value="All">All Statuses</option>
          <option value="Pending">Pending Queue</option>
          <option value="Approved">Approved</option>
          <option value="Rejected">Rejected</option>
        </select>

        <select
          value={selectedCategory}
          onChange={(e) => setSelectedCategory(e.target.value)}
          className="w-full md:w-44 bg-slate-50 border border-slate-200 rounded-xl px-3 py-2 text-xs text-slate-700 focus:outline-none focus:ring-2 focus:ring-emerald-600"
        >
          <option value="All">All Categories</option>
          <option value="Internship">Internship</option>
          <option value="Competition">Competition</option>
          <option value="Workshop">Workshop</option>
          <option value="Certification">Certification</option>
          <option value="Leadership">Leadership</option>
          <option value="Volunteering">Volunteering</option>
        </select>
      </div>

      {/* Verification Queue Table */}
      {filteredSubmissions.length === 0 ? (
        <div className="bg-white p-12 rounded-3xl border border-slate-200/80 text-center space-y-3">
          <CheckSquare className="w-12 h-12 text-slate-300 mx-auto" />
          <h3 className="text-base font-bold text-slate-800">No Submissions Found</h3>
          <p className="text-xs text-slate-500 max-w-sm mx-auto">
            There are no student activity records matching your current filter criteria.
          </p>
        </div>
      ) : (
        <div className="bg-white rounded-3xl border border-slate-200/80 shadow-sm overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead className="bg-slate-50 border-b border-slate-200 text-slate-500 font-bold uppercase tracking-wider">
                <tr>
                  <th className="p-4">Student Details</th>
                  <th className="p-4">Activity Title</th>
                  <th className="p-4">Category & Level</th>
                  <th className="p-4">Submission Date</th>
                  <th className="p-4">Status</th>
                  <th className="p-4 text-right">Verification Action</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 text-slate-700">
                {filteredSubmissions.map((act) => (
                  <tr key={act.id} className="hover:bg-slate-50/60 transition-colors">
                    <td className="p-4">
                      <div className="flex items-center gap-2.5">
                        <div className="w-8 h-8 rounded-full bg-blue-100 text-blue-800 font-bold text-xs flex items-center justify-center">
                          {act.studentName?.charAt(0) || "S"}
                        </div>
                        <div>
                          <p className="font-bold text-slate-900">{act.studentName}</p>
                          <p className="text-[10px] text-slate-400 font-mono">Roll: {act.studentId}</p>
                        </div>
                      </div>
                    </td>

                    <td className="p-4">
                      <p className="font-bold text-slate-900">{act.title}</p>
                      <p className="text-[11px] text-slate-500">{act.organization}</p>
                    </td>

                    <td className="p-4">
                      <span className={`px-2.5 py-0.5 text-[10px] font-bold rounded-md border ${getCategoryBadgeClass(act.category)}`}>
                        {act.category}
                      </span>
                      <span className="text-[10px] text-slate-400 block mt-0.5">{act.level} Level</span>
                    </td>

                    <td className="p-4 text-slate-500">{formatDate(act.submittedDate)}</td>

                    <td className="p-4">
                      <span className={`px-2.5 py-0.5 text-[10px] font-bold rounded-full border ${getStatusBadgeClass(act.status)}`}>
                        {act.status}
                      </span>
                    </td>

                    <td className="p-4 text-right">
                      <button
                        onClick={() => setActiveActivity(act)}
                        className="py-1.5 px-3 bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs rounded-xl shadow-sm inline-flex items-center gap-1.5 cursor-pointer"
                      >
                        <Eye className="w-3.5 h-3.5" /> Evaluate & Review
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* Main Review Modal */}
      {activeActivity && !showRejectModal && (
        <div className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl max-w-2xl w-full p-6 lg:p-8 shadow-2xl space-y-6 max-h-[90vh] overflow-y-auto">
            <div className="flex items-center justify-between border-b border-slate-100 pb-4">
              <div className="flex items-center gap-2">
                <ShieldCheck className="w-5 h-5 text-emerald-600" />
                <h2 className="text-base font-bold text-slate-900">Student Submission Verification</h2>
              </div>
              <button onClick={() => setActiveActivity(null)} className="text-slate-400 hover:text-slate-600">
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Student Meta Header */}
            <div className="p-4 bg-slate-50 rounded-2xl border border-slate-200/60 flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-blue-600 text-white font-bold text-sm flex items-center justify-center shadow-md">
                  {activeActivity.studentName?.charAt(0)}
                </div>
                <div>
                  <h3 className="text-xs font-bold text-slate-900">{activeActivity.studentName}</h3>
                  <p className="text-[11px] text-slate-500">{activeActivity.department} • Roll ID: {activeActivity.studentId}</p>
                </div>
              </div>
              <span className={`px-2.5 py-0.5 text-[10px] font-bold rounded-full border ${getStatusBadgeClass(activeActivity.status)}`}>
                {activeActivity.status}
              </span>
            </div>

            {/* Submission Content Info */}
            <div className="space-y-4 text-xs text-slate-700">
              <div>
                <span className="text-[10px] font-bold text-slate-400 uppercase block mb-1">Activity Title & Organization</span>
                <p className="text-sm font-extrabold text-slate-900">{activeActivity.title}</p>
                <p className="text-xs text-slate-600 font-semibold">{activeActivity.organization} ({activeActivity.level} Level)</p>
              </div>

              <div className="grid grid-cols-2 gap-4 p-3 bg-slate-50 rounded-xl">
                <div>
                  <span className="text-[10px] font-semibold text-slate-400 uppercase">Category</span>
                  <p className="font-bold text-slate-800">{activeActivity.category}</p>
                </div>
                <div>
                  <span className="text-[10px] font-semibold text-slate-400 uppercase">Duration</span>
                  <p className="font-bold text-slate-800">{formatDate(activeActivity.startDate)} - {formatDate(activeActivity.endDate)}</p>
                </div>
              </div>

              <div>
                <span className="text-[10px] font-bold text-slate-400 uppercase block mb-1">Description & Claim</span>
                <p className="leading-relaxed bg-slate-50 p-3 rounded-xl border border-slate-200">{activeActivity.description}</p>
              </div>

              <div>
                <span className="text-[10px] font-bold text-slate-400 uppercase block mb-1">Gained Skills</span>
                <p className="font-semibold text-slate-800">{activeActivity.skills || "N/A"}</p>
              </div>

              {/* Document Preview Box */}
              {activeActivity.certificateName && (
                <div className="p-4 bg-emerald-50/60 border border-emerald-200 rounded-2xl flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <FileText className="w-5 h-5 text-emerald-600" />
                    <div>
                      <p className="font-bold text-slate-800">{activeActivity.certificateName}</p>
                      <p className="text-[10px] text-emerald-700">Uploaded Supporting Credential File</p>
                    </div>
                  </div>
                  <span className="text-xs font-bold text-emerald-700 hover:underline cursor-pointer">
                    Preview Document
                  </span>
                </div>
              )}
            </div>

            {/* Action Controls */}
            <div className="flex items-center justify-between pt-4 border-t border-slate-100">
              <button
                onClick={() => {
                  setActionType("Reject");
                  setShowRejectModal(true);
                }}
                className="py-2.5 px-4 bg-rose-50 hover:bg-rose-100 border border-rose-200 text-rose-700 font-bold text-xs rounded-xl flex items-center gap-1.5 transition-all cursor-pointer"
              >
                <XCircle className="w-4 h-4" /> Reject with Remarks
              </button>

              <div className="flex gap-2">
                <button
                  onClick={() => setActiveActivity(null)}
                  className="py-2.5 px-4 bg-slate-100 text-slate-700 font-bold text-xs rounded-xl"
                >
                  Close
                </button>

                <button
                  onClick={() => handleApprove(activeActivity)}
                  className="py-2.5 px-6 bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs rounded-xl shadow-md shadow-emerald-600/20 flex items-center gap-1.5 cursor-pointer"
                >
                  <CheckCircle2 className="w-4 h-4" /> Approve Submission
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Mandatory Remarks Modal */}
      {showRejectModal && activeActivity && (
        <div className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl max-w-md w-full p-6 shadow-2xl space-y-4">
            <div className="flex items-center justify-between border-b border-slate-100 pb-3">
              <h3 className="text-sm font-bold text-slate-900 flex items-center gap-2">
                <AlertCircle className="w-4 h-4 text-rose-600" /> Mandatory Rejection Remarks
              </h3>
              <button onClick={() => setShowRejectModal(false)} className="text-slate-400 hover:text-slate-600">
                <X className="w-5 h-5" />
              </button>
            </div>

            <p className="text-xs text-slate-600">
              Please specify the exact reason for rejecting <span className="font-bold text-slate-800">{activeActivity.title}</span> so the student can correct and resubmit.
            </p>

            <form onSubmit={handleRejectOrReturnConfirm} className="space-y-4">
              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">Faculty Remarks *</label>
                <textarea
                  rows={3}
                  required
                  value={remarksInput}
                  onChange={(e) => setRemarksInput(e.target.value)}
                  placeholder="e.g. Official Program Officer signature is missing on the uploaded certificate. Upload signed copy."
                  className="w-full bg-slate-50 border border-slate-300 rounded-xl p-3 text-xs focus:bg-white focus:ring-2 focus:ring-rose-600"
                />
              </div>

              <div className="flex justify-end gap-2 pt-2">
                <button
                  type="button"
                  onClick={() => setShowRejectModal(false)}
                  className="py-2 px-4 bg-slate-100 text-slate-700 font-bold text-xs rounded-xl"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="py-2 px-5 bg-rose-600 hover:bg-rose-700 text-white font-bold text-xs rounded-xl shadow-md"
                >
                  Submit Rejection
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}

export default FacultyVerifications;
