import { useState } from "react";
import DashboardLayout from "../../layouts/DashboardLayout";
import { useData } from "../../context/DataContext";
import { useAuth } from "../../context/AuthContext";
import {
  Building2,
  ShieldCheck,
  Bell,
  Palette,
  Lock,
  RefreshCw,
  Save,
  AlertTriangle,
  CheckCircle2,
} from "lucide-react";

const ToggleRow = ({ checked, onChange, label, description }) => (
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
      className={`relative inline-flex h-6 w-11 shrink-0 cursor-pointer rounded-full border-2 border-transparent transition-colors duration-200 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:ring-offset-2 ${
        checked ? "bg-indigo-600" : "bg-slate-300"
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

function SystemSettings() {
  const { systemSettings, saveSystemSettings, resetDemoData, showToast } = useData();
  const { user, userSettings, updateUserSettings, changePassword } = useAuth();

  const [activeTab, setActiveTab] = useState("institution");
  const [saving, setSaving] = useState(false);
  const [confirmReset, setConfirmReset] = useState(false);

  const [sysDraft, setSysDraft] = useState({});
  const collegeName = sysDraft.collegeName ?? systemSettings?.collegeName ?? "ABC Engineering College";
  const university = sysDraft.university ?? systemSettings?.university ?? "Gujarat Technological University";
  const academicYear = sysDraft.academicYear ?? systemSettings?.academicYear ?? "2026 - 2027";
  const gradingScale = sysDraft.gradingScale ?? systemSettings?.gradingScale ?? "10-Point CGPA";
  const accreditationBody = sysDraft.accreditationBody ?? systemSettings?.accreditationBody ?? "NAAC & NIRF";
  const setCollegeName = (v) => setSysDraft((d) => ({ ...d, collegeName: v }));
  const setUniversity = (v) => setSysDraft((d) => ({ ...d, university: v }));
  const setAcademicYear = (v) => setSysDraft((d) => ({ ...d, academicYear: v }));
  const setGradingScale = (v) => setSysDraft((d) => ({ ...d, gradingScale: v }));
  const setAccreditationBody = (v) => setSysDraft((d) => ({ ...d, accreditationBody: v }));

  const basePortal = {
    allowStudentSelfRegistration: systemSettings?.portalPreferences?.allowStudentSelfRegistration ?? true,
    requireFacultyCertificateVerification: systemSettings?.portalPreferences?.requireFacultyCertificateVerification ?? true,
    publicPortfolioEnabled: systemSettings?.portalPreferences?.publicPortfolioEnabled ?? true,
    maintenanceMode: systemSettings?.portalPreferences?.maintenanceMode ?? false,
    minCreditsForHonors: systemSettings?.portalPreferences?.minCreditsForHonors ?? 20,
    maxCreditsPerActivity: systemSettings?.portalPreferences?.maxCreditsPerActivity ?? 10,
  };
  const portalPreferences = sysDraft.portalPreferences ?? basePortal;
  const setPortalPreferences = (v) => setSysDraft((d) => ({ ...d, portalPreferences: v }));

  const emailNotif = sysDraft.emailNotif ?? systemSettings?.notificationChannels?.email ?? true;
  const smsNotif = sysDraft.smsNotif ?? systemSettings?.notificationChannels?.sms ?? false;
  const pushNotif = sysDraft.pushNotif ?? systemSettings?.notificationChannels?.push ?? true;
  const setEmailNotif = (v) => setSysDraft((d) => ({ ...d, emailNotif: v }));
  const setSmsNotif = (v) => setSysDraft((d) => ({ ...d, smsNotif: v }));
  const setPushNotif = (v) => setSysDraft((d) => ({ ...d, pushNotif: v }));

  const [appearanceDraft, setAppearanceDraft] = useState(null);
  const appearance = appearanceDraft ?? userSettings.appearance;
  const setAppearance = setAppearanceDraft;
  const [currentPassword, setCurrentPassword] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");



  const handleSave = async () => {
    if (!collegeName.trim() || !academicYear.trim()) {
      showToast("College Name and Academic Year are required.", "error");
      return;
    }
    setSaving(true);
    try {
      await saveSystemSettings({
        collegeName: collegeName.trim(),
        university: university.trim(),
        academicYear: academicYear.trim(),
        gradingScale,
        accreditationBody,
        portalPreferences: {
          ...portalPreferences,
          minCreditsForHonors: Number(portalPreferences.minCreditsForHonors) || 20,
          maxCreditsPerActivity: Number(portalPreferences.maxCreditsPerActivity) || 10,
        },
        notificationChannels: { email: emailNotif, sms: smsNotif, push: pushNotif },
      });
      setSysDraft({});
    } finally {
      setSaving(false);
    }
  };

  const handlePasswordChange = async (e) => {
    e.preventDefault();
    if (newPassword !== confirmPassword) {
      showToast("Passwords do not match.", "error");
      return;
    }
    try {
      await changePassword(currentPassword, newPassword);
      showToast("Administrator password updated successfully!", "success");
      setCurrentPassword("");
      setNewPassword("");
      setConfirmPassword("");
    } catch (err) {
      showToast(err.message || "Failed to update password.", "error");
    }
  };

  const tabs = [
    { id: "institution", label: "Institution & Academics", icon: Building2 },
    { id: "governance", label: "Portal Governance", icon: ShieldCheck },
    { id: "channels", label: "Notification Channels", icon: Bell },
    { id: "account", label: "Appearance & Security", icon: Lock },
  ];

  return (
    <DashboardLayout>
      <div className="max-w-5xl mx-auto space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
          <div>
            <h1 className="text-2xl font-extrabold text-slate-900 tracking-tight">System & Institutional Settings</h1>
            <p className="text-xs text-slate-500 mt-0.5">
              Configure Smart Student Hub institutional parameters, verification policies, and portal preferences
            </p>
          </div>
          <div className="flex items-center gap-2 px-3 py-1.5 bg-indigo-50 border border-indigo-200 rounded-xl text-[11px] font-bold text-indigo-700 w-fit">
            <CheckCircle2 className="w-3.5 h-3.5" />
            <span>{user?.token ? "MongoDB Persisted" : "Local Config Active"}</span>
          </div>
        </div>

        {portalPreferences.maintenanceMode && (
          <div className="p-4 bg-amber-50 border border-amber-300 rounded-2xl flex items-center gap-3 text-xs text-amber-900 font-semibold">
            <AlertTriangle className="w-4 h-4 text-amber-600 shrink-0" />
            <span>Maintenance Mode is currently enabled. Students and external visitors will see a maintenance notice.</span>
          </div>
        )}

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
                    ? "bg-indigo-600 text-white shadow-sm"
                    : "text-slate-600 hover:bg-slate-100 hover:text-slate-900"
                }`}
              >
                <Icon className="w-3.5 h-3.5" />
                <span>{t.label}</span>
              </button>
            );
          })}
        </div>

        {activeTab === "institution" && (
          <div className="bg-white p-6 sm:p-8 rounded-3xl border border-slate-200/80 shadow-sm space-y-6">
            <h2 className="text-sm font-bold text-slate-900 border-b border-slate-100 pb-3 flex items-center gap-2">
              <Building2 className="w-4 h-4 text-indigo-600" /> Institutional Identity & Academic Calendar
            </h2>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs">
              <div>
                <label className="block font-semibold text-slate-700 mb-1.5">College / HEI Name</label>
                <input
                  type="text"
                  value={collegeName}
                  onChange={(e) => setCollegeName(e.target.value)}
                  className="w-full bg-slate-50 border border-slate-300 rounded-xl px-3.5 py-2.5 focus:bg-white focus:ring-2 focus:ring-indigo-600 focus:outline-none"
                />
              </div>

              <div>
                <label className="block font-semibold text-slate-700 mb-1.5">University Affiliation</label>
                <input
                  type="text"
                  value={university}
                  onChange={(e) => setUniversity(e.target.value)}
                  className="w-full bg-slate-50 border border-slate-300 rounded-xl px-3.5 py-2.5 focus:bg-white focus:ring-2 focus:ring-indigo-600 focus:outline-none"
                />
              </div>

              <div>
                <label className="block font-semibold text-slate-700 mb-1.5">Active Academic Year</label>
                <input
                  type="text"
                  value={academicYear}
                  onChange={(e) => setAcademicYear(e.target.value)}
                  className="w-full bg-slate-50 border border-slate-300 rounded-xl px-3.5 py-2.5 focus:bg-white focus:ring-2 focus:ring-indigo-600 focus:outline-none"
                />
              </div>

              <div>
                <label className="block font-semibold text-slate-700 mb-1.5">Grading Scale</label>
                <select
                  value={gradingScale}
                  onChange={(e) => setGradingScale(e.target.value)}
                  className="w-full bg-slate-50 border border-slate-300 rounded-xl px-3.5 py-2.5 focus:bg-white focus:ring-2 focus:ring-indigo-600 focus:outline-none"
                >
                  <option value="10-Point CGPA">10-Point CGPA</option>
                  <option value="4.0 GPA Scale">4.0 GPA Scale</option>
                  <option value="Percentage (%)">Percentage (%)</option>
                </select>
              </div>

              <div className="md:col-span-2">
                <label className="block font-semibold text-slate-700 mb-1.5">Primary Accreditation Compliance Framework</label>
                <select
                  value={accreditationBody}
                  onChange={(e) => setAccreditationBody(e.target.value)}
                  className="w-full bg-slate-50 border border-slate-300 rounded-xl px-3.5 py-2.5 focus:bg-white focus:ring-2 focus:ring-indigo-600 focus:outline-none"
                >
                  <option value="NAAC & NIRF">NAAC & NIRF</option>
                  <option value="NBA Accredited">NBA Accredited</option>
                  <option value="AICTE / UGC">AICTE / UGC</option>
                </select>
              </div>
            </div>

            <div className="flex justify-end pt-2">
              <button
                type="button"
                disabled={saving}
                onClick={handleSave}
                className="py-3 px-6 bg-indigo-600 hover:bg-indigo-700 disabled:opacity-60 text-white font-bold text-xs rounded-xl shadow-md flex items-center gap-2 cursor-pointer"
              >
                <Save className="w-4 h-4" />
                <span>{saving ? "Saving..." : "Save Institutional Settings"}</span>
              </button>
            </div>
          </div>
        )}

        {activeTab === "governance" && (
          <div className="bg-white p-6 sm:p-8 rounded-3xl border border-slate-200/80 shadow-sm space-y-6">
            <h2 className="text-sm font-bold text-slate-900 border-b border-slate-100 pb-3 flex items-center gap-2">
              <ShieldCheck className="w-4 h-4 text-indigo-600" /> Verification & Credit Governance Policies
            </h2>

            <div className="space-y-3">
              <ToggleRow
                checked={portalPreferences.allowStudentSelfRegistration}
                onChange={(v) => setPortalPreferences({ ...portalPreferences, allowStudentSelfRegistration: v })}
                label="Allow Student Self-Registration"
                description="Enable students to create accounts from the public registration page"
              />
              <ToggleRow
                checked={portalPreferences.requireFacultyCertificateVerification}
                onChange={(v) => setPortalPreferences({ ...portalPreferences, requireFacultyCertificateVerification: v })}
                label="Mandatory Faculty Verification Before Portfolio Publish"
                description="Only faculty-approved activities and certificates appear on verified portfolios"
              />
              <ToggleRow
                checked={portalPreferences.publicPortfolioEnabled}
                onChange={(v) => setPortalPreferences({ ...portalPreferences, publicPortfolioEnabled: v })}
                label="Enable Public Verified Portfolio Links"
                description="Allow students to share verified portfolio URLs with recruiters"
              />
              <ToggleRow
                checked={portalPreferences.maintenanceMode}
                onChange={(v) => setPortalPreferences({ ...portalPreferences, maintenanceMode: v })}
                label="Portal Maintenance Mode"
                description="Temporarily pause non-admin portal submissions during system upgrades"
              />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs pt-2">
              <div>
                <label className="block font-semibold text-slate-700 mb-1.5">Minimum Credits for Honors Distinction</label>
                <input
                  type="number"
                  min={1}
                  max={100}
                  value={portalPreferences.minCreditsForHonors}
                  onChange={(e) => setPortalPreferences({ ...portalPreferences, minCreditsForHonors: e.target.value })}
                  className="w-full bg-slate-50 border border-slate-300 rounded-xl px-3.5 py-2.5 focus:bg-white focus:ring-2 focus:ring-indigo-600 focus:outline-none"
                />
              </div>
              <div>
                <label className="block font-semibold text-slate-700 mb-1.5">Maximum Credits per Single Activity</label>
                <input
                  type="number"
                  min={1}
                  max={30}
                  value={portalPreferences.maxCreditsPerActivity}
                  onChange={(e) => setPortalPreferences({ ...portalPreferences, maxCreditsPerActivity: e.target.value })}
                  className="w-full bg-slate-50 border border-slate-300 rounded-xl px-3.5 py-2.5 focus:bg-white focus:ring-2 focus:ring-indigo-600 focus:outline-none"
                />
              </div>
            </div>

            <div className="flex justify-end pt-2">
              <button
                type="button"
                disabled={saving}
                onClick={handleSave}
                className="py-3 px-6 bg-indigo-600 hover:bg-indigo-700 disabled:opacity-60 text-white font-bold text-xs rounded-xl shadow-md flex items-center gap-2 cursor-pointer"
              >
                <Save className="w-4 h-4" />
                <span>{saving ? "Saving..." : "Save Governance Rules"}</span>
              </button>
            </div>
          </div>
        )}

        {activeTab === "channels" && (
          <div className="bg-white p-6 sm:p-8 rounded-3xl border border-slate-200/80 shadow-sm space-y-6">
            <h2 className="text-sm font-bold text-slate-900 border-b border-slate-100 pb-3 flex items-center gap-2">
              <Bell className="w-4 h-4 text-indigo-600" /> Institutional Notification Channels
            </h2>

            <div className="space-y-3">
              <ToggleRow
                checked={emailNotif}
                onChange={setEmailNotif}
                label="Email Notification Gateway"
                description="Dispatch activity approvals, rejections, and compliance digests via email"
              />
              <ToggleRow
                checked={smsNotif}
                onChange={setSmsNotif}
                label="SMS Gateway Alerts"
                description="Send urgent academic deadline and verification alerts via campus SMS"
              />
              <ToggleRow
                checked={pushNotif}
                onChange={setPushNotif}
                label="In-App & Push Notifications"
                description="Real-time browser notifications for students, faculty, and administrators"
              />
            </div>

            <div className="flex justify-end pt-2">
              <button
                type="button"
                disabled={saving}
                onClick={handleSave}
                className="py-3 px-6 bg-indigo-600 hover:bg-indigo-700 disabled:opacity-60 text-white font-bold text-xs rounded-xl shadow-md flex items-center gap-2 cursor-pointer"
              >
                <Save className="w-4 h-4" />
                <span>{saving ? "Saving..." : "Save Notification Channels"}</span>
              </button>
            </div>
          </div>
        )}

        {activeTab === "account" && (
          <div className="space-y-6">
            <div className="bg-white p-6 sm:p-8 rounded-3xl border border-slate-200/80 shadow-sm space-y-5">
              <h2 className="text-sm font-bold text-slate-900 border-b border-slate-100 pb-3 flex items-center gap-2">
                <Palette className="w-4 h-4 text-indigo-600" /> Admin Interface Preferences
              </h2>
              <div className="grid grid-cols-3 gap-3">
                {[
                  { id: "light", title: "Light" },
                  { id: "dark", title: "Dark" },
                  { id: "system", title: "System" },
                ].map((opt) => (
                  <button
                    key={opt.id}
                    type="button"
                    onClick={() => {
                      const next = { ...appearance, theme: opt.id };
                      setAppearance(next);
                      updateUserSettings({ appearance: next });
                    }}
                    className={`p-3 rounded-2xl border text-xs font-bold cursor-pointer ${
                      appearance.theme === opt.id
                        ? "border-indigo-600 bg-indigo-50 text-indigo-800"
                        : "border-slate-200 bg-slate-50 text-slate-700"
                    }`}
                  >
                    {opt.title}
                  </button>
                ))}
              </div>
              <ToggleRow
                checked={appearance.compactMode}
                onChange={(v) => {
                  const next = { ...appearance, compactMode: v };
                  setAppearance(next);
                  updateUserSettings({ appearance: next });
                }}
                label="Compact Admin Dashboard Density"
                description="Condense management tables and setting cards"
              />
            </div>

            <form onSubmit={handlePasswordChange} className="bg-white p-6 sm:p-8 rounded-3xl border border-slate-200/80 shadow-sm space-y-5">
              <h2 className="text-sm font-bold text-slate-900 border-b border-slate-100 pb-3 flex items-center gap-2">
                <Lock className="w-4 h-4 text-indigo-600" /> Change Administrator Password
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs">
                <input
                  type="password"
                  required
                  value={currentPassword}
                  onChange={(e) => setCurrentPassword(e.target.value)}
                  placeholder="Current password"
                  className="bg-slate-50 border border-slate-300 rounded-xl px-3.5 py-2.5"
                />
                <input
                  type="password"
                  required
                  minLength={6}
                  value={newPassword}
                  onChange={(e) => setNewPassword(e.target.value)}
                  placeholder="New password (6+ chars)"
                  className="bg-slate-50 border border-slate-300 rounded-xl px-3.5 py-2.5"
                />
                <input
                  type="password"
                  required
                  minLength={6}
                  value={confirmPassword}
                  onChange={(e) => setConfirmPassword(e.target.value)}
                  placeholder="Confirm new password"
                  className="bg-slate-50 border border-slate-300 rounded-xl px-3.5 py-2.5"
                />
              </div>
              <div className="flex justify-end">
                <button
                  type="submit"
                  className="py-3 px-6 bg-indigo-600 hover:bg-indigo-700 text-white font-bold text-xs rounded-xl cursor-pointer"
                >
                  Update Admin Password
                </button>
              </div>
            </form>

            <div className="bg-white p-6 rounded-3xl border border-rose-200 shadow-sm space-y-4">
              <h2 className="text-sm font-bold text-slate-900 border-b border-slate-100 pb-3 flex items-center gap-2">
                <RefreshCw className="w-4 h-4 text-rose-600" /> Reset Demo Platform State
              </h2>
              <p className="text-xs text-slate-600">
                Reset local browser storage back to the initial seeded database for testing.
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
                  <span className="text-xs font-bold text-rose-800">Confirm resetting all local demo data?</span>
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
          </div>
        )}
      </div>
    </DashboardLayout>
  );
}

export default SystemSettings;
