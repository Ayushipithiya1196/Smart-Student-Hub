import React from "react";
import DashboardLayout from "../../layouts/DashboardLayout";
import { useData } from "../../context/DataContext";
import { useAuth } from "../../context/AuthContext";
import { Bell, ExternalLink } from "lucide-react";
import { useNavigate } from "react-router-dom";

function FacultyNotifications() {
  const { user } = useAuth();
  const { notifications, markNotificationRead, markAllNotificationsRead } = useData();
  const navigate = useNavigate();

  const facultyNotifs = notifications.filter(
    (n) => n.userId === user?.id || n.userId === "usr-02" || n.type === "info" || !n.userId
  );

  return (
    <DashboardLayout>
      <div className="space-y-6">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-extrabold text-slate-900">Faculty Verification Alerts</h1>
            <p className="text-xs text-slate-500">Student activity submissions and institutional queue notifications</p>
          </div>
          <button
            onClick={markAllNotificationsRead}
            className="py-2 px-4 bg-white border border-slate-200 text-slate-700 font-bold text-xs rounded-xl shadow-sm hover:bg-slate-50 cursor-pointer"
          >
            Mark All Read
          </button>
        </div>

        <div className="bg-white rounded-3xl border border-slate-200/80 shadow-sm overflow-hidden divide-y divide-slate-100">
          {facultyNotifs.length === 0 ? (
            <div className="p-12 text-center text-slate-400 text-xs">No notifications yet.</div>
          ) : (
            facultyNotifs.map((n) => (
              <div
                key={n.id || n._id}
                onClick={() => {
                  markNotificationRead(n.id || n._id);
                  if (n.link) navigate(n.link);
                }}
                className={`p-5 flex items-start justify-between gap-4 hover:bg-slate-50 cursor-pointer ${
                  !n.read ? "bg-emerald-50/30 font-semibold" : ""
                }`}
              >
                <div className="flex items-start gap-3">
                  <Bell className="w-5 h-5 text-emerald-600 shrink-0 mt-0.5" />
                  <div>
                    <h3 className="text-xs font-bold text-slate-900">{n.title}</h3>
                    <p className="text-xs text-slate-600">{n.message}</p>
                    <span className="text-[10px] text-slate-400 mt-1 block">{n.date}</span>
                  </div>
                </div>
                <span className="text-xs text-emerald-600 font-bold flex items-center gap-1">
                  Open <ExternalLink className="w-3.5 h-3.5" />
                </span>
              </div>
            ))
          )}
        </div>
      </div>
    </DashboardLayout>
  );
}

export default FacultyNotifications;
