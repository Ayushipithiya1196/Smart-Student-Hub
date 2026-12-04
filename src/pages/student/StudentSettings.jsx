import { useState } from "react";
import { Link } from "react-router-dom";
import DashboardLayout from "../../layouts/DashboardLayout";
import { useAuth } from "../../context/AuthContext";
import { useData } from "../../context/DataContext";
import { api } from "../../services/api";
import {
  Lock,
  Bell,
  RefreshCw,
  Shield,
  Save,
  Eye,
  EyeOff,
  Palette,
  Globe,
  Download,
  Copy,
  ExternalLink,
  CheckCircle2,
  RotateCcw,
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
      className={`relative inline-flex h-6 w-11 shrink-0 cursor-pointer rounded-full border-2 border-transparent transition-colors duration-200 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 ${
        checked ? "bg-blue-600" : "bg-slate-300"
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

const getPasswordStrength = (pw) => {
  if (!pw) return { label: "", pct: 0, color: "bg-slate-200" };
  let score = 0;
  if (pw.length >= 6) score++;
  if (pw.length >= 10) score++;
  if (/[A-Z]/.test(pw) && /[a-z]/.test(pw)) score++;
  if (/[0-9]/.test(pw)) score++;
  if (/[^A-Za-z0-9]/.test(pw)) score++;
  if (score <= 2) return { label: "Weak", pct: 33, color: "bg-rose-500" };
  if (score <= 3) return { label: "Fair", pct: 66, color: "bg-amber-500" };
  return { label: "Strong", pct: 100, color: "bg-emerald-500" };
};

function StudentSettings() {
  const { user, userSettings, changePassword, updateUserSettings, resetUserSettings } = useAuth();
  const { activities, certificates, resetDemoData, showToast } = useData();

  const [activeTab, setActiveTab] = useState("security");

  // Password form state
  const [currentPassword, setCurrentPassword] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [showCurrentPw, setShowCurrentPw] = useState(false);
  const [showNewPw, setShowNewPw] = useState(false);
  const [pwLoading, setPwLoading] = useState(false);

  // Draft preferences layered on top of AuthContext userSettings
  const [notifDraft, setNotifDraft] = useState(null);
  const [privacyDraft, setPrivacyDraft] = useState(null);
  const [appearanceDraft, setAppearanceDraft] = useState(null);
  const notifications = notifDraft ?? userSettings.notifications;
  const privacy = privacyDraft ?? userSettings.privacy;
  const appearance = appearanceDraft ?? userSettings.appearance;
  const setNotifications = setNotifDraft;
  const setPrivacy = setPrivacyDraft;
  const setAppearance = setAppearanceDraft;
  const [savingPrefs, setSavingPrefs] = useState(false);
  const [confirmReset, setConfirmReset] = useState(false);
  const [exporting, setExporting] = useState(false);

  const studentId = user?.studentId || user?.id || "CS2022045";
  const publicPortfolioUrl = `${window.location.origin}/portfolio/public/${studentId}`;
  const pwStrength = getPasswordStrength(newPassword);

  const handlePasswordSubmit = async (e) => {
    e.preventDefault();
    if (newPassword.length < 6) {
      showToast("New password must be at least 6 characters long.", "error");
      return;
    }
    if (newPassword !== confirmPassword) {
      showToast("New password and confirmation do not match.", "error");
      return;
    }
    setPwLoading(true);
    try {
      await changePassword(currentPassword, newPassword);
      showToast("Password updated successfully!", "success");
      setCurrentPassword("");
      setNewPassword("");
      setConfirmPassword("");
    } catch (err) {
      showToast(err.message || "Failed to update password.", "error");
    } finally {
      setPwLoading(false);
    }
  };

  const handleSavePreferences = async (sectionPayload, label = "Preferences") => {
    setSavingPrefs(true);
    try {
      const res = await updateUserSettings(sectionPayload);
      setNotifDraft(null);
      setPrivacyDraft(null);
      setAppearanceDraft(null);
      showToast(
        res?.synced
          ? `${label} saved and synced to server!`
          : `${label} saved!`,
        "success"
      );
    } catch (err) {
      showToast(err.message || "Could not save preferences.", "error");
    } finally {
      setSavingPrefs(false);
    }
  };

  const handleCopyLink = async () => {
    try {
      await navigator.clipboard.writeText(publicPortfolioUrl);
      showToast("Public portfolio link copied to clipboard!", "success");
    } catch {
      showToast("Could not copy link automatically.", "warning");
    }
  };

  const handleExportData = async () => {
    setExporting(true);
    try {
      let exportPayload = null;
      if (user?.token) {
        try {
          const res = await api.auth.exportMyData();
          if (res?.success && res.data) exportPayload = res.data;
        } catch {
          // Fall back to local state snapshot when backend is offline
        }
      }
      if (!exportPayload) {
        exportPayload = {
          exportedAt: new Date().toISOString(),
          account: user,
          preferences: userSettings,
          activities,
          certificates,
        };
      }
      const blob = new Blob([JSON.stringify(exportPayload, null, 2)], { type: "application/json" });
      const url = URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = url;
      a.download = `smart_student_hub_${studentId}_data.json`;
      a.click();
      URL.revokeObjectURL(url);
      showToast("Account data exported as JSON!", "success");
    } finally {
      setExporting(false);
    }
  };

  const tabs = [
    { id: "security", label: "Security", icon: Lock },
    { id: "notifications", label: "Notifications", icon: Bell },
    { id: "privacy", label: "Portfolio Privacy", icon: Shield },
    { id: "appearance", label: "Appearance", icon: Palette },
    { id: "data", label: "Data & Demo", icon: RefreshCw },
  ];

  return (
    <DashboardLayout>
      <div className="max-w-5xl mx-auto space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
          <div>
            <h1 className="text-2xl font-extrabold text-slate-900 tracking-tight">Account & Platform Settings</h1>
            <p className="text-xs text-slate-500 mt-0.5">
              Manage security credentials, notification rules, portfolio visibility, and display preferences
            </p>
          </div>
          <div className="flex items-center gap-2 px-3 py-1.5 bg-emerald-50 border border-emerald-200 rounded-xl text-[11px] font-bold text-emerald-700 w-fit">
            <CheckCircle2 className="w-3.5 h-3.5" />
            <span>{user?.token ? "Cloud Synced Profile" : "Local Session Active"}</span>
          </div>
        </div>

        {/* Navigation Tabs */}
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
                    ? "bg-blue-600 text-white shadow-sm"
                    : "text-slate-600 hover:bg-slate-100 hover:text-slate-900"
                }`}
              >
                <Icon className="w-3.5 h-3.5" />
                <span>{t.label}</span>
              </button>
            );
          })}
        </div>

        {/* Security Tab */}
        {activeTab === "security" && (
          <form onSubmit={handlePasswordSubmit} className="bg-white p-6 sm:p-8 rounded-3xl border border-slate-200/80 shadow-sm space-y-6">
            <div className="border-b border-slate-100 pb-3 flex items-center justify-between">
              <h3 className="text-sm font-bold text-slate-900 flex items-center gap-2">
                <Lock className="w-4 h-4 text-blue-600" />
                Change Account Password
              </h3>
              <span className="text-[11px] text-slate-400 font-medium">{user?.email}</span>
            </div>

            <div className="space-y-4">
              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1.5">Current Password</label>
                <div className="relative">
                  <input
                    type={showCurrentPw ? "text" : "password"}
                    required
                    value={currentPassword}
                    onChange={(e) => setCurrentPassword(e.target.value)}
                    placeholder="Enter current password"
                    className="w-full bg-slate-50 border border-slate-300 rounded-xl px-4 py-3 pr-11 text-sm focus:bg-white focus:ring-2 focus:ring-blue-600 focus:outline-none"
                  />
                  <button
                    type="button"
                    onClick={() => setShowCurrentPw(!showCurrentPw)}
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-700 cursor-pointer"
                  >
                    {showCurrentPw ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                  </button>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1.5">New Password</label>
                  <div className="relative">
                    <input
                      type={showNewPw ? "text" : "password"}
                      required
                      minLength={6}
                      value={newPassword}
                      onChange={(e) => setNewPassword(e.target.value)}
                      placeholder="Minimum 6 characters"
                      className="w-full bg-slate-50 border border-slate-300 rounded-xl px-4 py-3 pr-11 text-sm focus:bg-white focus:ring-2 focus:ring-blue-600 focus:outline-none"
                    />
                    <button
                      type="button"
                      onClick={() => setShowNewPw(!showNewPw)}
                      className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-700 cursor-pointer"
                    >
                      {showNewPw ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                    </button>
                  </div>
                  {newPassword && (
                    <div className="mt-2 space-y-1">
                      <div className="h-1.5 w-full bg-slate-100 rounded-full overflow-hidden">
                        <div className={`h-full transition-all ${pwStrength.color}`} style={{ width: `${pwStrength.pct}%` }} />
                      </div>
                      <p className="text-[10px] font-semibold text-slate-500">Password strength: {pwStrength.label}</p>
                    </div>
                  )}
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
                    className="w-full bg-slate-50 border border-slate-300 rounded-xl px-4 py-3 text-sm focus:bg-white focus:ring-2 focus:ring-blue-600 focus:outline-none"
                  />
                  {confirmPassword && confirmPassword !== newPassword && (
                    <p className="text-[11px] text-rose-600 font-medium mt-1">Passwords do not match</p>
                  )}
                </div>
              </div>
            </div>

            <div className="flex justify-end pt-2">
              <button
                type="submit"
                disabled={pwLoading}
                className="py-3 px-6 bg-blue-600 hover:bg-blue-700 disabled:opacity-60 text-white font-bold text-xs rounded-xl shadow-md flex items-center gap-2 cursor-pointer"
              >
                <Save className="w-4 h-4" />
                <span>{pwLoading ? "Updating..." : "Update Password"}</span>
              </button>
            </div>
          </form>
        )}

        {/* Notifications Tab */}
        {activeTab === "notifications" && (
          <div className="bg-white p-6 sm:p-8 rounded-3xl border border-slate-200/80 shadow-sm space-y-6">
            <h3 className="text-sm font-bold text-slate-900 border-b border-slate-100 pb-3 flex items-center gap-2">
              <Bell className="w-4 h-4 text-blue-600" />
              Notification Preferences
            </h3>

            <div className="space-y-3">
              <ToggleSwitch
                checked={notifications.inApp}
                onChange={(v) => setNotifications({ ...notifications, inApp: v })}
                label="In-App Verification Alerts"
                description="Instant banner and bell alerts when faculty reviews your submitted achievements"
              />
              <ToggleSwitch
                checked={notifications.emailDigest}
                onChange={(v) => setNotifications({ ...notifications, emailDigest: v })}
                label="Weekly Email Digest"
                description="Receive a weekly summary of credit milestones, portfolio views, and verification status"
              />
              <ToggleSwitch
                checked={notifications.opportunityAlerts}
                onChange={(v) => setNotifications({ ...notifications, opportunityAlerts: v })}
                label="Curated Opportunity Alerts"
                description="Get notified when new internships, hackathons, or scholarships match your skills"
              />
              <ToggleSwitch
                checked={notifications.approvalAlerts}
                onChange={(v) => setNotifications({ ...notifications, approvalAlerts: v })}
                label="Certificate Issuance Alerts"
                description="Notify immediately when a digital certificate badge is verified by faculty"
              />
            </div>

            <div className="flex justify-end pt-2">
              <button
                type="button"
                disabled={savingPrefs}
                onClick={() => handleSavePreferences({ notifications }, "Notification preferences")}
                className="py-3 px-6 bg-blue-600 hover:bg-blue-700 disabled:opacity-60 text-white font-bold text-xs rounded-xl shadow-md flex items-center gap-2 cursor-pointer"
              >
                <Save className="w-4 h-4" />
                <span>{savingPrefs ? "Saving..." : "Save Notification Preferences"}</span>
              </button>
            </div>
          </div>
        )}

        {/* Portfolio Privacy Tab */}
        {activeTab === "privacy" && (
          <div className="bg-white p-6 sm:p-8 rounded-3xl border border-slate-200/80 shadow-sm space-y-6">
            <h3 className="text-sm font-bold text-slate-900 border-b border-slate-100 pb-3 flex items-center gap-2">
              <Shield className="w-4 h-4 text-blue-600" />
              Digital Portfolio & Privacy Controls
            </h3>

            <div className="p-4 bg-blue-50/70 border border-blue-200/80 rounded-2xl flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <div className="min-w-0">
                <p className="text-[11px] font-bold text-blue-900 uppercase tracking-wider">Shareable Public Portfolio URL</p>
                <p className="text-xs font-mono text-blue-700 truncate mt-0.5">{publicPortfolioUrl}</p>
              </div>
              <div className="flex items-center gap-2 shrink-0">
                <button
                  type="button"
                  onClick={handleCopyLink}
                  className="px-3 py-1.5 bg-white hover:bg-blue-50 border border-blue-200 text-blue-700 text-xs font-bold rounded-xl flex items-center gap-1.5 cursor-pointer"
                >
                  <Copy className="w-3.5 h-3.5" /> Copy
                </button>
                <Link
                  to={`/portfolio/public/${studentId}`}
                  className="px-3 py-1.5 bg-blue-600 hover:bg-blue-700 text-white text-xs font-bold rounded-xl flex items-center gap-1.5"
                >
                  <ExternalLink className="w-3.5 h-3.5" /> Preview
                </Link>
              </div>
            </div>

            <div className="space-y-3">
              <ToggleSwitch
                checked={privacy.publicPortfolio}
                onChange={(v) => setPrivacy({ ...privacy, publicPortfolio: v })}
                label="Public Verified Portfolio Access"
                description="Allow recruiters and external verifiers with your link to view your verified portfolio"
              />
              <ToggleSwitch
                checked={privacy.showCgpaOnPortfolio}
                onChange={(v) => setPrivacy({ ...privacy, showCgpaOnPortfolio: v })}
                label="Display CGPA on Public Portfolio"
                description="Show your verified institutional CGPA score to external visitors"
              />
              <ToggleSwitch
                checked={privacy.showAttendanceOnPortfolio}
                onChange={(v) => setPrivacy({ ...privacy, showAttendanceOnPortfolio: v })}
                label="Display Attendance Percentage"
                description="Include semester attendance percentage on your shareable portfolio page"
              />
              <ToggleSwitch
                checked={privacy.allowRecruiterDiscovery}
                onChange={(v) => setPrivacy({ ...privacy, allowRecruiterDiscovery: v })}
                label="Placement & Recruiter Discovery"
                description="Allow placement cell & partner employers to discover your verified skills"
              />
            </div>

            <div className="flex justify-end pt-2">
              <button
                type="button"
                disabled={savingPrefs}
                onClick={() => handleSavePreferences({ privacy }, "Privacy settings")}
                className="py-3 px-6 bg-blue-600 hover:bg-blue-700 disabled:opacity-60 text-white font-bold text-xs rounded-xl shadow-md flex items-center gap-2 cursor-pointer"
              >
                <Save className="w-4 h-4" />
                <span>{savingPrefs ? "Saving..." : "Save Privacy Controls"}</span>
              </button>
            </div>
          </div>
        )}

        {/* Appearance Tab */}
        {activeTab === "appearance" && (
          <div className="bg-white p-6 sm:p-8 rounded-3xl border border-slate-200/80 shadow-sm space-y-6">
            <h3 className="text-sm font-bold text-slate-900 border-b border-slate-100 pb-3 flex items-center gap-2">
              <Palette className="w-4 h-4 text-blue-600" />
              Appearance & Accessibility
            </h3>

            <div className="space-y-4">
              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-2">Interface Theme</label>
                <div className="grid grid-cols-3 gap-3">
                  {[
                    { id: "light", title: "Light", desc: "Crisp institutional white" },
                    { id: "dark", title: "Dark", desc: "Low-glare slate mode" },
                    { id: "system", title: "System", desc: "Match OS preference" },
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
                          ? "border-blue-600 bg-blue-50/70 ring-2 ring-blue-600/20"
                          : "border-slate-200 hover:border-slate-300 bg-slate-50/60"
                      }`}
                    >
                      <p className="text-xs font-bold text-slate-900">{opt.title}</p>
                      <p className="text-[11px] text-slate-500 mt-0.5">{opt.desc}</p>
                    </button>
                  ))}
                </div>
              </div>

              <ToggleSwitch
                checked={appearance.compactMode}
                onChange={(v) => {
                  const next = { ...appearance, compactMode: v };
                  setAppearance(next);
                  updateUserSettings({ appearance: next });
                }}
                label="Compact Workspace Density"
                description="Reduce card padding and spacing to view more records on screen"
              />

              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1.5 flex items-center gap-1.5">
                  <Globe className="w-3.5 h-3.5 text-slate-500" /> Preferred Language
                </label>
                <select
                  value={appearance.language}
                  onChange={(e) => setAppearance({ ...appearance, language: e.target.value })}
                  className="w-full sm:w-64 bg-slate-50 border border-slate-300 rounded-xl px-4 py-3 text-sm focus:bg-white focus:ring-2 focus:ring-blue-600"
                >
                  <option value="en">English (Default)</option>
                  <option value="hi">Hindi (हिन्दी)</option>
                  <option value="gu">Gujarati (ગુજરાતી)</option>
                </select>
              </div>
            </div>

            <div className="flex justify-end pt-2">
              <button
                type="button"
                disabled={savingPrefs}
                onClick={() => handleSavePreferences({ appearance }, "Appearance settings")}
                className="py-3 px-6 bg-blue-600 hover:bg-blue-700 disabled:opacity-60 text-white font-bold text-xs rounded-xl shadow-md flex items-center gap-2 cursor-pointer"
              >
                <Save className="w-4 h-4" />
                <span>{savingPrefs ? "Saving..." : "Save Appearance"}</span>
              </button>
            </div>
          </div>
        )}

        {/* Data & Demo Tab */}
        {activeTab === "data" && (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="bg-white p-6 sm:p-8 rounded-3xl border border-slate-200/80 shadow-sm space-y-5">
              <h3 className="text-sm font-bold text-slate-900 border-b border-slate-100 pb-3 flex items-center gap-2">
                <Download className="w-4 h-4 text-blue-600" />
                Export Personal Records
              </h3>
              <p className="text-xs text-slate-600 leading-relaxed">
                Download a complete portable JSON archive of your account profile, verified activities, certificates, and preference settings.
              </p>
              <button
                type="button"
                disabled={exporting}
                onClick={handleExportData}
                className="w-full py-2.5 px-4 bg-blue-50 hover:bg-blue-100 border border-blue-200 text-blue-700 font-bold text-xs rounded-xl transition-all cursor-pointer flex items-center justify-center gap-2"
              >
                <Download className="w-4 h-4" />
                <span>{exporting ? "Preparing Export..." : "Download My Data (JSON)"}</span>
              </button>
            </div>

            <div className="bg-white p-6 sm:p-8 rounded-3xl border border-slate-200/80 shadow-sm space-y-5">
              <h3 className="text-sm font-bold text-slate-900 border-b border-slate-100 pb-3 flex items-center gap-2">
                <RefreshCw className="w-4 h-4 text-rose-600" />
                Reset Preferences & Demo State
              </h3>
              <p className="text-xs text-slate-600 leading-relaxed">
                Restore default settings or reset local browser storage back to the seeded Smart Student Hub dataset.
              </p>

              <div className="flex flex-col gap-2">
                <button
                  type="button"
                  onClick={async () => {
                    await resetUserSettings();
                    showToast("User preferences restored to defaults.", "info");
                  }}
                  className="w-full py-2.5 px-4 bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold text-xs rounded-xl transition-all cursor-pointer flex items-center justify-center gap-2"
                >
                  <RotateCcw className="w-4 h-4" />
                  <span>Restore Default Settings</span>
                </button>

                {!confirmReset ? (
                  <button
                    type="button"
                    onClick={() => setConfirmReset(true)}
                    className="w-full py-2.5 px-4 bg-rose-50 hover:bg-rose-100 border border-rose-200 text-rose-700 font-bold text-xs rounded-xl transition-all cursor-pointer flex items-center justify-center gap-2"
                  >
                    <RefreshCw className="w-4 h-4" />
                    <span>Reset Demo Data</span>
                  </button>
                ) : (
                  <div className="p-3 bg-rose-50 border border-rose-200 rounded-xl space-y-2">
                    <p className="text-[11px] font-bold text-rose-800">Confirm resetting local demo data?</p>
                    <div className="flex gap-2">
                      <button
                        type="button"
                        onClick={() => {
                          resetDemoData();
                          setConfirmReset(false);
                        }}
                        className="flex-1 py-2 bg-rose-600 hover:bg-rose-700 text-white text-xs font-bold rounded-lg cursor-pointer"
                      >
                        Yes, Reset
                      </button>
                      <button
                        type="button"
                        onClick={() => setConfirmReset(false)}
                        className="flex-1 py-2 bg-white border border-slate-300 text-slate-700 text-xs font-bold rounded-lg cursor-pointer"
                      >
                        Cancel
                      </button>
                    </div>
                  </div>
                )}
              </div>
            </div>
          </div>
        )}
      </div>
    </DashboardLayout>
  );
}

export default StudentSettings;
