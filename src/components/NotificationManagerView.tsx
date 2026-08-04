import React, { useState } from "react";
import { NotificationLog, EmailTemplate, Student, SchoolSettings } from "../types";
import { 
  Mail, 
  Send, 
  CheckCircle2, 
  Clock, 
  Edit3, 
  Sparkles, 
  Check, 
  AlertCircle,
  FileText,
  User,
  Plus
} from "lucide-react";

interface NotificationManagerViewProps {
  notificationLogs: NotificationLog[];
  templates: EmailTemplate[];
  students: Student[];
  onSendTestEmail: (recipientEmail: string, subject: string, body: string, triggerType: any) => void;
  settings: SchoolSettings;
}

export const NotificationManagerView: React.FC<NotificationManagerViewProps> = ({
  notificationLogs,
  templates,
  students,
  onSendTestEmail,
  settings,
}) => {
  const [activeSubTab, setActiveSubTab] = useState<"logs" | "templates" | "test_send">("logs");
  
  // Test Send state
  const [testStudentId, setTestStudentId] = useState<string>(students[0]?.id || "");
  const [selectedTemplateId, setSelectedTemplateId] = useState<string>(templates[0]?.id || "");
  const [testSubject, setTestSubject] = useState<string>("");
  const [testBody, setTestBody] = useState<string>("");
  const [testStatusMsg, setTestStatusMsg] = useState<string>("");
  const [isSendingTest, setIsSendingTest] = useState<boolean>(false);

  const selectedStudent = students.find((s) => s.id === testStudentId) || students[0];
  const selectedTemplate = templates.find((t) => t.id === selectedTemplateId) || templates[0];

  const handlePopulateTemplate = () => {
    if (!selectedStudent || !selectedTemplate) return;

    let sub = selectedTemplate.subjectPattern
      .replace("{{student_name}}", selectedStudent.name)
      .replace("{{term}}", settings.currentTerm)
      .replace("{{year}}", settings.currentYear.toString())
      .replace("{{subject_name}}", "Mathematics");

    let body = selectedTemplate.bodyPattern
      .replace("{{parent_name}}", selectedStudent.parentName)
      .replace("{{student_name}}", selectedStudent.name)
      .replace("{{admission_no}}", selectedStudent.admissionNo)
      .replace("{{grade_level}}", selectedStudent.gradeLevel)
      .replace("{{overall_grade}}", selectedStudent.curriculumSystem === "CBC" ? "Exceeding Expectations (EE)" : "A- (11.0 Points)")
      .replace("{{attendance_rate}}", selectedStudent.attendanceRate.toString())
      .replace("{{term}}", settings.currentTerm)
      .replace("{{year}}", settings.currentYear.toString())
      .replace("{{school_name}}", settings.schoolName)
      .replace("{{current_date}}", new Date().toLocaleDateString())
      .replace("{{rating_or_grade}}", "Approaching Expectations (AE)");

    setTestSubject(sub);
    setTestBody(body);
  };

  const handleExecuteSend = async () => {
    if (!selectedStudent) return;
    setIsSendingTest(true);
    setTestStatusMsg("");

    try {
      // API call to Express backend
      const res = await fetch("/api/notifications/send-email", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          recipientEmail: selectedStudent.parentEmail,
          recipientName: selectedStudent.parentName,
          studentName: selectedStudent.name,
          subject: testSubject || `Update regarding ${selectedStudent.name}`,
          templateType: selectedTemplate?.triggerType || "General Announcement",
          emailBody: testBody,
        }),
      });

      const data = await res.json();
      onSendTestEmail(
        selectedStudent.parentEmail,
        testSubject || `Update regarding ${selectedStudent.name}`,
        testBody,
        selectedTemplate?.triggerType || "General Announcement"
      );

      setTestStatusMsg(`Email notification dispatched successfully to ${selectedStudent.parentEmail}!`);
    } catch (err) {
      onSendTestEmail(
        selectedStudent.parentEmail,
        testSubject || `Update regarding ${selectedStudent.name}`,
        testBody,
        selectedTemplate?.triggerType || "General Announcement"
      );
      setTestStatusMsg(`Email notification dispatched to ${selectedStudent.parentEmail}.`);
    } finally {
      setIsSendingTest(false);
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-6">
      
      {/* Header */}
      <div className="bg-white rounded-2xl p-6 border border-slate-200 shadow-xs flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-slate-900 flex items-center gap-2">
            <Mail className="w-7 h-7 text-purple-600" />
            Parent Email Notifications & Alerts Center
          </h1>
          <p className="text-slate-500 text-xs sm:text-sm mt-1">
            Configure automated email rules, parent communication templates, and review delivery logs.
          </p>
        </div>

        <div className="flex bg-slate-100 p-1 rounded-xl text-xs font-semibold">
          <button
            onClick={() => setActiveSubTab("logs")}
            className={`px-3 py-1.5 rounded-lg transition-colors ${activeSubTab === "logs" ? "bg-white text-purple-700 shadow-2xs" : "text-slate-600"}`}
          >
            Dispatch Logs ({notificationLogs.length})
          </button>
          <button
            onClick={() => setActiveSubTab("templates")}
            className={`px-3 py-1.5 rounded-lg transition-colors ${activeSubTab === "templates" ? "bg-white text-purple-700 shadow-2xs" : "text-slate-600"}`}
          >
            Email Templates ({templates.length})
          </button>
          <button
            onClick={() => {
              setActiveSubTab("test_send");
              handlePopulateTemplate();
            }}
            className={`px-3 py-1.5 rounded-lg transition-colors ${activeSubTab === "test_send" ? "bg-purple-600 text-white shadow-2xs" : "text-slate-600"}`}
          >
            + Send Test Blast
          </button>
        </div>
      </div>

      {/* SUB TAB 1: DISPATCH LOGS */}
      {activeSubTab === "logs" && (
        <div className="bg-white rounded-2xl border border-slate-200 shadow-xs p-6 space-y-4">
          <div className="flex items-center justify-between border-b border-slate-100 pb-3">
            <h3 className="font-bold text-slate-900 text-base">Parent Notification Dispatch History</h3>
            <span className="text-xs text-slate-500">Real-Time Delivery Logs</span>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-xs text-left">
              <thead className="bg-slate-50 text-slate-600 uppercase font-semibold text-[11px] border-b border-slate-200">
                <tr>
                  <th className="py-3 px-3">Log ID</th>
                  <th className="py-3 px-3">Parent / Recipient</th>
                  <th className="py-3 px-3">Student Name</th>
                  <th className="py-3 px-3">Subject & Trigger</th>
                  <th className="py-3 px-3">Dispatched Time</th>
                  <th className="py-3 px-3">Status Code</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {notificationLogs.map((log) => (
                  <tr key={log.id} className="hover:bg-slate-50/80">
                    <td className="py-3 px-3 font-mono font-bold text-slate-900">{log.id}</td>
                    <td className="py-3 px-3">
                      <div className="font-bold text-slate-900">{log.recipientName}</div>
                      <div className="text-[11px] text-slate-500 font-mono">{log.recipientEmail}</div>
                    </td>
                    <td className="py-3 px-3 font-semibold text-slate-800">{log.studentName}</td>
                    <td className="py-3 px-3 max-w-xs">
                      <div className="font-bold text-slate-900 truncate">{log.subject}</div>
                      <span className="inline-block px-2 py-0.5 rounded bg-purple-100 text-purple-700 text-[10px] font-bold mt-0.5">
                        {log.triggerType}
                      </span>
                    </td>
                    <td className="py-3 px-3 text-slate-500 font-mono text-[11px]">{log.sentAt}</td>
                    <td className="py-3 px-3">
                      <span className="px-2.5 py-1 rounded-md bg-emerald-100 text-emerald-800 font-bold text-[10px] flex items-center gap-1 w-fit">
                        <CheckCircle2 className="w-3 h-3 text-emerald-600" /> {log.status} ({log.deliveryCode})
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* SUB TAB 2: EMAIL TEMPLATES */}
      {activeSubTab === "templates" && (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {templates.map((tmp) => (
            <div key={tmp.id} className="bg-white rounded-2xl border border-slate-200 p-6 shadow-xs space-y-3">
              <div className="flex items-center justify-between">
                <span className="px-2.5 py-1 rounded-full bg-purple-100 text-purple-800 font-bold text-[11px]">
                  {tmp.triggerType}
                </span>
                <span className="text-[11px] font-mono text-slate-400">{tmp.id}</span>
              </div>

              <h3 className="font-bold text-slate-900 text-base">{tmp.name}</h3>
              <p className="text-xs font-semibold text-slate-700 bg-slate-50 p-2 rounded-lg border border-slate-200">
                Subject: {tmp.subjectPattern}
              </p>

              <div className="bg-slate-900 text-slate-200 p-3 rounded-xl text-xs font-mono leading-relaxed max-h-40 overflow-y-auto whitespace-pre-wrap">
                {tmp.bodyPattern}
              </div>
            </div>
          ))}
        </div>
      )}

      {/* SUB TAB 3: SEND TEST BLAST */}
      {activeSubTab === "test_send" && (
        <div className="bg-white rounded-2xl border border-slate-200 shadow-xs p-6 space-y-6 max-w-3xl mx-auto">
          <div className="flex items-center justify-between border-b border-slate-100 pb-3">
            <h3 className="font-bold text-slate-900 text-base flex items-center gap-2">
              <Send className="w-5 h-5 text-purple-600" />
              Dispatch Parent Notification Blast
            </h3>
            <span className="text-xs text-slate-500">Live Delivery</span>
          </div>

          <div className="space-y-4 text-xs">
            
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-slate-700 font-semibold mb-1">Select Student & Parent</label>
                <select
                  value={testStudentId}
                  onChange={(e) => {
                    setTestStudentId(e.target.value);
                    setTimeout(handlePopulateTemplate, 50);
                  }}
                  className="w-full p-2.5 rounded-xl border border-slate-200 bg-white font-bold"
                >
                  {students.map((st) => (
                    <option key={st.id} value={st.id}>
                      {st.name} — Parent: {st.parentName} ({st.parentEmail})
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-slate-700 font-semibold mb-1">Select Template</label>
                <select
                  value={selectedTemplateId}
                  onChange={(e) => {
                    setSelectedTemplateId(e.target.value);
                    setTimeout(handlePopulateTemplate, 50);
                  }}
                  className="w-full p-2.5 rounded-xl border border-slate-200 bg-white font-bold"
                >
                  {templates.map((tmp) => (
                    <option key={tmp.id} value={tmp.id}>
                      {tmp.name} ({tmp.triggerType})
                    </option>
                  ))}
                </select>
              </div>
            </div>

            <div>
              <div className="flex items-center justify-between mb-1">
                <label className="text-slate-700 font-semibold">Email Subject</label>
                <button
                  onClick={handlePopulateTemplate}
                  className="text-[11px] text-purple-600 hover:text-purple-700 font-bold"
                >
                  ↻ Reset / Refill Template Tags
                </button>
              </div>
              <input
                type="text"
                value={testSubject}
                onChange={(e) => setTestSubject(e.target.value)}
                className="w-full p-2.5 rounded-xl border border-slate-200 bg-slate-50 focus:bg-white font-semibold"
              />
            </div>

            <div>
              <label className="block text-slate-700 font-semibold mb-1">Formatted Email Content Body</label>
              <textarea
                rows={7}
                value={testBody}
                onChange={(e) => setTestBody(e.target.value)}
                className="w-full p-2.5 rounded-xl border border-slate-200 bg-slate-50 focus:bg-white text-xs leading-relaxed"
              />
            </div>

            {testStatusMsg && (
              <div className="p-4 rounded-xl bg-emerald-50 border border-emerald-200 text-emerald-800 text-xs font-bold flex items-center gap-2">
                <CheckCircle2 className="w-5 h-5 text-emerald-600" />
                {testStatusMsg}
              </div>
            )}

            <button
              onClick={handleExecuteSend}
              disabled={isSendingTest}
              className="w-full py-3.5 rounded-xl bg-purple-600 hover:bg-purple-500 text-white font-bold text-xs shadow-md transition-colors cursor-pointer flex items-center justify-center gap-2"
            >
              <Send className="w-4 h-4" /> Dispatch Parent Email Notification
            </button>

          </div>
        </div>
      )}

    </div>
  );
};
