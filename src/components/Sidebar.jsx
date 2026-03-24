import React from "react";
import { Link, useLocation } from "react-router-dom";
import { 
  LayoutDashboard, 
  PlusCircle, 
  MessageSquare, 
  ListChecks, 
  Building2, 
  UserCog, 
  LogOut 
} from "lucide-react";
import { storage } from "../utils/storage";

export default function Sidebar({ isOpen, toggleMobile }) {
  const location = useLocation();
  const currentUser = storage.getCurrentUser();
  const role = currentUser?.role;

  const links = {
    citizen: [
      { name: "Dashboard", path: "/user-dashboard", icon: LayoutDashboard },
      { name: "Raise Complaint", path: "/raise-complaint", icon: PlusCircle },
      { name: "My Complaints", path: "/my-complaints", icon: MessageSquare },
    ],
    sdm: [
      { name: "SDM Dashboard", path: "/sdm-dashboard", icon: ListChecks },
    ],
    dept: [
      { name: "Dept Dashboard", path: "/department-dashboard", icon: Building2 },
    ],
    admin: [
      { name: "Admin Panel", path: "/admin-dashboard", icon: UserCog },
    ],
  };

  const navLinks = links[role] || [];

  const handleLogout = () => {
    storage.logout();
    window.location.href = "/login";
  };

  return (
    <>
      {/* Mobile Overlay */}
      {isOpen && (
        <div 
          className="fixed inset-0 bg-slate-900/50 z-40 lg:hidden" 
          onClick={toggleMobile}
        />
      )}

      <aside className={`fixed top-16 bottom-0 left-0 bg-white border-r border-slate-100 w-64 z-50 transform transition-transform duration-300 lg:translate-x-0 ${isOpen ? "translate-x-0" : "-translate-x-full"}`}>
        <div className="flex flex-col h-full">
          <div className="p-6 border-b border-slate-50">
            <h2 className="text-sm font-bold text-slate-400 uppercase tracking-widest">Navigation</h2>
          </div>

          <nav className="flex-1 p-4 space-y-2 overflow-y-auto">
            {navLinks.map((link) => (
              <Link
                key={link.path}
                to={link.path}
                onClick={toggleMobile}
                className={`flex items-center gap-3 px-4 py-3 rounded-xl transition-all ${
                  location.pathname === link.path
                    ? "bg-blue-600 text-white shadow-lg shadow-blue-200"
                    : "text-slate-600 hover:bg-slate-50 hover:text-blue-600"
                }`}
              >
                <link.icon className="w-5 h-5" />
                <span className="font-medium text-sm">{link.name}</span>
              </Link>
            ))}
          </nav>

          <div className="p-4 border-t border-slate-50">
            <div className="bg-slate-50 rounded-2xl p-4 mb-4">
              <p className="text-xs text-slate-500 font-medium">Logged in as</p>
              <p className="text-sm font-bold text-slate-900 truncate">{currentUser?.name || "Guest"}</p>
              <span className="text-[10px] px-2 py-0.5 bg-blue-100 text-blue-700 rounded-full font-bold uppercase truncate">
                {role}
              </span>
            </div>
            
            <button 
              onClick={handleLogout}
              className="w-full flex items-center gap-3 px-4 py-3 text-red-600 hover:bg-red-50 rounded-xl transition-colors font-medium text-sm"
            >
              <LogOut className="w-5 h-5" />
              Logout
            </button>
          </div>
        </div>
      </aside>
    </>
  );
}
