import React from "react";
import { 
  GraduationCap, 
  Users, 
  FileText, 
  Mail, 
  CheckCircle2, 
  Sparkles, 
  BarChart3, 
  Award, 
  ShieldCheck, 
  ArrowRight,
  Upload,
  BookOpen,
  PieChart,
  Send
} from "lucide-react";
import { SchoolLogo } from "./SchoolLogo";
import { SchoolSettings } from "../types";

interface LandingPageProps {
  settings: SchoolSettings;
  onNavigate: (tab: string) => void;
  onOpenLogoUpload: () => void;
}

export const LandingPage: React.FC<LandingPageProps> = ({
  settings,
  onNavigate,
  onOpenLogoUpload,
}) => {
  return (
    <div className="min-h-screen bg-slate-50 text-slate-800">
      {/* Hero Section */}
      <section className="relative overflow-hidden bg-gradient-to-b from-indigo-900 via-slate-900 to-slate-950 text-white py-16 sm:py-24 px-4 sm:px-6 lg:px-8">
        {/* Background glow graphics */}
        <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[350px] bg-indigo-500/15 blur-[120px] rounded-full pointer-events-none" />
        <div className="absolute -bottom-10 right-10 w-80 h-80 bg-sky-500/10 blur-[100px] rounded-full pointer-events-none" />

        <div className="max-w-6xl mx-auto relative z-10">
          <div className="text-center space-y-6">
            
            {/* Primary Logo Prominent Display */}
            <div className="inline-flex flex-col items-center justify-center p-3 rounded-2xl bg-white/10 backdrop-blur-md border border-white/15 shadow-2xl mb-2">
              <SchoolLogo logoUrl={settings.primaryLogoUrl} size="xl" schoolName={settings.schoolName} />
            </div>

            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-indigo-500/20 text-indigo-200 border border-indigo-400/30 text-xs sm:text-sm font-semibold">
              <Sparkles className="w-4 h-4 text-amber-400" /> Competency-Based & High School Progress Tracking
            </div>

            <h1 className="text-3xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight text-white leading-tight max-w-4xl mx-auto">
              CBC & High School Grading, Progress Tracking & Parent Notifications
            </h1>

            <p className="text-slate-300 text-base sm:text-lg max-w-2xl mx-auto leading-relaxed font-normal">
              Empowering teachers with intuitive strand-based rubrics and senior high gradebooks, while keeping parents continuously informed with automated progress reports and real-time email alerts.
            </p>

            {/* CTA Buttons */}
            <div className="flex flex-wrap items-center justify-center gap-4 pt-4">
              <button
                onClick={() => onNavigate("teacher")}
                className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white font-bold text-sm shadow-lg shadow-indigo-600/30 hover:shadow-indigo-500/40 transition-all cursor-pointer transform hover:-translate-y-0.5"
              >
                <GraduationCap className="w-5 h-5" /> Launch Teacher Gradebook
                <ArrowRight className="w-4 h-4 ml-1" />
              </button>

              <button
                onClick={() => onNavigate("parent")}
                className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl bg-white/10 hover:bg-white/20 text-white font-bold text-sm border border-white/20 backdrop-blur-sm transition-all cursor-pointer"
              >
                <Users className="w-5 h-5 text-indigo-300" /> Parent Student Portal
              </button>

              <button
                onClick={() => onNavigate("reports")}
                className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl bg-emerald-600/90 hover:bg-emerald-500 text-white font-bold text-sm shadow-lg shadow-emerald-600/20 transition-all cursor-pointer"
              >
                <FileText className="w-5 h-5" /> Automated Reports
              </button>
            </div>

            {/* Logo path info bar */}
            <div className="mt-8 pt-6 border-t border-white/10 flex flex-wrap items-center justify-center gap-3 text-xs text-slate-400">
              <span>Current Primary Logo:</span>
              <code className="bg-slate-800 text-indigo-300 px-2.5 py-1 rounded border border-slate-700 font-mono text-[11px] truncate max-w-xs sm:max-w-md">
                {settings.primaryLogoUrl}
              </code>
              <button
                onClick={onOpenLogoUpload}
                className="inline-flex items-center gap-1.5 px-3 py-1 rounded bg-indigo-500/30 hover:bg-indigo-500/50 text-indigo-200 border border-indigo-400/40 font-medium transition-colors cursor-pointer"
              >
                <Upload className="w-3.5 h-3.5" /> Upload File / Change URL
              </button>
            </div>

          </div>
        </div>
      </section>

      {/* Feature Highlights Section */}
      <section className="py-16 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
        <div className="text-center mb-12">
          <h2 className="text-2xl sm:text-3xl font-bold text-slate-900">
            Comprehensive Assessment & Communication Architecture
          </h2>
          <p className="text-slate-600 text-sm sm:text-base max-w-2xl mx-auto mt-2">
            Designed specifically to align with Competency-Based Curriculum (CBC EE/ME/AE/BE) and Senior High School gradebook standards.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          
          {/* Feature 1: CBC Assessment */}
          <div className="bg-white rounded-2xl p-6 border border-slate-200 shadow-xs hover:shadow-md transition-shadow space-y-3">
            <div className="w-12 h-12 rounded-xl bg-indigo-50 text-indigo-600 flex items-center justify-center">
              <Award className="w-6 h-6" />
            </div>
            <h3 className="text-lg font-bold text-slate-900">CBC Competency Rubrics</h3>
            <p className="text-slate-600 text-xs leading-relaxed">
              Track strands, sub-strands, and the 7 CBC Core Competencies: Exceeding Expectations (EE), Meeting Expectations (ME), Approaching (AE), and Below (BE).
            </p>
            <ul className="text-xs text-slate-500 space-y-1.5 pt-2">
              <li className="flex items-center gap-1.5">
                <CheckCircle2 className="w-3.5 h-3.5 text-emerald-500 shrink-0" /> Formative & Summative Rubrics
              </li>
              <li className="flex items-center gap-1.5">
                <CheckCircle2 className="w-3.5 h-3.5 text-emerald-500 shrink-0" /> Core Competency Radar Visualizer
              </li>
            </ul>
          </div>

          {/* Feature 2: High School Gradebook */}
          <div className="bg-white rounded-2xl p-6 border border-slate-200 shadow-xs hover:shadow-md transition-shadow space-y-3">
            <div className="w-12 h-12 rounded-xl bg-blue-50 text-blue-600 flex items-center justify-center">
              <BookOpen className="w-6 h-6" />
            </div>
            <h3 className="text-lg font-bold text-slate-900">High School Gradebook</h3>
            <p className="text-slate-600 text-xs leading-relaxed">
              Full support for Senior High / KCSE 12-point scaling (A through E), Mean GPA calculations, exam series tracking, and rank distribution.
            </p>
            <ul className="text-xs text-slate-500 space-y-1.5 pt-2">
              <li className="flex items-center gap-1.5">
                <CheckCircle2 className="w-3.5 h-3.5 text-emerald-500 shrink-0" /> 12-Point Grade Points Engine
              </li>
              <li className="flex items-center gap-1.5">
                <CheckCircle2 className="w-3.5 h-3.5 text-emerald-500 shrink-0" /> Subject Comparison & Rankings
              </li>
            </ul>
          </div>

          {/* Feature 3: Automated Reports */}
          <div className="bg-white rounded-2xl p-6 border border-slate-200 shadow-xs hover:shadow-md transition-shadow space-y-3">
            <div className="w-12 h-12 rounded-xl bg-emerald-50 text-emerald-600 flex items-center justify-center">
              <FileText className="w-6 h-6" />
            </div>
            <h3 className="text-lg font-bold text-slate-900">Automated Report Cards</h3>
            <p className="text-slate-600 text-xs leading-relaxed">
              Generate termly report cards automatically in 1-click. Complete with official school logo crest, principal stamp, attendance graphs, and AI insights.
            </p>
            <ul className="text-xs text-slate-500 space-y-1.5 pt-2">
              <li className="flex items-center gap-1.5">
                <CheckCircle2 className="w-3.5 h-3.5 text-emerald-500 shrink-0" /> Batch PDF Report Exporter
              </li>
              <li className="flex items-center gap-1.5">
                <CheckCircle2 className="w-3.5 h-3.5 text-emerald-500 shrink-0" /> Principal & Class Teacher Stamps
              </li>
            </ul>
          </div>

          {/* Feature 4: Email Notifications */}
          <div className="bg-white rounded-2xl p-6 border border-slate-200 shadow-xs hover:shadow-md transition-shadow space-y-3">
            <div className="w-12 h-12 rounded-xl bg-purple-50 text-purple-600 flex items-center justify-center">
              <Mail className="w-6 h-6" />
            </div>
            <h3 className="text-lg font-bold text-slate-900">Parent Email Notifications</h3>
            <p className="text-slate-600 text-xs leading-relaxed">
              Automated parent notification engine for grade releases, low performance intervention alerts, attendance notices, and custom school broadcasts.
            </p>
            <ul className="text-xs text-slate-500 space-y-1.5 pt-2">
              <li className="flex items-center gap-1.5">
                <CheckCircle2 className="w-3.5 h-3.5 text-emerald-500 shrink-0" /> Real-time Email Delivery Engine
              </li>
              <li className="flex items-center gap-1.5">
                <CheckCircle2 className="w-3.5 h-3.5 text-emerald-500 shrink-0" /> Customizable HTML Templates
              </li>
            </ul>
          </div>

        </div>
      </section>

      {/* AI Reasoning & High Thinking Highlights */}
      <section className="bg-gradient-to-r from-slate-900 via-indigo-950 to-slate-900 text-white py-14 px-4 sm:px-6 lg:px-8 border-y border-slate-800">
        <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-8 items-center">
          <div className="space-y-4">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-amber-500/20 text-amber-300 border border-amber-400/30 text-xs font-semibold">
              <Sparkles className="w-3.5 h-3.5" /> Gemini 3.1 Pro (High Thinking)
            </div>
            <h2 className="text-2xl sm:text-4xl font-bold tracking-tight text-white leading-tight">
              Automated Diagnostic AI Progress Comments
            </h2>
            <p className="text-slate-300 text-sm leading-relaxed">
              Every student report can be automatically analyzed using Gemini's high thinking model. The system cross-references strand scores, core competency ratings, and attendance history to generate constructive, personalized guidance for parents and teachers.
            </p>
            <div className="flex items-center gap-4 pt-2">
              <button
                onClick={() => onNavigate("teacher")}
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg bg-indigo-600 hover:bg-indigo-500 text-white font-semibold text-xs transition-colors"
              >
                Try AI Comment Generator <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>

          <div className="bg-slate-800/80 rounded-2xl p-6 border border-slate-700/80 shadow-xl space-y-4">
            <div className="flex items-center justify-between border-b border-slate-700/60 pb-3">
              <span className="text-xs font-semibold text-indigo-400 flex items-center gap-2">
                <Sparkles className="w-4 h-4 text-amber-400" /> AI Diagnostic Output Sample
              </span>
              <span className="text-[11px] text-slate-400">Model: gemini-3.1-pro-preview</span>
            </div>
            <div className="text-xs text-slate-300 font-mono leading-relaxed space-y-2 bg-slate-950/60 p-4 rounded-xl border border-slate-800">
              <p className="text-amber-300 font-semibold">Thinking Process (Level: HIGH):</p>
              <p className="text-slate-400 italic">"Analyzing Grade 8 CBC student: Exceeding Expectations in Integrated Science & Digital Literacy, Approaching in Agriculture. Attendance: 96.5%..."</p>
              <div className="border-t border-slate-800 pt-2 text-slate-200 font-sans space-y-1">
                <p className="font-bold text-white">Summary Remark:</p>
                <p>"Amani Kibet shows exceptional mastery in Scientific Inquiry and Digital Coding. Her critical thinking rating is at EE. To achieve balanced excellence, home guidance in soil testing formulas is recommended."</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Action Footer Callout */}
      <section className="py-14 px-4 text-center max-w-4xl mx-auto space-y-4">
        <SchoolLogo logoUrl={settings.primaryLogoUrl} size="lg" className="mx-auto" />
        <h3 className="text-2xl font-bold text-slate-900">
          Ready to Streamline CBC & High School Progress Tracking?
        </h3>
        <p className="text-slate-600 text-sm">
          Select your portal role below to get started instantly.
        </p>
        <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
          <button
            onClick={() => onNavigate("teacher")}
            className="px-5 py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white font-bold text-xs shadow-sm transition-colors cursor-pointer"
          >
            Teacher Portal
          </button>
          <button
            onClick={() => onNavigate("parent")}
            className="px-5 py-2.5 rounded-xl bg-slate-900 hover:bg-slate-800 text-white font-bold text-xs shadow-sm transition-colors cursor-pointer"
          >
            Parent Portal
          </button>
          <button
            onClick={() => onNavigate("reports")}
            className="px-5 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs shadow-sm transition-colors cursor-pointer"
          >
            Automated Reports Engine
          </button>
        </div>
      </section>
    </div>
  );
};
