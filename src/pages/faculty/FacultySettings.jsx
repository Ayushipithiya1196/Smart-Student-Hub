import React, { useState } from "react";
import DashboardLayout from "../../layouts/DashboardLayout";
import { useAuth } from "../../context/AuthContext";
import { useData } from "../../context/DataContext";
import { Lock, RefreshCw } from "lucide-react";

function FacultySettings() {
  const { changePassword } = useAuth();
  const { resetDemoData, showToast } = useData();
  const [currentPassword, setCurrentPassword] = useState("");
  const [password, setPassword] = useState("");

  const handlePasswordSubmit = async (e) => {
    e.preventDefault();
    try {
      await changePassword(currentPassword || "password123", password);
      showToast("Faculty account password updated successfully!", "success");
      setCurrentPassword("");
      setPassword("");
    } catch (err) {
      showToast(err.message || "Failed to update password.", "error");
    }
  };

  return (
    <DashboardLayout>
      <div className="max-w-4xl mx-auto space-y-6">
        <div>
          <h1 className="text-2xl font-extrabold text-slate-900 tracking-tight">Faculty Account Settings</h1>
          <p className="text-xs text-slate-500">Manage verification preferences and account security</p>
        </div>

        <div className="bg-white p-6 rounded-3xl border border-slate-200/80 shadow-sm space-y-4">
          <h3 className="text-sm font-bold text-slate-900 border-b border-slate-100 pb-3 flex items-center gap-2">
            <Lock className="w-4 h-4 text-emerald-600" /> Security Settings
          </h3>

          <form onSubmit={handlePasswordSubmit} className="space-y-4">
            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">Current Password</label>
              <input
                type="password"
                value={currentPassword}
                onChange={(e) => setCurrentPassword(e.target.value)}
                placeholder="Enter current password"
                className="w-full bg-slate-50 border border-slate-300 rounded-xl p-2.5 text-xs focus:bg-white focus:ring-2 focus:ring-emerald-600"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">New Password</label>
              <input
                type="password"
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Enter new password"
                className="w-full bg-slate-50 border border-slate-300 rounded-xl p-2.5 text-xs focus:bg-white focus:ring-2 focus:ring-emerald-600"
              />
            </div>
            <button type="submit" className="py-2.5 px-5 bg-emerald-600 text-white font-bold text-xs rounded-xl shadow-md cursor-pointer">
              Update Password
            </button>
          </form>
        </div>

        <div className="bg-white p-6 rounded-3xl border border-slate-200/80 shadow-sm space-y-4">
          <h3 className="text-sm font-bold text-slate-900 border-b border-slate-100 pb-3 flex items-center gap-2">
            <RefreshCw className="w-4 h-4 text-rose-600" /> Demo State Control
          </h3>
          <button
            onClick={resetDemoData}
            className="py-2.5 px-4 bg-rose-50 border border-rose-200 text-rose-700 font-bold text-xs rounded-xl hover:bg-rose-100 cursor-pointer"
          >
            Reset Demo Data
          </button>
        </div>
      </div>
    </DashboardLayout>
  );
}

export default FacultySettings;
