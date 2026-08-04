import React, { useState } from "react";
import { 
  Student, 
  ReportCard, 
  NotificationLog, 
  EmailTemplate, 
  SchoolSettings 
} from "./types";
import { 
  initialStudents, 
  initialReportCards, 
  initialNotificationLogs, 
  initialEmailTemplates, 
  initialSchoolSettings 
} from "./data/initialData";
import { Navbar } from "./components/Navbar";
import { LandingPage } from "./components/LandingPage";
import { TeacherDashboard } from "./components/TeacherDashboard";
import { ParentPortal } from "./components/ParentPortal";
import { AutomatedReportsView } from "./components/AutomatedReportsView";
import { NotificationManagerView } from "./components/NotificationManagerView";
import { SchoolSettingsModal } from "./components/SchoolSettingsModal";
import { Upload, X, CheckCircle2 } from "lucide-react";

export default function App() {
  const [currentTab, setCurrentTab] = useState<string>("landing");
  const [userRole, setUserRole] = useState<"Teacher" | "Parent" | "Admin">("Teacher");
  const [searchQuery, setSearchQuery] = useState<string>("");

  const [students, setStudents] = useState<Student[]>(initialStudents);
  const [reports, setReports] = useState<ReportCard[]>(initialReportCards);
  const [notificationLogs, setNotificationLogs] = useState<NotificationLog[]>(initialNotificationLogs);
  const [templates, setTemplates] = useState<EmailTemplate[]>(initialEmailTemplates);
  const [settings, setSettings] = useState<SchoolSettings>(initialSchoolSettings);

  const [showQuickLogoModal, setShowQuickLogoModal] = useState<boolean>(false);
  const [tempLogoUrl, setTempLogoUrl] = useState<string>(settings.primaryLogoUrl);

  // Update existing student
  const handleUpdateStudent = (updatedStudent: Student) => {
    setStudents((prev) =>
      prev.map((s) => (s.id === updatedStudent.id ? updatedStudent : s))
    );
  };

  // Add new student
  const handleAddStudent = (newStudent: Student) => {
    setStudents((prev) => [newStudent, ...prev]);
  };

  // Send single email notification
  const handleSendEmailAlert = (
    student: Student,
    templateType: NotificationLog["triggerType"],
    customSubject?: string,
    customBody?: string
  ) => {
    const newLog: NotificationLog = {
      id: `EML-${Date.now()}-${Math.floor(Math.random() * 1000)}`,
      recipientEmail: student.parentEmail,
      recipientName: student.parentName,
      studentId: student.id,
      studentName: student.name,
      subject: customSubject || `Academic Update: ${student.name}`,
      triggerType: templateType || "General Announcement",
      bodyPreview: (customBody || "").substring(0, 120) + "...",
      fullBody: customBody || `Dear ${student.parentName},\n\nThis is an update regarding ${student.name}.`,
      sentAt: new Date().toLocaleString(),
      status: "Delivered",
      deliveryCode: "250 2.0.0 OK Message Accepted",
    };

    setNotificationLogs((prev) => [newLog, ...prev]);
  };

  // Batch Report Generation Engine
  const handleGenerateBatchReports = (gradeLevel: string, autoSendEmails: boolean) => {
    const targetStudents = students.filter((s) => s.gradeLevel === gradeLevel);
    const newReports: ReportCard[] = [];
    const newLogs: NotificationLog[] = [];

    targetStudents.forEach((st) => {
      const overallStr = st.curriculumSystem === "CBC" ? "EE (Exceeding Expectations)" : "A- (11.0 Points)";
      const reportId = `REP-${settings.currentYear}-T2-${st.id}`;

      const rep: ReportCard = {
        id: reportId,
        studentId: st.id,
        studentName: st.name,
        admissionNo: st.admissionNo,
        gradeLevel: st.gradeLevel,
        term: settings.currentTerm,
        year: settings.currentYear,
        dateGenerated: new Date().toISOString().split("T")[0],
        curriculumSystem: st.curriculumSystem,
        overallGpaOrMean: overallStr,
        cbcStrands: st.cbcStrands,
        highSchoolScores: st.highSchoolScores,
        cbcCompetencies: st.cbcCompetencies,
        attendanceSummary: {
          totalDays: 60,
          daysPresent: Math.round((st.attendanceRate / 100) * 60),
          daysAbsent: 60 - Math.round((st.attendanceRate / 100) * 60),
          percentage: st.attendanceRate,
        },
        teacherRemarks: `${st.name} displays strong academic commitment. Competencies are well developed.`,
        principalRemarks: `Approved by ${settings.principalName}`,
        aiInsights: st.aiProgressReport || "Recommended for academic excellence stream.",
        emailSentStatus: autoSendEmails ? "Sent" : "Pending",
        emailSentAt: autoSendEmails ? new Date().toLocaleString() : undefined,
      };

      newReports.push(rep);

      if (autoSendEmails) {
        newLogs.push({
          id: `EML-${Date.now()}-${st.id}`,
          recipientEmail: st.parentEmail,
          recipientName: st.parentName,
          studentId: st.id,
          studentName: st.name,
          subject: `Official ${settings.currentTerm} Report Card Released: ${st.name}`,
          triggerType: "Report Card Released",
          bodyPreview: `Dear ${st.parentName}, ${st.name}'s official ${settings.currentTerm} report card is ready...`,
          fullBody: `Dear ${st.parentName},\n\nWe are pleased to release ${st.name}'s official ${settings.currentTerm} report card.\n\nOverall Performance: ${overallStr}\nAttendance: ${st.attendanceRate}%\n\nPlease view or download the report card in the Parent Portal.\n\nWarm regards,\n${settings.schoolName}`,
          sentAt: new Date().toLocaleString(),
          status: "Delivered",
          deliveryCode: "250 2.0.0 OK Message Accepted",
        });
      }
    });

    setReports((prev) => {
      const existingIds = new Set(newReports.map((r) => r.id));
      const filtered = prev.filter((r) => !existingIds.has(r.id));
      return [...newReports, ...filtered];
    });

    if (newLogs.length > 0) {
      setNotificationLogs((prev) => [...newLogs, ...prev]);
    }
  };

  // Resend report card email
  const handleSendReportCardEmail = (reportId: string) => {
    const rep = reports.find((r) => r.id === reportId);
    if (!rep) return;

    const st = students.find((s) => s.id === rep.studentId);
    if (!st) return;

    handleSendEmailAlert(
      st,
      "Report Card Released",
      `Official ${rep.term} Report Card Re-sent: ${rep.studentName}`,
      `Dear ${st.parentName},\n\nHere is your requested copy of ${rep.studentName}'s official report card for ${rep.term} ${rep.year}.\n\nOverall Rating: ${rep.overallGpaOrMean}\n\nBest regards,\n${settings.schoolName}`
    );

    // Update report email status
    setReports((prev) =>
      prev.map((r) => (r.id === reportId ? { ...r, emailSentStatus: "Sent", emailSentAt: new Date().toLocaleString() } : r))
    );
  };

  // Quick file upload handler for logo
  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (event) => {
        if (event.target?.result) {
          const newUrl = event.target.result as string;
          setSettings((prev) => ({
            ...prev,
            primaryLogoUrl: newUrl,
            useCustomLogoUrl: true,
          }));
          setShowQuickLogoModal(false);
        }
      };
      reader.readAsDataURL(file);
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col font-sans text-slate-800 antialiased selection:bg-indigo-500 selection:text-white">
      
      {/* Top Header Navigation */}
      <Navbar
        currentTab={currentTab}
        setCurrentTab={setCurrentTab}
        settings={settings}
        onUploadLogoClick={() => setShowQuickLogoModal(true)}
        notificationCount={notificationLogs.length}
        searchQuery={searchQuery}
        setSearchQuery={setSearchQuery}
        userRole={userRole}
        setUserRole={setUserRole}
      />

      {/* Main Content Area */}
      <main className="flex-1">
        {currentTab === "landing" && (
          <LandingPage
            settings={settings}
            onNavigate={setCurrentTab}
            onOpenLogoUpload={() => setShowQuickLogoModal(true)}
          />
        )}

        {currentTab === "teacher" && (
          <TeacherDashboard
            students={students}
            onUpdateStudent={handleUpdateStudent}
            onAddStudent={handleAddStudent}
            onSendEmailAlert={handleSendEmailAlert}
            settings={settings}
            searchQuery={searchQuery}
          />
        )}

        {currentTab === "parent" && (
          <ParentPortal
            students={students}
            reports={reports}
            notificationLogs={notificationLogs}
            settings={settings}
          />
        )}

        {currentTab === "reports" && (
          <AutomatedReportsView
            students={students}
            reports={reports}
            onGenerateBatchReports={handleGenerateBatchReports}
            onSendReportCardEmail={handleSendReportCardEmail}
            settings={settings}
          />
        )}

        {currentTab === "notifications" && (
          <NotificationManagerView
            notificationLogs={notificationLogs}
            templates={templates}
            students={students}
            onSendTestEmail={(recipientEmail, subject, body, triggerType) => {
              const st = students.find((s) => s.parentEmail === recipientEmail) || students[0];
              handleSendEmailAlert(st, triggerType, subject, body);
            }}
            settings={settings}
          />
        )}

        {currentTab === "settings" && (
          <SchoolSettingsModal
            settings={settings}
            onSaveSettings={(newSettings) => setSettings(newSettings)}
          />
        )}
      </main>

      {/* Quick Primary Logo Upload Modal */}
      {showQuickLogoModal && (
        <div className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl max-w-md w-full p-6 space-y-4 shadow-2xl border border-slate-200">
            <div className="flex items-center justify-between border-b border-slate-100 pb-3">
              <h3 className="font-bold text-slate-900 text-base">Set Primary School Logo</h3>
              <button
                onClick={() => setShowQuickLogoModal(false)}
                className="text-slate-400 hover:text-slate-600 text-xs font-bold"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="space-y-3 text-xs">
              <p className="text-slate-600">
                The prompt specified local path: <code className="bg-slate-100 text-indigo-700 font-mono px-1.5 py-0.5 rounded">C:\Users\Eddyson\Downloads\pexels-joaquinrr-37476309.jpg</code>.
              </p>
              
              <div>
                <label className="block text-slate-700 font-semibold mb-1">Enter Web Image URL or Path:</label>
                <input
                  type="text"
                  value={tempLogoUrl}
                  onChange={(e) => setTempLogoUrl(e.target.value)}
                  className="w-full p-2.5 rounded-lg border border-slate-200 font-mono text-xs"
                />
              </div>

              <div className="pt-2 border-t border-slate-100 flex flex-col gap-2">
                <label className="w-full py-3 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white font-bold text-xs flex items-center justify-center gap-2 cursor-pointer shadow-xs transition-colors">
                  <Upload className="w-4 h-4" /> Pick Image File from Desktop
                  <input
                    type="file"
                    accept="image/*"
                    onChange={handleFileUpload}
                    className="hidden"
                  />
                </label>

                <button
                  onClick={() => {
                    setSettings((prev) => ({ ...prev, primaryLogoUrl: tempLogoUrl }));
                    setShowQuickLogoModal(false);
                  }}
                  className="w-full py-2.5 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-800 font-bold text-xs transition-colors"
                >
                  Apply Specified URL
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Footer */}
      <footer className="bg-slate-900 text-slate-400 py-8 px-4 border-t border-slate-800 text-xs text-center space-y-2">
        <p className="font-bold text-slate-200">{settings.schoolName} • Grading & Progress Tracking System</p>
        <p>Competency-Based Curriculum (CBC) & High School 12-Point Academic Engine • Automated Parent Reports & Email Alerts</p>
        <p className="text-slate-500">Current Term: {settings.currentTerm} {settings.currentYear} • Principal: {settings.principalName}</p>
      </footer>

    </div>
  );
}
