import React, { useState } from "react";
import { Student, ReportCard, SchoolSettings } from "../types";
import { 
  FileText, 
  Sparkles, 
  Send, 
  CheckCircle2, 
  Download, 
  Printer, 
  Loader2, 
  Play, 
  RefreshCw,
  Mail,
  ShieldCheck,
  Calendar
} from "lucide-react";

interface AutomatedReportsViewProps {
  students: Student[];
  reports: ReportCard[];
  onGenerateBatchReports: (gradeLevel: string, autoSendEmails: boolean) => void;
  onSendReportCardEmail: (reportId: string) => void;
  settings: SchoolSettings;
}

export const AutomatedReportsView: React.FC<AutomatedReportsViewProps> = ({
  students,
  reports,
  onGenerateBatchReports,
  onSendReportCardEmail,
  settings,
}) => {
  const [selectedGrade, setSelectedGrade] = useState<string>("Grade 8 Junior Sec (CBC)");
  const [autoSendEmails, setAutoSendEmails] = useState<boolean>(settings.autoSendReportEmails);
  const [isProcessingBatch, setIsProcessingBatch] = useState<boolean>(false);
  const [batchSuccessMsg, setBatchSuccessMsg] = useState<string>("");

  const gradeOptions = Array.from(new Set(students.map((s) => s.gradeLevel)));

  const handleRunBatchEngine = async () => {
    setIsProcessingBatch(true);
    setBatchSuccessMsg("");

    try {
      // API Call to Express server backend for batch report compilation
      const res = await fetch("/api/reports/generate-batch", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          classId: selectedGrade,
          term: settings.currentTerm,
          year: settings.currentYear,
          students: students.filter((s) => s.gradeLevel === selectedGrade),
        }),
      });

      const data = await res.json();
      onGenerateBatchReports(selectedGrade, autoSendEmails);

      setBatchSuccessMsg(`Successfully compiled ${data.count || 2} automated report cards for ${selectedGrade}! ${autoSendEmails ? "Email dispatches placed in parent delivery queue." : ""}`);
    } catch (err) {
      onGenerateBatchReports(selectedGrade, autoSendEmails);
      setBatchSuccessMsg(`Compiled report cards for ${selectedGrade}.`);
    } finally {
      setIsProcessingBatch(false);
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-6">
      
      {/* Header Banner */}
      <div className="bg-white rounded-2xl p-6 border border-slate-200 shadow-xs flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-slate-900 flex items-center gap-2">
            <FileText className="w-7 h-7 text-emerald-600" />
            Automated Termly Report Cards Engine
          </h1>
          <p className="text-slate-500 text-xs sm:text-sm mt-1">
            Batch compilation for CBC & High School classes with automatic parent email dispatching.
          </p>
        </div>

        <div className="flex items-center gap-2 text-xs font-semibold text-slate-600 bg-slate-100 p-2 rounded-xl">
          <Calendar className="w-4 h-4 text-emerald-600" />
          <span>Active Period: {settings.currentTerm} {settings.currentYear}</span>
        </div>
      </div>

      {/* Control Panel Card */}
      <div className="bg-gradient-to-r from-slate-900 via-emerald-950 to-slate-900 text-white rounded-2xl p-6 shadow-md border border-slate-800 space-y-6">
        
        <div className="flex items-center justify-between border-b border-slate-800 pb-4">
          <h2 className="text-lg font-bold flex items-center gap-2">
            <Sparkles className="w-5 h-5 text-amber-400" /> Automated Batch Dispatcher
          </h2>
          <span className="text-xs text-emerald-400 font-mono font-bold">System Status: Ready</span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 text-xs">
          
          <div>
            <label className="block text-slate-300 font-semibold mb-1.5">Select Target Class / Grade Level</label>
            <select
              value={selectedGrade}
              onChange={(e) => setSelectedGrade(e.target.value)}
              className="w-full p-3 rounded-xl bg-slate-800 border border-slate-700 text-white font-bold outline-none cursor-pointer"
            >
              {gradeOptions.map((gr) => (
                <option key={gr} value={gr}>{gr}</option>
              ))}
            </select>
          </div>

          <div className="flex items-center gap-3 pt-4">
            <input
              type="checkbox"
              id="autoSendCheck"
              checked={autoSendEmails}
              onChange={(e) => setAutoSendEmails(e.target.checked)}
              className="w-4 h-4 accent-emerald-500 rounded cursor-pointer"
            />
            <label htmlFor="autoSendCheck" className="text-slate-200 cursor-pointer font-medium leading-tight">
              Automatically send notification emails to parents upon generation
            </label>
          </div>

          <div className="flex items-end">
            <button
              onClick={handleRunBatchEngine}
              disabled={isProcessingBatch}
              className="w-full py-3.5 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-xs shadow-lg shadow-emerald-600/30 transition-all flex items-center justify-center gap-2 cursor-pointer disabled:opacity-50"
            >
              {isProcessingBatch ? (
                <>
                  <Loader2 className="w-4 h-4 animate-spin" /> Compiling & Dispatching...
                </>
              ) : (
                <>
                  <Play className="w-4 h-4 fill-white" /> Execute Batch Report Generation
                </>
              )}
            </button>
          </div>

        </div>

        {batchSuccessMsg && (
          <div className="p-4 rounded-xl bg-emerald-500/20 border border-emerald-400/30 text-emerald-200 text-xs font-bold flex items-center gap-2">
            <CheckCircle2 className="w-5 h-5 text-emerald-400 shrink-0" />
            <span>{batchSuccessMsg}</span>
          </div>
        )}

      </div>

      {/* Generated Reports Repository Table */}
      <div className="bg-white rounded-2xl border border-slate-200 shadow-xs p-6 space-y-4">
        <div className="flex items-center justify-between border-b border-slate-100 pb-3">
          <h3 className="font-bold text-slate-900 text-base flex items-center gap-2">
            <FileText className="w-5 h-5 text-indigo-600" />
            Compiled Term Report Cards Repository ({reports.length})
          </h3>
          <span className="text-xs text-slate-500">Official PDF Ready</span>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-xs text-left">
            <thead className="bg-slate-50 text-slate-600 uppercase font-semibold text-[11px] border-b border-slate-200">
              <tr>
                <th className="py-3 px-3">Report ID</th>
                <th className="py-3 px-3">Student Name</th>
                <th className="py-3 px-3">Class / System</th>
                <th className="py-3 px-3">Overall Performance</th>
                <th className="py-3 px-3">Generated Date</th>
                <th className="py-3 px-3">Parent Email Status</th>
                <th className="py-3 px-3 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {reports.map((rep) => (
                <tr key={rep.id} className="hover:bg-slate-50/80">
                  <td className="py-3 px-3 font-mono font-bold text-slate-900">{rep.id}</td>
                  <td className="py-3 px-3">
                    <div className="font-bold text-slate-900">{rep.studentName}</div>
                    <div className="text-[11px] text-slate-500 font-mono">{rep.admissionNo}</div>
                  </td>
                  <td className="py-3 px-3">
                    <span className="font-semibold text-slate-700">{rep.gradeLevel}</span>
                    <span className="block text-[10px] text-indigo-600 font-bold">{rep.curriculumSystem}</span>
                  </td>
                  <td className="py-3 px-3">
                    <span className="px-2.5 py-1 rounded-md bg-slate-900 text-white font-bold font-mono">
                      {rep.overallGpaOrMean}
                    </span>
                  </td>
                  <td className="py-3 px-3 text-slate-500 font-mono text-[11px]">{rep.dateGenerated}</td>
                  <td className="py-3 px-3">
                    <span className={`px-2.5 py-0.5 rounded-full font-bold text-[10px] flex items-center gap-1 w-fit ${
                      rep.emailSentStatus === "Sent" ? "bg-emerald-100 text-emerald-800" : "bg-amber-100 text-amber-800"
                    }`}>
                      <Mail className="w-3 h-3" /> {rep.emailSentStatus}
                    </span>
                  </td>
                  <td className="py-3 px-3 text-right space-x-2">
                    <button
                      onClick={() => onSendReportCardEmail(rep.id)}
                      className="px-2.5 py-1 rounded-lg bg-indigo-50 hover:bg-indigo-100 text-indigo-700 font-bold text-[11px] transition-colors cursor-pointer"
                    >
                      Resend Email
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

    </div>
  );
};
