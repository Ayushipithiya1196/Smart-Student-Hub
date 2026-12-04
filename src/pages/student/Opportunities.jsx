import React, { useState } from "react";
import DashboardLayout from "../../layouts/DashboardLayout";
import { useData } from "../../context/DataContext";
import {
  Briefcase,
  Search,
  Filter,
  Bookmark,
  ExternalLink,
  MapPin,
  Clock,
  Award,
  Sparkles,
  CheckCircle2,
  X,
  BookmarkCheck
} from "lucide-react";

function StudentOpportunities() {
  const { opportunities, toggleBookmarkOpportunity, showToast } = useData();

  const [searchTerm, setSearchTerm] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [showSavedOnly, setShowSavedOnly] = useState(false);
  const [activeModalOpp, setActiveModalOpp] = useState(null);

  const filteredOpps = opportunities.filter(opp => {
    const matchesSearch = opp.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                          opp.organization.toLowerCase().includes(searchTerm.toLowerCase()) ||
                          opp.skills?.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategory = selectedCategory === "All" || opp.category === selectedCategory;
    const matchesSaved = !showSavedOnly || opp.bookmarked;
    return matchesSearch && matchesCategory && matchesSaved;
  });

  const handleApplyNow = (opp) => {
    showToast(`Redirecting to ${opp.organization} portal...`, "info");
    if (opp.applyUrl) {
      window.open(opp.applyUrl, "_blank");
    }
  };

  return (
    <DashboardLayout>
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-extrabold text-slate-900 tracking-tight">Opportunities & Fellowships</h1>
          <p className="text-xs text-slate-500">Handpicked internships, hackathons, scholarships & workshops for HEI students</p>
        </div>

        <button
          onClick={() => setShowSavedOnly(!showSavedOnly)}
          className={`py-2 px-4 font-bold text-xs rounded-xl border flex items-center justify-center gap-2 transition-all ${
            showSavedOnly
              ? "bg-blue-600 text-white border-blue-600 shadow-md shadow-blue-600/20"
              : "bg-white text-slate-700 border-slate-200 hover:bg-slate-50"
          }`}
        >
          <BookmarkCheck className="w-4 h-4" />
          <span>{showSavedOnly ? "Showing Saved Only" : "Bookmarked Opportunities"}</span>
        </button>
      </div>

      {/* Toolbar Search & Filter */}
      <div className="bg-white p-4 rounded-2xl border border-slate-200/80 shadow-sm flex flex-col md:flex-row items-center gap-3">
        <div className="relative flex-1 w-full">
          <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
          <input
            type="text"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            placeholder="Search internships, hackathons, grants, or skills..."
            className="w-full bg-slate-50 border border-slate-200 rounded-xl pl-9 pr-4 py-2 text-xs text-slate-800 focus:outline-none focus:ring-2 focus:ring-blue-600"
          />
        </div>

        <select
          value={selectedCategory}
          onChange={(e) => setSelectedCategory(e.target.value)}
          className="w-full md:w-48 bg-slate-50 border border-slate-200 rounded-xl px-3 py-2 text-xs text-slate-700 focus:outline-none focus:ring-2 focus:ring-blue-600"
        >
          <option value="All">All Categories</option>
          <option value="Internship">Internship</option>
          <option value="Hackathon">Hackathon</option>
          <option value="Scholarship">Scholarship</option>
          <option value="Workshop">Workshop</option>
          <option value="Competition">Competition</option>
        </select>
      </div>

      {/* Opportunities Grid */}
      {filteredOpps.length === 0 ? (
        <div className="bg-white p-12 rounded-3xl border border-slate-200/80 text-center space-y-3">
          <Briefcase className="w-12 h-12 text-slate-300 mx-auto" />
          <h3 className="text-base font-bold text-slate-800">No Opportunities Match Your Filter</h3>
          <p className="text-xs text-slate-500 max-w-sm mx-auto">
            Try broadening your search query or reset the bookmarked filter to view all HEI listings.
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredOpps.map((opp) => (
            <div
              key={opp.id}
              className="bg-white rounded-3xl border border-slate-200/80 shadow-sm hover:shadow-md transition-all flex flex-col justify-between overflow-hidden relative group"
            >
              <div className="p-6 space-y-3">
                <div className="flex items-center justify-between">
                  <span className="px-2.5 py-0.5 text-[10px] font-bold rounded-md bg-blue-50 text-blue-700 border border-blue-200">
                    {opp.category}
                  </span>

                  <button
                    onClick={() => toggleBookmarkOpportunity(opp.id)}
                    className={`p-1.5 rounded-lg transition-colors ${
                      opp.bookmarked ? "text-blue-600 bg-blue-50" : "text-slate-400 hover:text-slate-600 hover:bg-slate-100"
                    }`}
                    title={opp.bookmarked ? "Bookmarked" : "Save Opportunity"}
                  >
                    <Bookmark className="w-4 h-4 fill-current" />
                  </button>
                </div>

                <div>
                  <h3 className="text-sm font-bold text-slate-900 line-clamp-1">{opp.title}</h3>
                  <p className="text-xs text-slate-500 font-semibold">{opp.organization}</p>
                </div>

                <div className="space-y-1 text-xs text-slate-600 bg-slate-50 p-3 rounded-2xl">
                  <p className="flex items-center gap-1.5 text-slate-700 font-medium">
                    <MapPin className="w-3.5 h-3.5 text-slate-400 shrink-0" />
                    <span className="truncate">{opp.location}</span>
                  </p>
                  <p className="flex items-center gap-1.5 text-emerald-700 font-bold">
                    <Sparkles className="w-3.5 h-3.5 text-emerald-600 shrink-0" />
                    <span>{opp.stipend}</span>
                  </p>
                </div>

                <p className="text-xs text-slate-600 line-clamp-2 leading-relaxed">{opp.description}</p>
              </div>

              {/* Card Footer Actions */}
              <div className="px-6 py-3.5 bg-slate-50 border-t border-slate-100 flex items-center justify-between text-xs">
                <span className="text-slate-400 text-[10px] flex items-center gap-1">
                  <Clock className="w-3 h-3 text-slate-400" /> Deadline: {opp.deadline}
                </span>

                <button
                  onClick={() => setActiveModalOpp(opp)}
                  className="px-3 py-1.5 bg-blue-600 hover:bg-blue-700 text-white font-bold text-xs rounded-xl shadow-sm flex items-center gap-1 transition-all cursor-pointer"
                >
                  <span>View & Apply</span>
                  <ExternalLink className="w-3 h-3" />
                </button>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Opportunity Detail Modal */}
      {activeModalOpp && (
        <div className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl max-w-xl w-full p-6 shadow-2xl space-y-5">
            <div className="flex items-center justify-between border-b border-slate-100 pb-3">
              <span className="px-2.5 py-0.5 text-[10px] font-bold rounded-md bg-blue-50 text-blue-700 border border-blue-200">
                {activeModalOpp.category} • HEI Verified Opportunity
              </span>
              <button onClick={() => setActiveModalOpp(null)} className="text-slate-400 hover:text-slate-600">
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="space-y-1">
              <h2 className="text-lg font-bold text-slate-900">{activeModalOpp.title}</h2>
              <p className="text-xs text-slate-500 font-semibold">{activeModalOpp.organization} • {activeModalOpp.location}</p>
            </div>

            <div className="p-4 bg-slate-50 rounded-2xl space-y-3 text-xs text-slate-700">
              <div>
                <span className="text-[10px] font-bold text-slate-400 uppercase block">Eligibility Criteria</span>
                <p className="font-semibold text-slate-800 mt-0.5">{activeModalOpp.eligibility}</p>
              </div>

              <div className="grid grid-cols-2 gap-2 pt-2 border-t border-slate-200">
                <div>
                  <span className="text-[10px] font-bold text-slate-400 uppercase block">Stipend / Value</span>
                  <p className="font-extrabold text-emerald-700">{activeModalOpp.stipend}</p>
                </div>
                <div>
                  <span className="text-[10px] font-bold text-slate-400 uppercase block">Application Deadline</span>
                  <p className="font-bold text-slate-800">{activeModalOpp.deadline}</p>
                </div>
              </div>

              <div className="pt-2 border-t border-slate-200">
                <span className="text-[10px] font-bold text-slate-400 uppercase block">Description</span>
                <p className="mt-1 leading-relaxed">{activeModalOpp.description}</p>
              </div>
            </div>

            <div className="flex justify-end gap-3 pt-2">
              <button
                onClick={() => setActiveModalOpp(null)}
                className="py-2.5 px-4 bg-slate-100 text-slate-700 font-bold text-xs rounded-xl"
              >
                Close
              </button>
              <button
                onClick={() => handleApplyNow(activeModalOpp)}
                className="py-2.5 px-6 bg-blue-600 hover:bg-blue-700 text-white font-bold text-xs rounded-xl shadow-md shadow-blue-600/20 flex items-center gap-1.5"
              >
                <span>Apply Now on Partner Portal</span>
                <ExternalLink className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
    </DashboardLayout>
  );
}

export default StudentOpportunities;
