import React, { useState } from "react";
import DashboardLayout from "../../layouts/DashboardLayout";
import { useData } from "../../context/DataContext";
import { Briefcase, Plus, Trash2, MapPin, Clock, X } from "lucide-react";

function AdminOpportunities() {
  const { opportunities, addOpportunity, deleteOpportunity } = useData();
  const [modalOpen, setModalOpen] = useState(false);
  const [form, setForm] = useState({
    title: "",
    category: "Internship",
    organization: "",
    location: "Remote / Hybrid",
    stipend: "₹25,000 / month",
    deadline: "2026-12-30",
    eligibility: "Open to B.Tech / M.Tech Students",
    description: "",
    applyUrl: "https://careers.microsoft.com",
  });

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!form.title.trim() || !form.organization.trim()) return;
    await addOpportunity(form);
    setForm({
      title: "",
      category: "Internship",
      organization: "",
      location: "Remote / Hybrid",
      stipend: "₹25,000 / month",
      deadline: "2026-12-30",
      eligibility: "Open to B.Tech / M.Tech Students",
      description: "",
      applyUrl: "https://careers.microsoft.com",
    });
    setModalOpen(false);
  };

  return (
    <DashboardLayout>
      <div className="space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <h1 className="text-2xl font-extrabold text-slate-900">Campus Opportunities & Placements</h1>
            <p className="text-xs text-slate-500">Publish verified internships, hackathons, scholarships, and workshops for students.</p>
          </div>
          <button
            onClick={() => setModalOpen(true)}
            className="py-2.5 px-4 bg-blue-600 hover:bg-blue-700 text-white text-xs font-bold rounded-xl flex items-center gap-2 cursor-pointer"
          >
            <Plus className="w-4 h-4" /> Post Opportunity
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {opportunities.map((opp) => (
            <div key={opp.id || opp._id} className="bg-white rounded-2xl border border-slate-200 p-5 shadow-sm flex flex-col justify-between gap-4">
              <div className="space-y-2">
                <div className="flex items-center justify-between">
                  <span className="px-2.5 py-0.5 text-[10px] font-bold rounded-md bg-blue-50 text-blue-700 border border-blue-200">
                    {opp.category}
                  </span>
                  <button
                    onClick={() => deleteOpportunity(opp.id || opp._id)}
                    className="p-1.5 text-rose-500 hover:bg-rose-50 rounded-lg cursor-pointer"
                    title="Delete Opportunity"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
                <h3 className="text-sm font-bold text-slate-900">{opp.title}</h3>
                <p className="text-xs font-semibold text-slate-500">{opp.organization}</p>
                <p className="text-xs text-slate-600 line-clamp-2">{opp.description}</p>
              </div>
              <div className="text-[11px] text-slate-500 border-t border-slate-100 pt-3 flex items-center justify-between">
                <span className="flex items-center gap-1"><MapPin className="w-3.5 h-3.5" /> {opp.location}</span>
                <span className="flex items-center gap-1"><Clock className="w-3.5 h-3.5" /> {opp.deadline}</span>
              </div>
            </div>
          ))}
        </div>

        {modalOpen && (
          <div className="fixed inset-0 z-50 bg-slate-900/50 flex items-center justify-center p-4">
            <div className="bg-white rounded-2xl max-w-lg w-full p-6 space-y-4 shadow-xl max-h-[90vh] overflow-y-auto">
              <div className="flex items-center justify-between border-b border-slate-100 pb-3">
                <h2 className="text-base font-bold text-slate-900 flex items-center gap-2">
                  <Briefcase className="w-4 h-4 text-blue-600" /> Post New Opportunity
                </h2>
                <button onClick={() => setModalOpen(false)} className="text-slate-400 hover:text-slate-600">
                  <X className="w-5 h-5" />
                </button>
              </div>
              <form onSubmit={handleSubmit} className="space-y-3 text-xs">
                <div>
                  <label className="font-semibold text-slate-700 block mb-1">Title</label>
                  <input required className="w-full border border-slate-300 rounded-xl px-3 py-2" value={form.title} onChange={(e) => setForm({ ...form, title: e.target.value })} placeholder="e.g. Cloud Engineering Intern" />
                </div>
                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="font-semibold text-slate-700 block mb-1">Category</label>
                    <select className="w-full border border-slate-300 rounded-xl px-3 py-2" value={form.category} onChange={(e) => setForm({ ...form, category: e.target.value })}>
                      <option>Internship</option>
                      <option>Hackathon</option>
                      <option>Workshop</option>
                      <option>Competition</option>
                      <option>Certification</option>
                      <option>Research</option>
                      <option>Job</option>
                    </select>
                  </div>
                  <div>
                    <label className="font-semibold text-slate-700 block mb-1">Deadline</label>
                    <input type="date" required className="w-full border border-slate-300 rounded-xl px-3 py-2" value={form.deadline} onChange={(e) => setForm({ ...form, deadline: e.target.value })} />
                  </div>
                </div>
                <div>
                  <label className="font-semibold text-slate-700 block mb-1">Organization</label>
                  <input required className="w-full border border-slate-300 rounded-xl px-3 py-2" value={form.organization} onChange={(e) => setForm({ ...form, organization: e.target.value })} placeholder="e.g. Google / IEEE / Microsoft" />
                </div>
                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="font-semibold text-slate-700 block mb-1">Location</label>
                    <input className="w-full border border-slate-300 rounded-xl px-3 py-2" value={form.location} onChange={(e) => setForm({ ...form, location: e.target.value })} />
                  </div>
                  <div>
                    <label className="font-semibold text-slate-700 block mb-1">Stipend / Reward</label>
                    <input className="w-full border border-slate-300 rounded-xl px-3 py-2" value={form.stipend} onChange={(e) => setForm({ ...form, stipend: e.target.value })} />
                  </div>
                </div>
                <div>
                  <label className="font-semibold text-slate-700 block mb-1">Description</label>
                  <textarea rows="3" required className="w-full border border-slate-300 rounded-xl px-3 py-2" value={form.description} onChange={(e) => setForm({ ...form, description: e.target.value })} />
                </div>
                <button type="submit" className="w-full py-2.5 bg-blue-600 text-white font-bold rounded-xl cursor-pointer">
                  Publish Opportunity
                </button>
              </form>
            </div>
          </div>
        )}
      </div>
    </DashboardLayout>
  );
}

export default AdminOpportunities;
