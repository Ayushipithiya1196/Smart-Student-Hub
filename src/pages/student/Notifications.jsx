import React from "react";
import DashboardLayout from "../../layouts/DashboardLayout";
import { useData } from "../../context/DataContext";
import { useAuth } from "../../context/AuthContext";
import {
  Bell,
  CheckCircle2,
  AlertCircle,
  Info,
  CheckCheck,
  Trash2,
  ExternalLink
} from "lucide-react";
import { useNavigate } from "react-router-dom";

function StudentNotifications() {
  const { user } = useAuth();
  const { notifications, markNotificationRead, markAllNotificationsRead, clearNotifications } = useData();
  const navigate = useNavigate();

  const userNotifs = notifications.filter(n => n.userId === user?.id || n.userId === "usr-01");

  return (
    <DashboardLayout>
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-extrabold text-slate-900 tracking-tight">Notification Center</h1>
          <p className="text-xs text-slate-500">Verification status updates, approval alerts, and institutional messages</p>
        </div>

        <div className="flex items-center gap-2">
          <button
            onClick={markAllNotificationsRead}
            className="py-2 px-3.5 bg-white border border-slate-200 text-slate-700 hover:bg-slate-50 font-bold text-xs rounded-xl flex items-center gap-1.5 transition-all shadow-sm cursor-pointer"
          >
            <CheckCheck className="w-4 h-4 text-blue-600" />
            <span>Mark All as Read</span>
          </button>
          <button
            onClick={clearNotifications}
            className="py-2 px-3.5 bg-rose-50 border border-rose-200 text-rose-700 hover:bg-rose-100 font-bold text-xs rounded-xl flex items-center gap-1.5 transition-all cursor-pointer"
          >
            <Trash2 className="w-4 h-4" />
            <span>Clear History</span>
          </button>
        </div>
      </div>

      <div className="bg-white rounded-3xl border border-slate-200/80 shadow-sm overflow-hidden divide-y divide-slate-100">
        {userNotifs.length === 0 ? (
          <div className="p-12 text-center space-y-3">
            <Bell className="w-12 h-12 text-slate-300 mx-auto" />
            <h3 className="text-base font-bold text-slate-800">No Notifications</h3>
            <p className="text-xs text-slate-500">You are all caught up! New verification events will appear here.</p>
          </div>
        ) : (
          userNotifs.map((n) => (
            <div
              key={n.id}
              onClick={() => {
                markNotificationRead(n.id);
                if (n.link) navigate(n.link);
              }}
              className={`p-5 flex items-start justify-between gap-4 hover:bg-slate-50 transition-colors cursor-pointer ${
                !n.read ? "bg-blue-50/40 font-semibold" : ""
              }`}
            >
              <div className="flex items-start gap-3.5">
                <div className="mt-0.5 shrink-0">
                  {n.type === "success" ? (
                    <div className="w-9 h-9 rounded-xl bg-emerald-100 text-emerald-600 flex items-center justify-center">
                      <CheckCircle2 className="w-5 h-5" />
                    </div>
                  ) : n.type === "warning" ? (
                    <div className="w-9 h-9 rounded-xl bg-amber-100 text-amber-600 flex items-center justify-center">
                      <AlertCircle className="w-5 h-5" />
                    </div>
                  ) : (
                    <div className="w-9 h-9 rounded-xl bg-blue-100 text-blue-600 flex items-center justify-center">
                      <Info className="w-5 h-5" />
                    </div>
                  )}
                </div>

                <div className="space-y-1">
                  <div className="flex items-center gap-2">
                    <h3 className="text-sm text-slate-900">{n.title}</h3>
                    {!n.read && (
                      <span className="w-2 h-2 rounded-full bg-blue-600" />
                    )}
                  </div>
                  <p className="text-xs text-slate-600">{n.message}</p>
                  <span className="text-[10px] text-slate-400 block pt-1">{n.date}</span>
                </div>
              </div>

              {n.link && (
                <span className="text-xs text-blue-600 font-bold hover:underline shrink-0 flex items-center gap-1">
                  View <ExternalLink className="w-3.5 h-3.5" />
                </span>
              )}
            </div>
          ))
        )}
      </div>
    </div>
    </DashboardLayout>
  );
}

export default StudentNotifications;