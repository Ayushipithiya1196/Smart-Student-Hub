import React, { useState } from "react";
import DashboardLayout from "../../layouts/DashboardLayout";
import { useData } from "../../context/DataContext";
import { Link2, RefreshCw, CheckCircle2, Upload, Database } from "lucide-react";

function AdminIntegrations() {
  const { systemSettings, triggerIntegrationSync, addUser, showToast } = useData();
  const [syncingId, setSyncingId] = useState(null);
  const [erpJson, setErpJson] = useState(
    '[\n  { "fullName": "Neha Kulkarni", "studentId": "CS2023110", "email": "neha.k@demo.com", "department": "Computer Science & Engineering", "cgpa": 9.1 }\n]'
  );

  const integrations = systemSettings?.integrations || [];

  const handleSync = async (id) => {
    setSyncingId(id);
    await triggerIntegrationSync(id);
    setTimeout(() => setSyncingId(null), 500);
  };

  const handleBulkImport = async () => {
    try {
      const parsed = JSON.parse(erpJson);
      if (!Array.isArray(parsed)) throw new Error("JSON must be an array");
      for (const rec of parsed) {
        if (rec.fullName && rec.email) {
          await addUser({
            ...rec,
            name: rec.fullName,
            role: "student",
            status: "Active",
          });
        }
      }
      showToast(`Imported ${parsed.length} student record(s) from University ERP feed!`, "success");
    } catch (err) {
      showToast(`Invalid JSON format: ${err.message}`, "error");
    }
  };

  return (
    <DashboardLayout>
      <div className="space-y-6">
        <div>
          <h1 className="text-2xl font-extrabold text-slate-900">LMS, ERP & University Integrations</h1>
          <p className="text-xs text-slate-500">
            Connect Smart Student Hub with Moodle/Canvas LMS, University ERP attendance/CGPA feeds, and DigiLocker Academic Bank of Credits (ABC).
          </p>
        </div>

        {/* Active Connectors */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {integrations.map((conn) => (
            <div key={conn.id} className="bg-white rounded-2xl border border-slate-200 p-5 shadow-sm flex flex-col justify-between gap-4">
              <div className="space-y-2">
                <div className="flex items-center justify-between">
                  <span className="px-2.5 py-0.5 text-[10px] font-bold rounded-md bg-blue-50 text-blue-700 border border-blue-200">
                    {conn.type}
                  </span>
                  <span className="inline-flex items-center gap-1 text-[11px] font-bold text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded-full">
                    <CheckCircle2 className="w-3 h-3" /> {conn.status}
                  </span>
                </div>
                <h3 className="text-sm font-bold text-slate-900 flex items-center gap-1.5">
                  <Link2 className="w-4 h-4 text-blue-600 shrink-0" /> {conn.name}
                </h3>
                <p className="text-[11px] text-slate-500 break-all font-mono bg-slate-50 p-2 rounded-lg">
                  {conn.endpointUrl}
                </p>
                <div className="text-xs text-slate-600 flex justify-between pt-1">
                  <span>Records Synced: <strong>{conn.recordsSynced || 0}</strong></span>
                  <span>API Key: <code className="text-[11px]">{conn.apiKeyMasked}</code></span>
                </div>
              </div>

              <div className="border-t border-slate-100 pt-3 flex items-center justify-between">
                <span className="text-[10px] text-slate-400">
                  Last Sync: {conn.lastSyncedAt ? new Date(conn.lastSyncedAt).toLocaleTimeString() : "Just now"}
                </span>
                <button
                  onClick={() => handleSync(conn.id)}
                  disabled={syncingId === conn.id}
                  className="px-3 py-1.5 bg-blue-600 hover:bg-blue-700 text-white text-xs font-bold rounded-xl flex items-center gap-1.5 cursor-pointer"
                >
                  <RefreshCw className={`w-3.5 h-3.5 ${syncingId === conn.id ? "animate-spin" : ""}`} />
                  {syncingId === conn.id ? "Syncing..." : "Sync Now"}
                </button>
              </div>
            </div>
          ))}
        </div>

        {/* ERP / LMS Bulk Roster Webhook Simulator */}
        <div className="bg-white rounded-2xl border border-slate-200 p-6 shadow-sm space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="text-sm font-bold text-slate-900 flex items-center gap-2">
              <Database className="w-4 h-4 text-blue-600" /> ERP / LMS JSON Data Bridge (Import Student Records)
            </h2>
            <span className="text-[11px] text-slate-500">REST Webhook / Batch Sync</span>
          </div>
          <p className="text-xs text-slate-600">
            Paste JSON payload exported from your University ERP or LMS to synchronize enrolled student records directly into Smart Student Hub:
          </p>
          <textarea
            rows="5"
            value={erpJson}
            onChange={(e) => setErpJson(e.target.value)}
            className="w-full font-mono text-xs bg-slate-50 border border-slate-300 rounded-xl p-3"
          />
          <button
            onClick={handleBulkImport}
            className="px-4 py-2.5 bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold rounded-xl inline-flex items-center gap-2 cursor-pointer"
          >
            <Upload className="w-4 h-4" /> Import ERP Batch into Platform
          </button>
        </div>
      </div>
    </DashboardLayout>
  );
}

export default AdminIntegrations;
