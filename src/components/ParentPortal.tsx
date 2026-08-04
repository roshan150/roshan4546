import React, { useState } from "react";
import { Student, ReportCard, NotificationLog, SchoolSettings } from "../types";
import { 
  Users, 
  Award, 
  BookOpen, 
  Printer, 
  Download, 
  Mail, 
  CheckCircle2, 
  Sparkles, 
  Calendar,
  ShieldCheck,
  ChevronRight,
  Clock,
  FileText,
  UserCheck
} from "lucide-react";
import { SchoolLogo } from "./SchoolLogo";
import { 
  ResponsiveContainer, 
  RadarChart, 
  PolarGrid, 
  PolarAngleAxis, 
  PolarRadiusAxis, 
  Radar 
} from "recharts";

interface ParentPortalProps {
  students: Student[];
  reports: ReportCard[];
  notificationLogs: NotificationLog[];
  settings: SchoolSettings;
}

export const ParentPortal: React.FC<ParentPortalProps> = ({
  students,
  reports,
  notificationLogs,
  settings,
}) => {
  const [selectedStudentId, setSelectedStudentId] = useState<string>(students[0]?.id || "");
  const [activeTab, setActiveTab] = useState<"overview" | "report_card" | "email_inbox">("overview");

  const currentStudent = students.find((s) => s.id === selectedStudentId) || students[0];
  const studentReports = reports.filter((r) => r.studentId === currentStudent?.id);
  const studentEmailLogs = notificationLogs.filter(
    (log) => log.recipientEmail === currentStudent?.parentEmail || log.studentId === currentStudent?.id
  );

  // CBC Competency Radar Data
  const radarData = currentStudent?.cbcCompetencies?.map((c) => ({
    competency: c.name.replace(" & ", "\n& "),
    rating: c.score,
    fullMark: 4,
  })) || [];

  const handlePrintReport = () => {
    window.print();
  };

  if (!currentStudent) {
    return (
      <div className="max-w-4xl mx-auto p-12 text-center text-slate-500">
        No student records found for Parent Portal.
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-6">
      
      {/* Parent Portal Header & Student Switcher */}
      <div className="bg-white rounded-2xl p-6 border border-slate-200 shadow-xs flex flex-wrap items-center justify-between gap-4 print:hidden">
        <div>
          <h1 className="text-2xl font-bold text-slate-900 flex items-center gap-2">
            <Users className="w-7 h-7 text-indigo-600" />
            Parent Student Progress Portal
          </h1>
          <p className="text-slate-500 text-xs sm:text-sm mt-1">
            Real-time CBC competency evaluation, High School marks, report cards, and communication logs.
          </p>
        </div>

        {/* Switch Student selector */}
        <div className="flex items-center gap-2 bg-slate-50 p-2 rounded-xl border border-slate-200">
          <span className="text-xs font-semibold text-slate-600">Selected Child:</span>
          <select
            value={selectedStudentId}
            onChange={(e) => setSelectedStudentId(e.target.value)}
            className="bg-white font-bold text-slate-900 text-xs px-3 py-1.5 rounded-lg border border-slate-200 cursor-pointer outline-none focus:ring-2 focus:ring-indigo-500"
          >
            {students.map((st) => (
              <option key={st.id} value={st.id}>
                {st.name} ({st.gradeLevel})
              </option>
            ))}
          </select>
        </div>
      </div>

      {/* Child Summary Hero Card */}
      <div className="bg-gradient-to-r from-slate-900 via-indigo-950 to-slate-900 text-white rounded-2xl p-6 border border-slate-800 shadow-md space-y-4 print:hidden">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-center gap-4">
            <img
              src={currentStudent.avatar}
              alt={currentStudent.name}
              className="w-16 h-16 rounded-full object-cover border-2 border-indigo-400 shadow-lg"
            />
            <div>
              <div className="flex items-center gap-2">
                <h2 className="text-xl font-extrabold">{currentStudent.name}</h2>
                <span className="px-2.5 py-0.5 rounded-full bg-indigo-500/30 text-indigo-200 border border-indigo-400/30 text-xs font-bold">
                  {currentStudent.curriculumSystem} System
                </span>
              </div>
              <p className="text-xs text-slate-300 mt-1">
                Class: <strong className="text-white">{currentStudent.gradeLevel}</strong> ({currentStudent.stream}) • Adm: <span className="font-mono text-indigo-200">{currentStudent.admissionNo}</span>
              </p>
              <p className="text-xs text-slate-400 mt-0.5">
                Parent Contact: {currentStudent.parentName} ({currentStudent.parentEmail})
              </p>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <div className="bg-slate-800/80 p-3 rounded-xl border border-slate-700/80 text-center">
              <span className="text-[10px] text-slate-400 block uppercase font-bold">Attendance</span>
              <span className="text-lg font-extrabold text-emerald-400">{currentStudent.attendanceRate}%</span>
            </div>
            <div className="bg-slate-800/80 p-3 rounded-xl border border-slate-700/80 text-center">
              <span className="text-[10px] text-slate-400 block uppercase font-bold">Status</span>
              <span className="text-sm font-bold text-amber-300">{currentStudent.status}</span>
            </div>
          </div>
        </div>

        {/* Portal Tabs */}
        <div className="flex border-t border-slate-800 pt-3 gap-2 text-xs font-semibold">
          <button
            onClick={() => setActiveTab("overview")}
            className={`px-4 py-2 rounded-xl transition-colors ${activeTab === "overview" ? "bg-indigo-600 text-white shadow-xs" : "text-slate-300 hover:bg-slate-800"}`}
          >
            Academic Progress & Strands
          </button>
          <button
            onClick={() => setActiveTab("report_card")}
            className={`px-4 py-2 rounded-xl transition-colors flex items-center gap-1.5 ${activeTab === "report_card" ? "bg-indigo-600 text-white shadow-xs" : "text-slate-300 hover:bg-slate-800"}`}
          >
            <FileText className="w-4 h-4" /> Official Term Report Card
          </button>
          <button
            onClick={() => setActiveTab("email_inbox")}
            className={`px-4 py-2 rounded-xl transition-colors flex items-center gap-1.5 relative ${activeTab === "email_inbox" ? "bg-indigo-600 text-white shadow-xs" : "text-slate-300 hover:bg-slate-800"}`}
          >
            <Mail className="w-4 h-4" /> School Notification Alerts ({studentEmailLogs.length})
          </button>
        </div>
      </div>

      {/* TAB 1: ACADEMIC PROGRESS OVERVIEW */}
      {activeTab === "overview" && (
        <div className="space-y-6">
          
          {/* AI Progress Insight Banner */}
          {currentStudent.aiProgressReport && (
            <div className="bg-gradient-to-r from-indigo-900 to-slate-900 text-white rounded-2xl p-5 border border-indigo-500/30 shadow-xs space-y-2">
              <div className="flex items-center gap-2 text-amber-300 font-bold text-xs uppercase tracking-wider">
                <Sparkles className="w-4 h-4" /> AI Teacher Diagnostic & Guidance for Parents
              </div>
              <p className="text-xs text-slate-200 leading-relaxed">
                {currentStudent.aiProgressReport}
              </p>
            </div>
          )}

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
            
            {/* Strands or High School Scores (7 cols) */}
            <div className="lg:col-span-7 bg-white rounded-2xl border border-slate-200 p-6 shadow-xs space-y-4">
              <h3 className="font-bold text-slate-900 text-base flex items-center gap-2">
                <BookOpen className="w-5 h-5 text-indigo-600" />
                {currentStudent.curriculumSystem === "CBC" ? "CBC Subject Strands Evaluation" : "Senior High School Exam Ratings"}
              </h3>

              {currentStudent.curriculumSystem === "CBC" ? (
                <div className="space-y-3">
                  {currentStudent.cbcStrands.map((s) => (
                    <div key={s.id} className="p-3.5 rounded-xl border border-slate-200 bg-slate-50/50 space-y-1.5">
                      <div className="flex items-center justify-between">
                        <span className="font-bold text-slate-900 text-xs sm:text-sm">{s.subject}</span>
                        <span className={`px-2.5 py-0.5 rounded-md font-bold text-xs ${
                          s.rating === "EE" ? "bg-emerald-100 text-emerald-800" :
                          s.rating === "ME" ? "bg-indigo-100 text-indigo-800" :
                          s.rating === "AE" ? "bg-amber-100 text-amber-800" : "bg-rose-100 text-rose-800"
                        }`}>
                          {s.rating} - {s.rating === "EE" ? "Exceeding Expectations" : s.rating === "ME" ? "Meeting Expectations" : "Approaching Expectations"}
                        </span>
                      </div>
                      <p className="text-xs font-semibold text-slate-700">{s.strand} ({s.subStrand})</p>
                      <p className="text-xs text-slate-500 italic">"{s.evidence || s.teacherRemarks}"</p>
                    </div>
                  ))}
                </div>
              ) : (
                <div className="space-y-2">
                  {currentStudent.highSchoolScores.map((h) => (
                    <div key={h.id} className="p-3 rounded-xl border border-slate-200 bg-slate-50 flex items-center justify-between">
                      <div>
                        <h4 className="font-bold text-slate-900 text-xs sm:text-sm">{h.subject}</h4>
                        <p className="text-xs text-slate-500">{h.examSeries} Series • {h.teacherRemarks}</p>
                      </div>
                      <div className="text-right">
                        <span className="text-base font-extrabold text-slate-900 font-mono">{h.score}%</span>
                        <span className="block text-xs font-bold text-indigo-600 font-mono">{h.grade} ({h.points} pts)</span>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>

            {/* Competency Radar or High School Summary (5 cols) */}
            <div className="lg:col-span-5 bg-white rounded-2xl border border-slate-200 p-6 shadow-xs space-y-4">
              <h3 className="font-bold text-slate-900 text-base flex items-center gap-2">
                <Award className="w-5 h-5 text-amber-500" />
                7 Core Competencies Mastery
              </h3>

              {radarData.length > 0 ? (
                <div className="space-y-4">
                  <div className="h-56 w-full">
                    <ResponsiveContainer width="100%" height="100%">
                      <RadarChart data={radarData}>
                        <PolarGrid stroke="#e2e8f0" />
                        <PolarAngleAxis dataKey="competency" stroke="#475569" tick={{ fontSize: 9 }} />
                        <PolarRadiusAxis angle={30} domain={[0, 4]} stroke="#94a3b8" />
                        <Radar name={currentStudent.name} dataKey="rating" stroke="#4f46e5" fill="#6366f1" fillOpacity={0.4} />
                      </RadarChart>
                    </ResponsiveContainer>
                  </div>

                  <div className="space-y-1.5 text-xs">
                    {currentStudent.cbcCompetencies.map((c, i) => (
                      <div key={i} className="flex items-center justify-between text-slate-700 border-b border-slate-100 pb-1">
                        <span>{c.name}</span>
                        <span className="font-bold text-indigo-600 font-mono">{c.rating} ({c.score}/4)</span>
                      </div>
                    ))}
                  </div>
                </div>
              ) : (
                <p className="text-xs text-slate-500">No competency radar entries available.</p>
              )}
            </div>

          </div>
        </div>
      )}

      {/* TAB 2: OFFICIAL TERM REPORT CARD (PRINTABLE PDF READY) */}
      {activeTab === "report_card" && (
        <div className="space-y-4">
          
          {/* Print Controls Header */}
          <div className="flex items-center justify-between bg-slate-900 text-white p-4 rounded-xl print:hidden">
            <span className="text-xs font-semibold flex items-center gap-2">
              <FileText className="w-4 h-4 text-emerald-400" /> Official Academic Report Card - Ready for Download or Printing
            </span>
            <button
              onClick={handlePrintReport}
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-xs transition-colors cursor-pointer shadow-sm"
            >
              <Printer className="w-4 h-4" /> Print / Download PDF
            </button>
          </div>

          {/* Actual Printable Report Card Document Sheet */}
          <div className="bg-white rounded-2xl border-2 border-slate-300 p-8 shadow-xl max-w-4xl mx-auto space-y-6 text-slate-900 print:border-none print:shadow-none print:p-0">
            
            {/* Report Header with Primary School Crest Logo */}
            <div className="border-b-2 border-slate-900 pb-6 flex items-center justify-between gap-6">
              <SchoolLogo logoUrl={settings.primaryLogoUrl} size="xl" schoolName={settings.schoolName} />
              
              <div className="text-right">
                <h2 className="text-xl font-extrabold uppercase tracking-wide text-slate-900">
                  OFFICIAL ACADEMIC REPORT CARD
                </h2>
                <p className="text-xs font-bold text-indigo-700">
                  {settings.schoolName} • {settings.currentTerm} {settings.currentYear}
                </p>
                <p className="text-[11px] text-slate-500 mt-0.5">{settings.address} • {settings.email}</p>
              </div>
            </div>

            {/* Student & Term Info Grid */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 p-4 rounded-xl bg-slate-50 border border-slate-200 text-xs">
              <div>
                <span className="text-slate-500 block text-[10px] font-bold uppercase">Student Name</span>
                <strong className="text-slate-900 text-sm">{currentStudent.name}</strong>
              </div>
              <div>
                <span className="text-slate-500 block text-[10px] font-bold uppercase">Admission No</span>
                <strong className="font-mono text-slate-900">{currentStudent.admissionNo}</strong>
              </div>
              <div>
                <span className="text-slate-500 block text-[10px] font-bold uppercase">Class / Stream</span>
                <strong className="text-slate-900">{currentStudent.gradeLevel} ({currentStudent.stream})</strong>
              </div>
              <div>
                <span className="text-slate-500 block text-[10px] font-bold uppercase">Curriculum System</span>
                <strong className="text-indigo-700">{currentStudent.curriculumSystem} System</strong>
              </div>
            </div>

            {/* Grades Table */}
            <div>
              <h3 className="font-bold text-sm uppercase text-slate-900 mb-2 border-b border-slate-200 pb-1">
                Subject Assessment & Strand Performance Breakdown
              </h3>

              {currentStudent.curriculumSystem === "CBC" ? (
                <table className="w-full text-xs border border-slate-300">
                  <thead className="bg-slate-100 text-slate-800 font-bold border-b border-slate-300">
                    <tr>
                      <th className="p-2 border.r border-slate-300 text-left">Learning Area</th>
                      <th className="p-2 border-r border-slate-300 text-left">Strand / Sub-Strand</th>
                      <th className="p-2 border-r border-slate-300 text-center">Competency Rating</th>
                      <th className="p-2 text-left">Teacher Observation & Evidence</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-200">
                    {currentStudent.cbcStrands.map((s) => (
                      <tr key={s.id}>
                        <td className="p-2 border-r border-slate-200 font-bold">{s.subject}</td>
                        <td className="p-2 border-r border-slate-200">{s.strand} ({s.subStrand})</td>
                        <td className="p-2 border-r border-slate-200 text-center font-bold">
                          {s.rating}
                        </td>
                        <td className="p-2 text-slate-600">{s.evidence || s.teacherRemarks}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              ) : (
                <table className="w-full text-xs border border-slate-300">
                  <thead className="bg-slate-100 text-slate-800 font-bold border-b border-slate-300">
                    <tr>
                      <th className="p-2 border-r border-slate-300 text-left">Subject</th>
                      <th className="p-2 border-r border-slate-300 text-center">Exam Series</th>
                      <th className="p-2 border-r border-slate-300 text-center">Score %</th>
                      <th className="p-2 border-r border-slate-300 text-center">KCSE Grade</th>
                      <th className="p-2 border-r border-slate-300 text-center">Points (Max 12)</th>
                      <th className="p-2 text-left">Teacher Remark</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-200">
                    {currentStudent.highSchoolScores.map((h) => (
                      <tr key={h.id}>
                        <td className="p-2 border-r border-slate-200 font-bold">{h.subject}</td>
                        <td className="p-2 border-r border-slate-200 text-center">{h.examSeries}</td>
                        <td className="p-2 border-r border-slate-200 text-center font-mono font-bold">{h.score}%</td>
                        <td className="p-2 border-r border-slate-200 text-center font-bold">{h.grade}</td>
                        <td className="p-2 border-r border-slate-200 text-center font-mono">{h.points}</td>
                        <td className="p-2 text-slate-600">{h.teacherRemarks}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              )}
            </div>

            {/* Attendance & AI Summary */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs">
              <div className="p-4 rounded-xl bg-slate-50 border border-slate-200 space-y-1">
                <h4 className="font-bold text-slate-900 uppercase text-[11px]">Attendance & Discipline Record</h4>
                <p>Total School Days: <strong>60 Days</strong></p>
                <p>Days Present: <strong className="text-emerald-700">{Math.round((currentStudent.attendanceRate / 100) * 60)} Days</strong> ({currentStudent.attendanceRate}%)</p>
                <p>Conduct & Discipline: <strong className="text-slate-800">Satisfactory & Disciplined</strong></p>
              </div>

              <div className="p-4 rounded-xl bg-indigo-50/70 border border-indigo-200 space-y-1">
                <h4 className="font-bold text-indigo-900 uppercase text-[11px] flex items-center gap-1">
                  <Sparkles className="w-3.5 h-3.5 text-amber-500" /> AI Diagnostic Summary
                </h4>
                <p className="text-slate-700 italic text-[11px]">
                  {currentStudent.aiProgressReport || "Student exhibits good steady effort across strands."}
                </p>
              </div>
            </div>

            {/* Signatures & Principal Stamp Block */}
            <div className="pt-6 border-t-2 border-slate-300 grid grid-cols-2 gap-8 text-xs">
              <div className="space-y-6">
                <p className="font-bold text-slate-800">Class Teacher's Remark & Signature:</p>
                <div className="border-b border-slate-400 w-48"></div>
                <p className="text-slate-500 italic">Date: {new Date().toLocaleDateString()}</p>
              </div>

              <div className="space-y-6 text-right">
                <p className="font-bold text-slate-800">Principal's Signature & School Seal:</p>
                <div className="inline-block p-2 border-2 border-indigo-600 rounded-lg text-indigo-700 font-bold font-serif text-[11px] transform -rotate-2">
                  OFFICIAL SCHOOL SEAL<br />
                  {settings.principalName}
                </div>
                <p className="text-slate-500 italic">Term 3 Reopening Date: September 7, 2026</p>
              </div>
            </div>

          </div>
        </div>
      )}

      {/* TAB 3: RECEIVED EMAIL NOTIFICATION LOGS */}
      {activeTab === "email_inbox" && (
        <div className="bg-white rounded-2xl border border-slate-200 p-6 shadow-xs space-y-4">
          <div className="flex items-center justify-between border-b border-slate-100 pb-3">
            <h3 className="font-bold text-slate-900 text-base flex items-center gap-2">
              <Mail className="w-5 h-5 text-indigo-600" />
              Parent Email Dispatch Inbox ({studentEmailLogs.length})
            </h3>
            <span className="text-xs text-slate-500 font-mono">Recipient: {currentStudent.parentEmail}</span>
          </div>

          <div className="space-y-3">
            {studentEmailLogs.map((log) => (
              <div key={log.id} className="p-4 rounded-xl border border-slate-200 bg-slate-50/70 space-y-2">
                <div className="flex items-center justify-between">
                  <span className="font-bold text-slate-900 text-xs sm:text-sm">{log.subject}</span>
                  <span className="px-2.5 py-0.5 rounded-full bg-emerald-100 text-emerald-800 font-bold text-[10px] flex items-center gap-1">
                    <CheckCircle2 className="w-3 h-3 text-emerald-600" /> {log.status} ({log.deliveryCode})
                  </span>
                </div>
                <p className="text-xs text-slate-500 flex items-center gap-2">
                  <Clock className="w-3.5 h-3.5" /> Dispatched At: {log.sentAt} • Trigger: <strong>{log.triggerType}</strong>
                </p>
                <div className="bg-white p-3 rounded-lg border border-slate-200 text-xs text-slate-700 whitespace-pre-wrap font-sans">
                  {log.fullBody || log.bodyPreview}
                </div>
              </div>
            ))}

            {studentEmailLogs.length === 0 && (
              <div className="py-8 text-center text-slate-400 text-xs">
                No email notifications dispatched to this parent yet.
              </div>
            )}
          </div>
        </div>
      )}

    </div>
  );
};
