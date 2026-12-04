import { useState } from "react";
import DashboardLayout from "../../layouts/DashboardLayout";
import { useAuth } from "../../context/AuthContext";
import { useData } from "../../context/DataContext";
import {
  Lock,
  RefreshCw,
  Bell,
  CheckSquare,
  Palette,
  Save,
  Eye,
  EyeOff,
  CheckCircle2,
} from "lucide-react";

const ToggleSwitch = ({ checked, onChange, label, description }) => (
  <div className="flex items-center justify-between gap-4 p-4 bg-slate-50/90 hover:bg-slate-100/80 border border-slate-200/70 rounded-2xl transition-colors">
    <div className="min-w-0">
      <p className="text-xs font-bold text-slate-800">{label}</p>
      {description && <p className="text-[11px] text-slate-500 mt-0.5">{description}</p>}
    </div>
    <button
      type="button"
      role="switch"
      aria-checked={checked}
      onClick={() => onChange(!checked)}
      className={`relative inline-flex h-6 w-11 shrink-0 cursor-pointer rounded-full border-2 border-transparent transition-colors duration-200 focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:ring-offset-2 ${
        checked ? "bg-emerald-600" : "bg-slate-300"
      }`}
    >
      <span
        className={`pointer-events-none inline-block h-5 w-5 transform rounded-full bg-white shadow ring-0 transition duration-200 ${
          checked ? "translate-x-5" : "translate-x-0"
        }`}
      />
    </button>
  </div>
);

function FacultySettings() {
  const { user, userSettings, changePassword, updateUserSettings } = useAuth();
  const { resetDemoData, showToast } = useData();

  const [activeTab, setActiveTab] = useState("workflow");
  const [currentPassword, setCurrentPassword] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [showPw, setShowPw] = useState(false);
  const [pwLoading, setPwLoading] = useState(false);

  const [facultyDraft, setFacultyDraft] = useState(null);
  const [notifDraft, setNotifDraft] = useState(null);
  const [appearanceDraft, setAppearanceDraft] = useState(null);
  const facultyPreferences = facultyDraft ?? userSettings.facultyPreferences;
  const notifications = notifDraft ?? userSettings.notifications;
  const appearance = appearanceDraft ?? userSettings.appearance;
  const setFacultyPreferences = setFacultyDraft;
  const setNotifications = setNotifDraft;
  const setAppearance = setAppearanceDraft;
  const [saving, setSaving] = useState(false);
  const [confirmReset, setConfirmReset] = useState(false);

  const handlePasswordSubmit = async (e) => {
    e.preventDefault();
    if (!currentPassword) {
      showToast("Please enter your current password.", "error");
      return;
    }
    if (newPassword.length < 6) {
      showToast("New password must be at least 6 characters long.", "error");
      return;
    }
    if (newPassword !== confirmPassword) {
      showToast("Passwords do not match.", "error");
      return;
    }
    setPwLoading(true);
    try {
      await changePassword(currentPassword, newPassword);
      showToast("Faculty account password updated successfully!", "success");
      setCurrentPassword("");
      setNewPassword("");
      setConfirmPassword("");
    } catch (err) {
      showToast(err.message || "Failed to update password.", "error");
    } finally {
      setPwLoading(false);
    }
  };

  const savePrefs = async (payload, label) => {
    setSaving(true);
    try {
      const res = await updateUserSettings(payload);
      setFacultyDraft(null);
      setNotifDraft(null);
      setAppearanceDraft(null);
      showToast(res?.synced ? `${label} saved & synced to database!` : `${label} saved!`, "success");
    } catch (err) {
      showToast(err.message || "Failed to save settings.", "error");
    } finally {
      setSaving(false);
    }
  };

  const tabs = [
    { id: "workflow", label: "Verification Workflow", icon: CheckSquare },
    { id: "notifications", label: "Notifications", icon: Bell },
    { id: "appearance", label: "Appearance", icon: Palette },
    { id: "security", label: "Security", icon: Lock },
    { id: "demo", label: "Demo State", icon: RefreshCw },
  ];

  return (
    <DashboardLayout>
      <div className="max-w-5xl mx-auto space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
          <div>
            <h1 className="text-2xl font-extrabold text-slate-900 tracking-tight">Faculty Account Settings</h1>
            <p className="text-xs text-slate-500 mt-0.5">
              Configure review queue rules, alert channels, interface display, and account security
            </p>
          </div>
          <div className="flex items-center gap-2 px-3 py-1.5 bg-emerald-50 border border-emerald-200 rounded-xl text-[11px] font-bold text-emerald-700 w-fit">
            <CheckCircle2 className="w-3.5 h-3.5" />
            <span>{user?.department || "Faculty Reviewer"}</span>
          </div>
        </div>

        {/* Tabs */}
        <div className="flex flex-wrap gap-2 bg-white p-2.5 rounded-2xl border border-slate-200/80 shadow-sm">
          {tabs.map((t) => {
            const Icon = t.icon;
            const active = activeTab === t.id;
            return (
              <button
                key={t.id}
                type="button"
                onClick={() => setActiveTab(t.id)}
                className={`flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs font-bold transition-all cursor-pointer ${
                  active
                    ? "bg-emerald-600 text-white shadow-sm"
                    : "text-slate-600 hover:bg-slate-100 hover:text-slate-900"
                }`}
              >
                <Icon className="w-3.5 h-3.5" />
                <span>{t.label}</span>
              </button>
            );
          })}
        </div>

        {activeTab === "workflow" && (
          <div className="bg-white p-6 sm:p-8 rounded-3xl border border-slate-200/80 shadow-sm space-y-6">
            <h3 className="text-sm font-bold text-slate-900 border-b border-slate-100 pb-3 flex items-center gap-2">
              <CheckSquare className="w-4 h-4 text-emerald-600" /> Verification Queue Preferences
            </h3>

            <div className="space-y-4">
              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1.5">Default Pending Queue Sort Order</label>
                <select
                  value={facultyPreferences.defaultReviewSort}
                  onChange={(e) => setFacultyPreferences({ ...facultyPreferences, defaultReviewSort: e.target.value })}
                  className="w-full sm:w-72 bg-slate-50 border border-slate-300 rounded-xl px-4 py-3 text-sm focus:bg-white focus:ring-2 focus:ring-emerald-600"
                >
                  <option value="newest">Newest Submissions First</option>
                  <option value="oldest">Oldest Pending First (SLA Priority)</option>
                  <option value="credits">Highest Credit Value First</option>
                </select>
              </div>

              <ToggleSwitch
                checked={facultyPreferences.requireRemarksOnReject}
                onChange={(v) => setFacultyPreferences({ ...facultyPreferences, requireRemarksOnReject: v })}
                label="Require Mandatory Remarks on Rejection"
                description="Ensure students always receive actionable feedback before resubmitting"
              />

              <ToggleSwitch
                checked={facultyPreferences.autoApproveVerifiedCerts}
                onChange={(v) => setFacultyPreferences({ ...facultyPreferences, autoApproveVerifiedCerts: v })}
                label="Fast-Track AI-Verified Certificates"
                description="Highlight submissions whose digital certificate signature passes automated checks"
              />
            </div>

            <div className="flex justify-end pt-2">
              <button
                type="button"
                disabled={saving}
                onClick={() => savePrefs({ facultyPreferences }, "Workflow preferences")}
                className="py-3 px-6 bg-emerald-600 hover:bg-emerald-700 disabled:opacity-60 text-white font-bold text-xs rounded-xl shadow-md flex items-center gap-2 cursor-pointer"
              >
                <Save className="w-4 h-4" />
                <span>{saving ? "Saving..." : "Save Workflow Rules"}</span>
              </button>
            </div>
          </div>
        )}

        {activeTab === "notifications" && (
          <div className="bg-white p-6 sm:p-8 rounded-3xl border border-slate-200/80 shadow-sm space-y-6">
            <h3 className="text-sm font-bold text-slate-900 border-b border-slate-100 pb-3 flex items-center gap-2">
              <Bell className="w-4 h-4 text-emerald-600" /> Faculty Alert Preferences
            </h3>

            <div className="space-y-3">
              <ToggleSwitch
                checked={notifications.inApp}
                onChange={(v) => setNotifications({ ...notifications, inApp: v })}
                label="Real-Time Submission Alerts"
                description="Show in-app alerts whenever a student in your department submits an activity"
              />
              <ToggleSwitch
                checked={notifications.emailDigest}
                onChange={(v) => setNotifications({ ...notifications, emailDigest: v })}
                label="Daily Pending Queue Digest"
                description="Receive a summary of pending verifications awaiting your review"
              />
              <ToggleSwitch
                checked={notifications.approvalAlerts}
                onChange={(v) => setNotifications({ ...notifications, approvalAlerts: v })}
                label="Resubmission Alerts"
                description="Get notified immediately when a student resubmits a previously rejected record"
              />
            </div>

            <div className="flex justify-end pt-2">
              <button
                type="button"
                disabled={saving}
                onClick={() => savePrefs({ notifications }, "Notification preferences")}
                className="py-3 px-6 bg-emerald-600 hover:bg-emerald-700 disabled:opacity-60 text-white font-bold text-xs rounded-xl shadow-md flex items-center gap-2 cursor-pointer"
              >
                <Save className="w-4 h-4" />
                <span>{saving ? "Saving..." : "Save Alert Settings"}</span>
              </button>
            </div>
          </div>
        )}

        {activeTab === "appearance" && (
          <div className="bg-white p-6 sm:p-8 rounded-3xl border border-slate-200/80 shadow-sm space-y-6">
            <h3 className="text-sm font-bold text-slate-900 border-b border-slate-100 pb-3 flex items-center gap-2">
              <Palette className="w-4 h-4 text-emerald-600" /> Display & Theme
            </h3>

            <div className="grid grid-cols-3 gap-3">
              {[
                { id: "light", title: "Light", desc: "Clean daylight theme" },
                { id: "dark", title: "Dark", desc: "Reduced eye strain" },
                { id: "system", title: "System", desc: "Follow OS setting" },
              ].map((opt) => (
                <button
                  key={opt.id}
                  type="button"
                  onClick={() => {
                    const next = { ...appearance, theme: opt.id };
                    setAppearance(next);
                    updateUserSettings({ appearance: next });
                  }}
                  className={`p-3.5 rounded-2xl border text-left transition-all cursor-pointer ${
                    appearance.theme === opt.id
                      ? "border-emerald-600 bg-emerald-50/70 ring-2 ring-emerald-600/20"
                      : "border-slate-200 hover:border-slate-300 bg-slate-50/60"
                  }`}
                >
                  <p className="text-xs font-bold text-slate-900">{opt.title}</p>
                  <p className="text-[11px] text-slate-500 mt-0.5">{opt.desc}</p>
                </button>
              ))}
            </div>

            <ToggleSwitch
              checked={appearance.compactMode}
              onChange={(v) => {
                const next = { ...appearance, compactMode: v };
                setAppearance(next);
                updateUserSettings({ appearance: next });
              }}
              label="Compact Approval Table Density"
              description="Fit more verification rows on screen simultaneously"
            />
          </div>
        )}

        {activeTab === "security" && (
          <div className="bg-white p-6 sm:p-8 rounded-3xl border border-slate-200/80 shadow-sm space-y-6">
            <h3 className="text-sm font-bold text-slate-900 border-b border-slate-100 pb-3 flex items-center gap-2">
              <Lock className="w-4 h-4 text-emerald-600" /> Security Settings
            </h3>

            <form onSubmit={handlePasswordSubmit} className="space-y-4">
              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1.5">Current Password</label>
                <div className="relative">
                  <input
                    type={showPw ? "text" : "password"}
                    required
                    value={currentPassword}
                    onChange={(e) => setCurrentPassword(e.target.value)}
                    placeholder="Enter current password"
                    className="w-full bg-slate-50 border border-slate-300 rounded-xl px-4 py-3 pr-11 text-sm focus:bg-white focus:ring-2 focus:ring-emerald-600 focus:outline-none"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPw(!showPw)}
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-700 cursor-pointer"
                  >
                    {showPw ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                  </button>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1.5">New Password</label>
                  <input
                    type="password"
                    required
                    minLength={6}
                    value={newPassword}
                    onChange={(e) => setNewPassword(e.target.value)}
                    placeholder="Minimum 6 characters"
                    className="w-full bg-slate-50 border border-slate-300 rounded-xl px-4 py-3 text-sm focus:bg-white focus:ring-2 focus:ring-emerald-600 focus:outline-none"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1.5">Confirm New Password</label>
                  <input
                    type="password"
                    required
                    minLength={6}
                    value={confirmPassword}
                    onChange={(e) => setConfirmPassword(e.target.value)}
                    placeholder="Re-enter new password"
                    className="w-full bg-slate-50 border border-slate-300 rounded-xl px-4 py-3 text-sm focus:bg-white focus:ring-2 focus:ring-emerald-600 focus:outline-none"
                  />
                </div>
              </div>

              <div className="flex justify-end pt-2">
                <button
                  type="submit"
                  disabled={pwLoading}
                  className="py-3 px-6 bg-emerald-600 hover:bg-emerald-700 disabled:opacity-60 text-white font-bold text-xs rounded-xl shadow-md flex items-center gap-2 cursor-pointer"
                >
                  <Save className="w-4 h-4" />
                  <span>{pwLoading ? "Updating..." : "Update Password"}</span>
                </button>
              </div>
            </form>
          </div>
        )}

        {activeTab === "demo" && (
          <div className="bg-white p-6 sm:p-8 rounded-3xl border border-slate-200/80 shadow-sm space-y-5">
            <h3 className="text-sm font-bold text-slate-900 border-b border-slate-100 pb-3 flex items-center gap-2">
              <RefreshCw className="w-4 h-4 text-rose-600" /> Demo State Control
            </h3>
            <p className="text-xs text-slate-600 leading-relaxed">
              Reset local browser storage back to the initial seeded mock dataset (sample activities, certificates, and pending reviews).
            </p>
            {!confirmReset ? (
              <button
                type="button"
                onClick={() => setConfirmReset(true)}
                className="py-2.5 px-4 bg-rose-50 border border-rose-200 text-rose-700 font-bold text-xs rounded-xl hover:bg-rose-100 cursor-pointer flex items-center gap-2"
              >
                <RefreshCw className="w-4 h-4" /> Reset Demo Data
              </button>
            ) : (
              <div className="p-3 bg-rose-50 border border-rose-200 rounded-xl flex items-center justify-between gap-3">
                <span className="text-xs font-bold text-rose-800">Confirm resetting local demo data?</span>
                <div className="flex gap-2">
                  <button
                    type="button"
                    onClick={() => {
                      resetDemoData();
                      setConfirmReset(false);
                    }}
                    className="px-3 py-1.5 bg-rose-600 text-white text-xs font-bold rounded-lg cursor-pointer"
                  >
                    Yes, Reset
                  </button>
                  <button
                    type="button"
                    onClick={() => setConfirmReset(false)}
                    className="px-3 py-1.5 bg-white border border-slate-300 text-slate-700 text-xs font-bold rounded-lg cursor-pointer"
                  >
                    Cancel
                  </button>
                </div>
              </div>
            )}
          </div>
        )}
      </div>
    </DashboardLayout>
  );
}

export default FacultySettings;
