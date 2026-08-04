import React from "react";
import { 
  GraduationCap, 
  Users, 
  FileText, 
  Mail, 
  Settings, 
  Home, 
  Upload, 
  Bell, 
  Search,
  BookOpen,
  Sparkles
} from "lucide-react";
import { SchoolLogo } from "./SchoolLogo";
import { SchoolSettings } from "../types";

interface NavbarProps {
  currentTab: string;
  setCurrentTab: (tab: string) => void;
  settings: SchoolSettings;
  onUploadLogoClick: () => void;
  notificationCount: number;
  searchQuery: string;
  setSearchQuery: (query: string) => void;
  userRole: "Teacher" | "Parent" | "Admin";
  setUserRole: (role: "Teacher" | "Parent" | "Admin") => void;
}

export const Navbar: React.FC<NavbarProps> = ({
  currentTab,
  setCurrentTab,
  settings,
  onUploadLogoClick,
  notificationCount,
  searchQuery,
  setSearchQuery,
  userRole,
  setUserRole,
}) => {
  return (
    <header className="sticky top-0 z-40 bg-white/95 backdrop-blur-md border-b border-slate-200 shadow-xs">
      {/* Top Banner for CBC & High School status */}
      <div className="bg-slate-900 text-slate-200 px-4 py-1 text-xs font-medium flex items-center justify-between">
        <div className="flex items-center gap-3">
          <span className="inline-flex items-center gap-1.5 px-2 py-0.5 rounded-full bg-indigo-500/20 text-indigo-300 border border-indigo-400/30 text-[11px]">
            <Sparkles className="w-3 h-3 text-amber-400" /> CBC & High School Engine Active
          </span>
          <span className="hidden sm:inline text-slate-400">|</span>
          <span className="hidden sm:inline text-slate-300">
            {settings.currentTerm} {settings.currentYear} • {settings.motto}
          </span>
        </div>
        <div className="flex items-center gap-3">
          <div className="flex items-center gap-1.5 bg-slate-800 px-2 py-0.5 rounded-md text-slate-300">
            <span className="text-slate-400">Role:</span>
            <select
              value={userRole}
              onChange={(e) => setUserRole(e.target.value as any)}
              className="bg-transparent text-white font-semibold cursor-pointer outline-none focus:ring-0 text-xs"
            >
              <option value="Teacher" className="bg-slate-900 text-white">Teacher Portal</option>
              <option value="Parent" className="bg-slate-900 text-white">Parent Portal</option>
              <option value="Admin" className="bg-slate-900 text-white">Admin / Coordinator</option>
            </select>
          </div>
          <button
            onClick={onUploadLogoClick}
            className="flex items-center gap-1 text-indigo-300 hover:text-white transition-colors"
            title="Upload primary school logo from local disk"
          >
            <Upload className="w-3.5 h-3.5" />
            <span className="hidden md:inline">Set Custom Logo</span>
          </button>
        </div>
      </div>

      {/* Main Navigation Row */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 gap-4">
          
          {/* Logo & Branding */}
          <div 
            onClick={() => setCurrentTab("landing")}
            className="flex items-center gap-3 cursor-pointer group"
          >
            <SchoolLogo logoUrl={settings.primaryLogoUrl} size="md" schoolName={settings.schoolName} />
            <div>
              <div className="font-bold text-slate-900 text-base sm:text-lg group-hover:text-indigo-600 transition-colors flex items-center gap-1.5">
                {settings.schoolName}
              </div>
              <p className="text-xs text-slate-500 font-medium hidden sm:block">
                CBC Competencies & High School Gradebook
              </p>
            </div>
          </div>

          {/* Center Search Input */}
          <div className="hidden md:flex items-center flex-1 max-w-xs relative">
            <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              placeholder="Search student, adm no, strand..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-9 pr-3 py-1.5 text-xs rounded-lg border border-slate-200 bg-slate-50 focus:bg-white focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition-all"
            />
          </div>

          {/* Navigation Links */}
          <nav className="flex items-center gap-1 sm:gap-2">
            <button
              onClick={() => setCurrentTab("landing")}
              className={`flex items-center gap-1.5 px-3 py-2 rounded-lg text-xs font-semibold transition-colors ${
                currentTab === "landing"
                  ? "bg-indigo-50 text-indigo-700"
                  : "text-slate-600 hover:text-slate-900 hover:bg-slate-100"
              }`}
            >
              <Home className="w-4 h-4" />
              <span className="hidden lg:inline">Home</span>
            </button>

            <button
              onClick={() => setCurrentTab("teacher")}
              className={`flex items-center gap-1.5 px-3 py-2 rounded-lg text-xs font-semibold transition-colors ${
                currentTab === "teacher"
                  ? "bg-indigo-600 text-white shadow-xs"
                  : "text-slate-600 hover:text-slate-900 hover:bg-slate-100"
              }`}
            >
              <GraduationCap className="w-4 h-4" />
              <span>Teacher Gradebook</span>
            </button>

            <button
              onClick={() => setCurrentTab("parent")}
              className={`flex items-center gap-1.5 px-3 py-2 rounded-lg text-xs font-semibold transition-colors ${
                currentTab === "parent"
                  ? "bg-indigo-600 text-white shadow-xs"
                  : "text-slate-600 hover:text-slate-900 hover:bg-slate-100"
              }`}
            >
              <Users className="w-4 h-4" />
              <span>Parent Portal</span>
            </button>

            <button
              onClick={() => setCurrentTab("reports")}
              className={`flex items-center gap-1.5 px-3 py-2 rounded-lg text-xs font-semibold transition-colors ${
                currentTab === "reports"
                  ? "bg-indigo-50 text-indigo-700"
                  : "text-slate-600 hover:text-slate-900 hover:bg-slate-100"
              }`}
            >
              <FileText className="w-4 h-4" />
              <span className="hidden sm:inline">Auto Reports</span>
            </button>

            <button
              onClick={() => setCurrentTab("notifications")}
              className={`relative flex items-center gap-1.5 px-3 py-2 rounded-lg text-xs font-semibold transition-colors ${
                currentTab === "notifications"
                  ? "bg-indigo-50 text-indigo-700"
                  : "text-slate-600 hover:text-slate-900 hover:bg-slate-100"
              }`}
            >
              <Mail className="w-4 h-4" />
              <span className="hidden sm:inline">Email Alerts</span>
              {notificationCount > 0 && (
                <span className="absolute -top-1 -right-1 w-4 h-4 bg-rose-500 text-white text-[10px] font-bold rounded-full flex items-center justify-center shadow-xs">
                  {notificationCount}
                </span>
              )}
            </button>

            <button
              onClick={() => setCurrentTab("settings")}
              className={`p-2 rounded-lg text-slate-600 hover:text-slate-900 hover:bg-slate-100 transition-colors ${
                currentTab === "settings" ? "bg-slate-100 text-slate-900" : ""
              }`}
              title="School Settings & Custom Logo"
            >
              <Settings className="w-4 h-4" />
            </button>
          </nav>

        </div>
      </div>
    </header>
  );
};
