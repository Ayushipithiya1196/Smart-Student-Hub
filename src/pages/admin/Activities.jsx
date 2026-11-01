import React, { useState } from "react";
import { useData } from "../../context/DataContext";
import { formatDate, getStatusBadgeClass, getCategoryBadgeClass } from "../../utils/helpers";
import {
  Layers,
  Search,
  Filter,
  Eye,
  Trash2,
  AlertCircle,
  ShieldCheck,
  Building,
  Award
} from "lucide-react";

function AdminActivities() {
  const { activities, deleteActivity } = useData();

  const [searchTerm, setSearchTerm] = useState("");
  const [selectedDept, setSelectedDept] = useState("All");
  const [selectedStatus, setSelectedStatus] = useState("All");
  const [selectedCategory, setSelectedCategory] = useState("All");

  const filteredActs = activities.filter(act => {
    const matchesSearch = act.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                          act.studentName.toLowerCase().includes(searchTerm.toLowerCase()) ||
                          act.organization.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesDept = selectedDept === "All" || act.department === selectedDept;
    const matchesStatus = selectedStatus === "All" || act.status === selectedStatus;
    const matchesCategory = selectedCategory === "All" || act.category === selectedCategory;
    return matchesSearch && matchesDept && matchesStatus && matchesCategory;
  });

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-extrabold text-slate-900 tracking-tight">Master HEI Activity Directory</h1>
          <p className="text-xs text-slate-500">Centralized database of all submitted, pending, and approved student records</p>
        </div>

        <span className="px-3 py-1 bg-indigo-50 text-indigo-800 border border-indigo-200 text-xs font-bold rounded-xl">
          {filteredActs.length} Total Master Records
        </span>
      </div>

      {/* Toolbar Filters */}
      <div className="bg-white p-4 rounded-2xl border border-slate-200/80 shadow-sm flex flex-col md:flex-row items-center gap-3">
        <div className="relative flex-1 w-full">
          <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
          <input
            type="text"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            placeholder="Search by student, activity title, or host..."
            className="w-full bg-slate-50 border border-slate-200 rounded-xl pl-9 pr-4 py-2 text-xs text-slate-800 focus:outline-none focus:ring-2 focus:ring-indigo-600"
          />
        </div>

        <select
          value={selectedDept}
          onChange={(e) => setSelectedDept(e.target.value)}
          className="w-full md:w-44 bg-slate-50 border border-slate-200 rounded-xl px-3 py-2 text-xs text-slate-700 focus:outline-none focus:ring-2 focus:ring-indigo-600"
        >
          <option value="All">All Departments</option>
          <option value="Computer Science & Engineering">Computer Science</option>
          <option value="Electronics & Communication">Electronics</option>
          <option value="Mechanical Engineering">Mechanical</option>
        </select>

        <select
          value={selectedStatus}
          onChange={(e) => setSelectedStatus(e.target.value)}
          className="w-full md:w-36 bg-slate-50 border border-slate-200 rounded-xl px-3 py-2 text-xs text-slate-700 focus:outline-none focus:ring-2 focus:ring-indigo-600"
        >
          <option value="All">All Statuses</option>
          <option value="Approved">Approved</option>
          <option value="Pending">Pending</option>
          <option value="Rejected">Rejected</option>
        </select>
      </div>

      {/* Master Table */}
      <div className="bg-white rounded-3xl border border-slate-200/80 shadow-sm overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead className="bg-slate-50 border-b border-slate-200 text-slate-500 font-bold uppercase tracking-wider">
              <tr>
                <th className="p-4">Student & Roll</th>
                <th className="p-4">Activity Title</th>
                <th className="p-4">Department</th>
                <th className="p-4">Category</th>
                <th className="p-4">Status</th>
                <th className="p-4 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 text-slate-700">
              {filteredActs.map((act) => (
                <tr key={act.id} className="hover:bg-slate-50/60 transition-colors">
                  <td className="p-4">
                    <p className="font-bold text-slate-900">{act.studentName}</p>
                    <p className="text-[10px] text-slate-400 font-mono">{act.studentId}</p>
                  </td>

                  <td className="p-4">
                    <p className="font-bold text-slate-900">{act.title}</p>
                    <p className="text-[11px] text-slate-500">{act.organization}</p>
                  </td>

                  <td className="p-4 font-semibold text-slate-700">{act.department}</td>

                  <td className="p-4">
                    <span className={`px-2 py-0.5 text-[10px] font-bold rounded border ${getCategoryBadgeClass(act.category)}`}>
                      {act.category}
                    </span>
                  </td>

                  <td className="p-4">
                    <span className={`px-2.5 py-0.5 text-[10px] font-bold rounded-full border ${getStatusBadgeClass(act.status)}`}>
                      {act.status}
                    </span>
                  </td>

                  <td className="p-4 text-right">
                    <button
                      onClick={() => deleteActivity(act.id)}
                      className="p-1.5 text-rose-500 hover:bg-rose-50 rounded-lg"
                      title="Admin Override Remove"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

export default AdminActivities;
