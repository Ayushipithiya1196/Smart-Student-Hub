import React from "react";
import { NavLink, useNavigate } from "react-router-dom";
import { useAuth } from "../../context/AuthContext";
import { useData } from "../../context/DataContext";
import {
  LayoutDashboard,
  Award,
  FileCheck,
  Briefcase,
  GraduationCap,
  Bell,
  Settings,
  Users,
  FileSpreadsheet,
  CheckSquare,
  Sparkles,
  UserCheck,
  Layers,
  ChevronLeft
} from "lucide-react";

const Sidebar = ({ sidebarOpen, setSidebarOpen }) => {
  const { user, switchDemoRole } = useAuth();
  const { notifications, activities } = useData();
  const navigate = useNavigate();

  const role = user?.role || "student";
  const unreadNotifs = notifications.filter(n => !n.read).length;
  const pendingApprovalsCount = activities.filter(a => a.status === "Pending").length;

  const getNavLinks = () => {
    switch (role) {
      case "student":
        return [
          { name: "Overview", path: "/student/dashboard", icon: LayoutDashboard },
          { name: "My Profile", path: "/student/profile", icon: UserCheck },
          { name: "Activities", path: "/student/activities", icon: Award },
          { name: "Certificates", path: "/student/certificates", icon: FileCheck },
          { name: "Digital Portfolio", path: "/student/portfolio", icon: GraduationCap, badge: "Verified" },
          { name: "Opportunities", path: "/student/opportunities", icon: Briefcase },
          { name: "Notifications", path: "/student/notifications", icon: Bell, count: unreadNotifs },
          { name: "Settings", path: "/student/settings", icon: Settings }
        ];

      case "faculty":
        return [
          { name: "Overview", path: "/faculty/dashboard", icon: LayoutDashboard },
          { name: "Verifications", path: "/faculty/verifications", icon: CheckSquare, count: pendingApprovalsCount },
          { name: "Student Roster", path: "/faculty/students", icon: Users },
          { name: "Notifications", path: "/faculty/notifications", icon: Bell, count: unreadNotifs },
          { name: "Settings", path: "/faculty/settings", icon: Settings }
        ];

      case "admin":
        return [
          { name: "Overview", path: "/admin/dashboard", icon: LayoutDashboard },
          { name: "User Directory", path: "/admin/users", icon: Users },
          { name: "Activity Master", path: "/admin/activities", icon: Layers },
          { name: "Reports", path: "/admin/reports", icon: FileSpreadsheet, badge: "CSV" },
          { name: "HEI Settings", path: "/admin/settings", icon: Settings }
        ];

      default:
        return [];
    }
  };

  const navLinks = getNavLinks();

  return (
    <>
      {/* Mobile Backdrop */}
      <div
        onClick={() => setSidebarOpen(false)}
        className={`md:hidden fixed inset-0 z-40 bg-slate-900/40 backdrop-blur-sm transition-opacity ${
          sidebarOpen ? "opacity-100" : "opacity-0 pointer-events-none"
        }`}
      />

      <aside
        className={`bg-white border-r border-slate-200/80 text-slate-800 transition-all duration-300 ease-in-out flex flex-col shrink-0 sticky top-0 h-screen z-30 overflow-hidden ${
          sidebarOpen ? "w-64" : "w-20"
        } hidden md:flex`}
      >
        {/* Brand Logo Header */}
        <div className="h-16 flex items-center justify-between px-5 border-b border-slate-100 shrink-0">
          <div className="flex items-center gap-3 overflow-hidden">
            <div className="w-9 h-9 rounded-xl bg-gradient-to-tr from-cyan-500 to-blue-600 flex items-center justify-center shrink-0 shadow-md shadow-cyan-500/20 text-white">
              <GraduationCap className="w-5 h-5" />
            </div>
            {sidebarOpen && (
              <div className="truncate min-w-0">
                <h2 className="text-sm font-extrabold text-slate-900 tracking-tight truncate leading-tight">Smart Hub</h2>
                <span className="text-[9px] text-cyan-600 font-extrabold tracking-wider uppercase block truncate">
                  HEI Digital Record
                </span>
              </div>
            )}
          </div>

          {sidebarOpen && (
            <button
              onClick={() => setSidebarOpen(false)}
              className="p-1.5 text-slate-400 hover:text-slate-700 rounded-lg hover:bg-slate-100 transition-colors shrink-0"
              title="Collapse Sidebar"
            >
              <ChevronLeft className="w-4 h-4" />
            </button>
          )}
        </div>

        {/* Section Title Header */}
        {sidebarOpen && (
          <div className="px-5 pt-4 pb-1">
            <p className="text-[10px] font-extrabold text-slate-400 uppercase tracking-widest">
              MAIN MENU
            </p>
          </div>
        )}

        {/* Navigation Links */}
        <nav className="flex-1 px-3 py-1 space-y-1 overflow-y-auto overflow-x-hidden custom-scrollbar">
          {navLinks.map((link) => {
            const IconComponent = link.icon;
            return (
              <NavLink
                key={link.path}
                to={link.path}
                className={({ isActive }) =>
                  `flex items-center gap-3 px-3 py-2.5 rounded-xl text-xs font-bold transition-all group relative ${
                    isActive
                      ? "bg-gradient-to-r from-cyan-500 to-blue-600 text-white shadow-md shadow-cyan-500/20"
                      : "text-slate-600 hover:text-slate-900 hover:bg-slate-100/80"
                  }`
                }
                title={!sidebarOpen ? link.name : undefined}
              >
                <IconComponent className="w-4 h-4 shrink-0 group-hover:scale-105 transition-transform" />

                {sidebarOpen && (
                  <span className="flex-1 truncate text-left">{link.name}</span>
                )}

                {sidebarOpen && link.badge && (
                  <span className="px-2 py-0.5 text-[9px] font-extrabold bg-cyan-100 text-cyan-800 rounded-full shrink-0">
                    {link.badge}
                  </span>
                )}

                {sidebarOpen && link.count > 0 && (
                  <span className="px-2 py-0.5 text-[9px] font-extrabold bg-rose-500 text-white rounded-full shrink-0">
                    {link.count}
                  </span>
                )}
              </NavLink>
            );
          })}
        </nav>

        {/* Footer Demo Role Switcher */}
        <div className="p-3 border-t border-slate-100 shrink-0 bg-slate-50/60">
          {sidebarOpen ? (
            <div className="space-y-2">
              <p className="text-[9px] font-extrabold uppercase text-slate-400 tracking-wider">
                DEMO ROLE SELECTOR
              </p>
              <div className="grid grid-cols-3 gap-1">
                <button
                  onClick={() => { switchDemoRole("student"); navigate("/student/dashboard"); }}
                  className={`py-1.5 px-1 text-[10px] font-bold rounded-lg transition-all ${
                    role === "student" ? "bg-blue-600 text-white shadow-sm" : "bg-white text-slate-600 hover:bg-slate-100 border border-slate-200"
                  }`}
                >
                  Student
                </button>
                <button
                  onClick={() => { switchDemoRole("faculty"); navigate("/faculty/dashboard"); }}
                  className={`py-1.5 px-1 text-[10px] font-bold rounded-lg transition-all ${
                    role === "faculty" ? "bg-emerald-600 text-white shadow-sm" : "bg-white text-slate-600 hover:bg-slate-100 border border-slate-200"
                  }`}
                >
                  Faculty
                </button>
                <button
                  onClick={() => { switchDemoRole("admin"); navigate("/admin/dashboard"); }}
                  className={`py-1.5 px-1 text-[10px] font-bold rounded-lg transition-all ${
                    role === "admin" ? "bg-indigo-600 text-white shadow-sm" : "bg-white text-slate-600 hover:bg-slate-100 border border-slate-200"
                  }`}
                >
                  Admin
                </button>
              </div>
            </div>
          ) : (
            <button
              onClick={() => setSidebarOpen(true)}
              className="w-full flex items-center justify-center p-2 text-slate-400 hover:text-cyan-600 rounded-xl"
              title="Expand Sidebar"
            >
              <Sparkles className="w-5 h-5" />
            </button>
          )}
        </div>
      </aside>
    </>
  );
};

export default Sidebar;
