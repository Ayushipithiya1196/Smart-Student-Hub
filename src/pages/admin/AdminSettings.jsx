import React, { useState } from "react";
import { useAuth } from "../../context/AuthContext";
import { useData } from "../../context/DataContext";
import { Settings, Lock, RefreshCw, Building, ShieldCheck } from "lucide-react";

function AdminSettings() {
  const { user } = useAuth();
  const { resetDemoData, showToast } = useData();

  const [heiName, setHeiName] = useState("National Institute of Higher Education");
  const [academicYear, setAcademicYear] = useState("2024-2025");

  const handleSaveConfig = (e) => {
    e.preventDefault();
    showToast("HEI Platform configuration updated successfully.", "success");
  };

  return (
    <div className="max-w-4xl mx-auto space-y-6">
      <div>
        <h1 className="text-2xl font-extrabold text-slate-900 tracking-tight">System & HEI Settings</h1>
        <p className="text-xs text-slate-500">Configure institution branding, academic terms, and environment state</p>
      </div>

      <form onSubmit={handleSaveConfig} className="bg-white p-6 rounded-3xl border border-slate-200/80 shadow-sm space-y-4">
        <h3 className="text-sm font-bold text-slate-900 border-b border-slate-100 pb-3 flex items-center gap-2">
          <Building className="w-4 h-4 text-indigo-600" /> Institution Profile
        </h3>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs">
          <div>
            <label className="block font-semibold text-slate-700 mb-1">HEI Name</label>
            <input
              type="text"
              value={heiName}
              onChange={(e) => setHeiName(e.target.value)}
              className="w-full bg-slate-50 border border-slate-300 rounded-xl p-2.5"
            />
          </div>

          <div>
            <label className="block font-semibold text-slate-700 mb-1">Active Academic Term</label>
            <input
              type="text"
              value={academicYear}
              onChange={(e) => setAcademicYear(e.target.value)}
              className="w-full bg-slate-50 border border-slate-300 rounded-xl p-2.5"
            />
          </div>
        </div>

        <div className="flex justify-end pt-2">
          <button type="submit" className="py-2.5 px-5 bg-indigo-600 text-white font-bold text-xs rounded-xl shadow-md">
            Save HEI Settings
          </button>
        </div>
      </form>

      <div className="bg-white p-6 rounded-3xl border border-slate-200/80 shadow-sm space-y-4">
        <h3 className="text-sm font-bold text-slate-900 border-b border-slate-100 pb-3 flex items-center gap-2">
          <RefreshCw className="w-4 h-4 text-rose-600" /> Reset Demo Platform State
        </h3>
        <p className="text-xs text-slate-600">Reset LocalStorage back to initial seeded database for testing.</p>
        <button
          onClick={resetDemoData}
          className="py-2.5 px-4 bg-rose-50 border border-rose-200 text-rose-700 font-bold text-xs rounded-xl hover:bg-rose-100"
        >
          Reset All Demo Data
        </button>
      </div>
    </div>
  );
}

export default AdminSettings;
