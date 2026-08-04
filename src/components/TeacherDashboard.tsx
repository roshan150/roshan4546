import React, { useState } from "react";
import { 
  Student, 
  CBCRating, 
  HighSchoolGrade, 
  CBCStrandScore, 
  HighSchoolSubjectScore,
  SchoolSettings
} from "../types";
import { 
  Plus, 
  Search, 
  Filter, 
  Award, 
  BookOpen, 
  Sparkles, 
  Mail, 
  UserCheck, 
  AlertTriangle, 
  Edit3, 
  CheckCircle2, 
  FileText,
  TrendingUp,
  ChevronRight,
  Send,
  Loader2,
  GraduationCap,
  PieChart as PieChartIcon
} from "lucide-react";
import { 
  ResponsiveContainer, 
  RadarChart, 
  PolarGrid, 
  PolarAngleAxis, 
  PolarRadiusAxis, 
  Radar,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  Legend
} from "recharts";

interface TeacherDashboardProps {
  students: Student[];
  onUpdateStudent: (updatedStudent: Student) => void;
  onAddStudent: (newStudent: Student) => void;
  onSendEmailAlert: (student: Student, templateType: string, customSubject?: string, customBody?: string) => void;
  settings: SchoolSettings;
  searchQuery: string;
}

export const TeacherDashboard: React.FC<TeacherDashboardProps> = ({
  students,
  onUpdateStudent,
  onAddStudent,
  onSendEmailAlert,
  settings,
  searchQuery,
}) => {
  const [selectedStudent, setSelectedStudent] = useState<Student | null>(students[0] || null);
  const [curriculumFilter, setCurriculumFilter] = useState<"ALL" | "CBC" | "High School">("ALL");
  const [activeTab, setActiveTab] = useState<"roster" | "cbc_entry" | "hs_entry" | "competencies" | "ai_insights" | "analytics">("roster");
  
  // AI Generator state
  const [isGeneratingAI, setIsGeneratingAI] = useState(false);
  const [aiGeneratedResult, setAiGeneratedResult] = useState<string>("");
  const [aiError, setAiError] = useState<string>("");

  // Email Modal State
  const [showEmailModal, setShowEmailModal] = useState(false);
  const [emailTemplateType, setEmailTemplateType] = useState<any>("Report Card Released");
  const [emailSubject, setEmailSubject] = useState("");
  const [emailBody, setEmailBody] = useState("");
  const [emailSuccessMsg, setEmailSuccessMsg] = useState("");

  // New Student Form State
  const [showAddStudentModal, setShowAddStudentModal] = useState(false);
  const [newStudentData, setNewStudentData] = useState<Partial<Student>>({
    name: "",
    admissionNo: "",
    gradeLevel: "Grade 8 Junior Sec (CBC)",
    curriculumSystem: "CBC",
    stream: "East Stream",
    parentName: "",
    parentEmail: "",
    parentPhone: "",
    attendanceRate: 95,
    status: "On Track",
  });

  // Grade Entry State
  const [newStrand, setNewStrand] = useState<{
    subject: string;
    strand: string;
    subStrand: string;
    rating: CBCRating;
    evidence: string;
    teacherRemarks: string;
  }>({
    subject: "Integrated Science",
    strand: "Living Things & Environment",
    subStrand: "Ecosystem Relationships",
    rating: "ME",
    evidence: "Completed lab assignment accurately.",
    teacherRemarks: "Good understanding of environmental food webs.",
  });

  const [newHsScore, setNewHsScore] = useState<{
    subject: string;
    score: number;
    examSeries: "Opener" | "Mid-Term" | "End-Term" | "Continuous Assessment";
    teacherRemarks: string;
  }>({
    subject: "Mathematics",
    score: 82,
    examSeries: "End-Term",
    teacherRemarks: "Strong performance in algebra.",
  });

  // Filter students
  const filteredStudents = students.filter((st) => {
    const matchesCurriculum = curriculumFilter === "ALL" || st.curriculumSystem === curriculumFilter;
    const matchesSearch = 
      !searchQuery ||
      st.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      st.admissionNo.toLowerCase().includes(searchQuery.toLowerCase()) ||
      st.gradeLevel.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCurriculum && matchesSearch;
  });

  // Helper for High School letter grade & points
  const calculateHsGrade = (score: number): { grade: HighSchoolGrade; points: number } => {
    if (score >= 85) return { grade: "A", points: 12 };
    if (score >= 80) return { grade: "A-", points: 11 };
    if (score >= 75) return { grade: "B+", points: 10 };
    if (score >= 70) return { grade: "B", points: 9 };
    if (score >= 65) return { grade: "B-", points: 8 };
    if (score >= 60) return { grade: "C+", points: 7 };
    if (score >= 55) return { grade: "C", points: 6 };
    if (score >= 50) return { grade: "C-", points: 5 };
    if (score >= 45) return { grade: "D+", points: 4 };
    if (score >= 40) return { grade: "D", points: 3 };
    if (score >= 35) return { grade: "D-", points: 2 };
    return { grade: "E", points: 1 };
  };

  // Add CBC Strand
  const handleAddStrand = () => {
    if (!selectedStudent) return;
    const newEntry: CBCStrandScore = {
      id: `STR-${Date.now()}`,
      ...newStrand,
      date: new Date().toISOString().split("T")[0],
    };
    const updated: Student = {
      ...selectedStudent,
      cbcStrands: [newEntry, ...selectedStudent.cbcStrands],
      lastUpdated: new Date().toISOString().split("T")[0],
    };
    onUpdateStudent(updated);
    setSelectedStudent(updated);
  };

  // Add HS Score
  const handleAddHsScore = () => {
    if (!selectedStudent) return;
    const { grade, points } = calculateHsGrade(newHsScore.score);
    const newEntry: HighSchoolSubjectScore = {
      id: `HS-${Date.now()}`,
      subject: newHsScore.subject,
      score: newHsScore.score,
      grade,
      points,
      examSeries: newHsScore.examSeries,
      teacherRemarks: newHsScore.teacherRemarks,
      date: new Date().toISOString().split("T")[0],
    };
    const updated: Student = {
      ...selectedStudent,
      highSchoolScores: [newEntry, ...selectedStudent.highSchoolScores],
      lastUpdated: new Date().toISOString().split("T")[0],
    };
    onUpdateStudent(updated);
    setSelectedStudent(updated);
  };

  // Trigger AI Report Generator with gemini-3.1-pro-preview & ThinkingLevel.HIGH
  const handleGenerateAIReport = async () => {
    if (!selectedStudent) return;
    setIsGeneratingAI(true);
    setAiError("");
    setAiGeneratedResult("");

    try {
      const res = await fetch("/api/gemini/generate-comment", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          studentName: selectedStudent.name,
          curriculumSystem: selectedStudent.curriculumSystem,
          gradeLevel: selectedStudent.gradeLevel,
          subjectScores: selectedStudent.curriculumSystem === "CBC" ? selectedStudent.cbcStrands : selectedStudent.highSchoolScores,
          cbcCompetencies: selectedStudent.cbcCompetencies,
          attendance: selectedStudent.attendanceRate,
          targetAreas: "Competency growth and termly improvement",
        }),
      });

      const data = await res.json();

      if (!res.ok) {
        throw new Error(data.error || "Failed to generate report comment");
      }

      setAiGeneratedResult(data.comment);

      // Save to student record
      const updated: Student = {
        ...selectedStudent,
        aiProgressReport: data.comment,
        lastUpdated: new Date().toISOString().split("T")[0],
      };
      onUpdateStudent(updated);
      setSelectedStudent(updated);
    } catch (err: any) {
      setAiError(err.message || "An unexpected error occurred during AI generation.");
    } finally {
      setIsGeneratingAI(false);
    }
  };

  // Trigger Email Dispatch
  const handleDispatchEmail = () => {
    if (!selectedStudent) return;
    const subject = emailSubject || `Academic Update: ${selectedStudent.name}`;
    const body = emailBody || `Dear ${selectedStudent.parentName},\n\nHere is the latest progress update for ${selectedStudent.name}.\n\nBest regards,\n${settings.schoolName}`;

    onSendEmailAlert(selectedStudent, emailTemplateType, subject, body);
    setEmailSuccessMsg(`Email notification dispatched to ${selectedStudent.parentEmail}!`);
    setTimeout(() => {
      setEmailSuccessMsg("");
      setShowEmailModal(false);
    }, 1800);
  };

  // Prepare Radar Data for CBC
  const radarData = selectedStudent?.cbcCompetencies.map((comp) => ({
    competency: comp.name.replace(" & ", "\n& "),
    rating: comp.score, // 1-4 scale
    fullMark: 4,
  })) || [];

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-6">
      
      {/* Top Header & Quick Stats */}
      <div className="bg-white rounded-2xl p-6 border border-slate-200 shadow-xs flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-slate-900 flex items-center gap-2">
            <GraduationCap className="w-7 h-7 text-indigo-600" />
            Teacher Gradebook & Student Progress Tracker
          </h1>
          <p className="text-slate-500 text-xs sm:text-sm mt-1">
            Manage CBC strand rubrics, High School exam marks, AI report insights, and parent notifications.
          </p>
        </div>

        <div className="flex items-center gap-3">
          <button
            onClick={() => setShowAddStudentModal(true)}
            className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white font-bold text-xs shadow-sm transition-colors cursor-pointer"
          >
            <Plus className="w-4 h-4" /> Add Student Record
          </button>
        </div>
      </div>

      {/* Roster & Detail split layout */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        
        {/* Left Side: Student Roster List (4 cols) */}
        <div className="lg:col-span-4 bg-white rounded-2xl border border-slate-200 shadow-xs p-4 space-y-4">
          
          <div className="flex items-center justify-between pb-2 border-b border-slate-100">
            <span className="font-bold text-slate-900 text-sm flex items-center gap-1.5">
              <UserCheck className="w-4 h-4 text-indigo-600" /> Class Roster ({filteredStudents.length})
            </span>
            {/* Filter pills */}
            <div className="flex bg-slate-100 p-0.5 rounded-lg text-xs font-medium">
              <button
                onClick={() => setCurriculumFilter("ALL")}
                className={`px-2 py-1 rounded-md transition-colors ${curriculumFilter === "ALL" ? "bg-white text-indigo-700 shadow-2xs font-bold" : "text-slate-600"}`}
              >
                All
              </button>
              <button
                onClick={() => setCurriculumFilter("CBC")}
                className={`px-2 py-1 rounded-md transition-colors ${curriculumFilter === "CBC" ? "bg-white text-indigo-700 shadow-2xs font-bold" : "text-slate-600"}`}
              >
                CBC
              </button>
              <button
                onClick={() => setCurriculumFilter("High School")}
                className={`px-2 py-1 rounded-md transition-colors ${curriculumFilter === "High School" ? "bg-white text-indigo-700 shadow-2xs font-bold" : "text-slate-600"}`}
              >
                HS
              </button>
            </div>
          </div>

          {/* Student Cards List */}
          <div className="space-y-2 max-h-[600px] overflow-y-auto pr-1">
            {filteredStudents.map((st) => {
              const isSelected = selectedStudent?.id === st.id;
              return (
                <div
                  key={st.id}
                  onClick={() => setSelectedStudent(st)}
                  className={`p-3.5 rounded-xl border transition-all cursor-pointer ${
                    isSelected
                      ? "bg-indigo-50/80 border-indigo-400 shadow-2xs ring-1 ring-indigo-400"
                      : "bg-white border-slate-200 hover:border-slate-300 hover:bg-slate-50"
                  }`}
                >
                  <div className="flex items-center gap-3">
                    <img
                      src={st.avatar}
                      alt={st.name}
                      className="w-10 h-10 rounded-full object-cover border border-slate-200 shrink-0"
                    />
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center justify-between">
                        <h4 className="font-bold text-slate-900 text-xs sm:text-sm truncate">
                          {st.name}
                        </h4>
                        <span className={`text-[10px] font-semibold px-2 py-0.5 rounded-full ${
                          st.curriculumSystem === "CBC"
                            ? "bg-indigo-100 text-indigo-700"
                            : "bg-sky-100 text-sky-700"
                        }`}>
                          {st.curriculumSystem}
                        </span>
                      </div>
                      <p className="text-xs text-slate-500 truncate mt-0.5">
                        {st.gradeLevel} • {st.stream}
                      </p>
                      <div className="flex items-center justify-between mt-2 pt-2 border-t border-slate-100/80 text-[11px] text-slate-500">
                        <span>Adm: <strong className="text-slate-700 font-mono">{st.admissionNo}</strong></span>
                        <span className={`font-semibold ${
                          st.status === "On Track" ? "text-emerald-600" : "text-amber-600"
                        }`}>
                          ● {st.status}
                        </span>
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}

            {filteredStudents.length === 0 && (
              <div className="text-center py-8 text-slate-400 text-xs">
                No students match the current filters.
              </div>
            )}
          </div>

        </div>

        {/* Right Side: Selected Student Workspace (8 cols) */}
        <div className="lg:col-span-8 space-y-6">
          
          {selectedStudent ? (
            <>
              {/* Selected Student Profile Banner */}
              <div className="bg-gradient-to-r from-slate-900 via-indigo-950 to-slate-900 text-white rounded-2xl p-6 shadow-md border border-slate-800 space-y-4">
                <div className="flex flex-wrap items-center justify-between gap-4">
                  <div className="flex items-center gap-4">
                    <img
                      src={selectedStudent.avatar}
                      alt={selectedStudent.name}
                      className="w-16 h-16 rounded-full object-cover border-2 border-indigo-400 shadow-md"
                    />
                    <div>
                      <div className="flex items-center gap-2">
                        <h2 className="text-xl font-extrabold text-white">{selectedStudent.name}</h2>
                        <span className="px-2.5 py-0.5 rounded-full bg-indigo-500/30 text-indigo-300 border border-indigo-400/30 text-xs font-bold">
                          {selectedStudent.curriculumSystem}
                        </span>
                      </div>
                      <p className="text-xs text-slate-300 mt-1">
                        {selectedStudent.gradeLevel} • {selectedStudent.stream} • Adm: <span className="font-mono text-indigo-200">{selectedStudent.admissionNo}</span>
                      </p>
                      <p className="text-xs text-slate-400 mt-0.5">
                        Parent: {selectedStudent.parentName} ({selectedStudent.parentEmail})
                      </p>
                    </div>
                  </div>

                  {/* Action buttons for student */}
                  <div className="flex items-center gap-2">
                    <button
                      onClick={() => {
                        setEmailSubject(`Academic Update for ${selectedStudent.name}`);
                        setEmailBody(`Dear ${selectedStudent.parentName},\n\nThis is a progress update regarding ${selectedStudent.name} (${selectedStudent.gradeLevel}).\n\nAttendance: ${selectedStudent.attendanceRate}%\nStatus: ${selectedStudent.status}\n\nPlease view full details in the Parent Portal.\n\nWarm regards,\nAcademic Office`);
                        setShowEmailModal(true);
                      }}
                      className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-purple-600 hover:bg-purple-500 text-white font-bold text-xs shadow-xs transition-colors cursor-pointer"
                    >
                      <Mail className="w-4 h-4" /> Notify Parent
                    </button>
                  </div>
                </div>

                {/* Sub Navigation Tabs for Student Details */}
                <div className="flex flex-wrap border-t border-slate-800 pt-3 gap-2 text-xs font-semibold">
                  <button
                    onClick={() => setActiveTab("roster")}
                    className={`px-3 py-1.5 rounded-lg transition-colors ${activeTab === "roster" ? "bg-indigo-600 text-white" : "text-slate-300 hover:bg-slate-800"}`}
                  >
                    Assessments & Strands
                  </button>
                  {selectedStudent.curriculumSystem === "CBC" ? (
                    <button
                      onClick={() => setActiveTab("cbc_entry")}
                      className={`px-3 py-1.5 rounded-lg transition-colors ${activeTab === "cbc_entry" ? "bg-indigo-600 text-white" : "text-slate-300 hover:bg-slate-800"}`}
                    >
                      + Record CBC Strand
                    </button>
                  ) : (
                    <button
                      onClick={() => setActiveTab("hs_entry")}
                      className={`px-3 py-1.5 rounded-lg transition-colors ${activeTab === "hs_entry" ? "bg-indigo-600 text-white" : "text-slate-300 hover:bg-slate-800"}`}
                    >
                      + Record High School Marks
                    </button>
                  )}
                  <button
                    onClick={() => setActiveTab("competencies")}
                    className={`px-3 py-1.5 rounded-lg transition-colors ${activeTab === "competencies" ? "bg-indigo-600 text-white" : "text-slate-300 hover:bg-slate-800"}`}
                  >
                    Core Competencies
                  </button>
                  <button
                    onClick={() => setActiveTab("ai_insights")}
                    className={`px-3 py-1.5 rounded-lg transition-colors flex items-center gap-1 ${activeTab === "ai_insights" ? "bg-amber-500 text-slate-950 font-bold" : "text-amber-300 hover:bg-slate-800"}`}
                  >
                    <Sparkles className="w-3.5 h-3.5" /> AI Report Generator
                  </button>
                </div>

              </div>

              {/* TAB 1: Assessment List & Grades */}
              {activeTab === "roster" && (
                <div className="bg-white rounded-2xl border border-slate-200 shadow-xs p-6 space-y-4">
                  <div className="flex items-center justify-between">
                    <h3 className="text-base font-bold text-slate-900 flex items-center gap-2">
                      <BookOpen className="w-5 h-5 text-indigo-600" />
                      {selectedStudent.curriculumSystem === "CBC" ? "CBC Formative & Summative Strands" : "High School Subject Exam Records"}
                    </h3>
                  </div>

                  {/* CBC Strands Table */}
                  {selectedStudent.curriculumSystem === "CBC" && (
                    <div className="overflow-x-auto">
                      <table className="w-full text-xs text-left">
                        <thead className="bg-slate-50 text-slate-600 uppercase font-semibold text-[11px] border-b border-slate-200">
                          <tr>
                            <th className="py-3 px-3">Subject</th>
                            <th className="py-3 px-3">Strand / Sub-Strand</th>
                            <th className="py-3 px-3">Rating</th>
                            <th className="py-3 px-3">Evidence / Remarks</th>
                            <th className="py-3 px-3">Date</th>
                          </tr>
                        </thead>
                        <tbody className="divide-y divide-slate-100">
                          {selectedStudent.cbcStrands.map((s) => (
                            <tr key={s.id} className="hover:bg-slate-50/80">
                              <td className="py-3 px-3 font-bold text-slate-900">{s.subject}</td>
                              <td className="py-3 px-3">
                                <div className="font-semibold text-slate-800">{s.strand}</div>
                                <div className="text-[11px] text-slate-500">{s.subStrand}</div>
                              </td>
                              <td className="py-3 px-3">
                                <span className={`px-2.5 py-1 rounded-md font-bold text-xs ${
                                  s.rating === "EE" ? "bg-emerald-100 text-emerald-800" :
                                  s.rating === "ME" ? "bg-indigo-100 text-indigo-800" :
                                  s.rating === "AE" ? "bg-amber-100 text-amber-800" :
                                  "bg-rose-100 text-rose-800"
                                }`}>
                                  {s.rating} - {
                                    s.rating === "EE" ? "Exceeding" :
                                    s.rating === "ME" ? "Meeting" :
                                    s.rating === "AE" ? "Approaching" : "Below"
                                  }
                                </span>
                              </td>
                              <td className="py-3 px-3 text-slate-600 max-w-xs">{s.evidence || s.teacherRemarks}</td>
                              <td className="py-3 px-3 text-slate-400 font-mono text-[11px]">{s.date}</td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  )}

                  {/* High School Marks Table */}
                  {selectedStudent.curriculumSystem !== "CBC" && (
                    <div className="overflow-x-auto">
                      <table className="w-full text-xs text-left">
                        <thead className="bg-slate-50 text-slate-600 uppercase font-semibold text-[11px] border-b border-slate-200">
                          <tr>
                            <th className="py-3 px-3">Subject</th>
                            <th className="py-3 px-3">Exam Series</th>
                            <th className="py-3 px-3">Score %</th>
                            <th className="py-3 px-3">Grade (Points)</th>
                            <th className="py-3 px-3">Teacher Remarks</th>
                          </tr>
                        </thead>
                        <tbody className="divide-y divide-slate-100">
                          {selectedStudent.highSchoolScores.map((h) => (
                            <tr key={h.id} className="hover:bg-slate-50/80">
                              <td className="py-3 px-3 font-bold text-slate-900">{h.subject}</td>
                              <td className="py-3 px-3 font-medium text-slate-600">{h.examSeries}</td>
                              <td className="py-3 px-3 font-mono font-bold text-slate-900">{h.score}%</td>
                              <td className="py-3 px-3">
                                <span className="px-2.5 py-1 rounded-md bg-slate-900 text-white font-bold text-xs font-mono">
                                  {h.grade} ({h.points} pts)
                                </span>
                              </td>
                              <td className="py-3 px-3 text-slate-600">{h.teacherRemarks}</td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  )}

                </div>
              )}

              {/* TAB 2: Record CBC Strand */}
              {activeTab === "cbc_entry" && (
                <div className="bg-white rounded-2xl border border-slate-200 shadow-xs p-6 space-y-4">
                  <h3 className="text-base font-bold text-slate-900 flex items-center gap-2">
                    <Award className="w-5 h-5 text-indigo-600" />
                    Record CBC Competency & Strand Assessment
                  </h3>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs">
                    <div>
                      <label className="block text-slate-700 font-semibold mb-1">Subject / Learning Area</label>
                      <input
                        type="text"
                        value={newStrand.subject}
                        onChange={(e) => setNewStrand({ ...newStrand, subject: e.target.value })}
                        className="w-full p-2.5 rounded-lg border border-slate-200 bg-slate-50 focus:bg-white"
                        placeholder="e.g., Integrated Science"
                      />
                    </div>

                    <div>
                      <label className="block text-slate-700 font-semibold mb-1">Strand Name</label>
                      <input
                        type="text"
                        value={newStrand.strand}
                        onChange={(e) => setNewStrand({ ...newStrand, strand: e.target.value })}
                        className="w-full p-2.5 rounded-lg border border-slate-200 bg-slate-50 focus:bg-white"
                        placeholder="e.g., Living Things & Environment"
                      />
                    </div>

                    <div>
                      <label className="block text-slate-700 font-semibold mb-1">Sub-Strand</label>
                      <input
                        type="text"
                        value={newStrand.subStrand}
                        onChange={(e) => setNewStrand({ ...newStrand, subStrand: e.target.value })}
                        className="w-full p-2.5 rounded-lg border border-slate-200 bg-slate-50 focus:bg-white"
                        placeholder="e.g., Cell Structure"
                      />
                    </div>

                    <div>
                      <label className="block text-slate-700 font-semibold mb-1">Performance Rating</label>
                      <select
                        value={newStrand.rating}
                        onChange={(e) => setNewStrand({ ...newStrand, rating: e.target.value as any })}
                        className="w-full p-2.5 rounded-lg border border-slate-200 bg-white font-bold text-slate-900"
                      >
                        <option value="EE">EE - Exceeding Expectations</option>
                        <option value="ME">ME - Meeting Expectations</option>
                        <option value="AE">AE - Approaching Expectations</option>
                        <option value="BE">BE - Below Expectations</option>
                      </select>
                    </div>

                    <div className="md:col-span-2">
                      <label className="block text-slate-700 font-semibold mb-1">Assessment Evidence / Task Observation</label>
                      <textarea
                        rows={2}
                        value={newStrand.evidence}
                        onChange={(e) => setNewStrand({ ...newStrand, evidence: e.target.value })}
                        className="w-full p-2.5 rounded-lg border border-slate-200 bg-slate-50 focus:bg-white"
                        placeholder="Detail student task output or project observation..."
                      />
                    </div>
                  </div>

                  <button
                    onClick={handleAddStrand}
                    className="w-full py-3 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white font-bold text-xs transition-colors cursor-pointer"
                  >
                    Save CBC Assessment Record
                  </button>
                </div>
              )}

              {/* TAB 3: Record High School Marks */}
              {activeTab === "hs_entry" && (
                <div className="bg-white rounded-2xl border border-slate-200 shadow-xs p-6 space-y-4">
                  <h3 className="text-base font-bold text-slate-900 flex items-center gap-2">
                    <BookOpen className="w-5 h-5 text-indigo-600" />
                    Record High School Subject Exam Score
                  </h3>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs">
                    <div>
                      <label className="block text-slate-700 font-semibold mb-1">Subject</label>
                      <input
                        type="text"
                        value={newHsScore.subject}
                        onChange={(e) => setNewHsScore({ ...newHsScore, subject: e.target.value })}
                        className="w-full p-2.5 rounded-lg border border-slate-200 bg-slate-50 focus:bg-white"
                        placeholder="e.g., Mathematics, Physics, Chemistry"
                      />
                    </div>

                    <div>
                      <label className="block text-slate-700 font-semibold mb-1">Exam Series</label>
                      <select
                        value={newHsScore.examSeries}
                        onChange={(e) => setNewHsScore({ ...newHsScore, examSeries: e.target.value as any })}
                        className="w-full p-2.5 rounded-lg border border-slate-200 bg-white font-bold"
                      >
                        <option value="Opener">Opener Exam</option>
                        <option value="Mid-Term">Mid-Term Exam</option>
                        <option value="End-Term">End-Term Exam</option>
                        <option value="Continuous Assessment">CAT / Assignment</option>
                      </select>
                    </div>

                    <div>
                      <label className="block text-slate-700 font-semibold mb-1">Raw Marks Score (0-100)</label>
                      <input
                        type="number"
                        min={0}
                        max={100}
                        value={newHsScore.score}
                        onChange={(e) => setNewHsScore({ ...newHsScore, score: parseInt(e.target.value) || 0 })}
                        className="w-full p-2.5 rounded-lg border border-slate-200 bg-white font-bold text-indigo-600 text-sm"
                      />
                    </div>

                    <div>
                      <label className="block text-slate-700 font-semibold mb-1">Calculated KCSE Grade</label>
                      <div className="p-2.5 rounded-lg bg-slate-900 text-white font-bold font-mono text-sm flex items-center justify-between">
                        <span>Grade: {calculateHsGrade(newHsScore.score).grade}</span>
                        <span>{calculateHsGrade(newHsScore.score).points} Points</span>
                      </div>
                    </div>

                    <div className="md:col-span-2">
                      <label className="block text-slate-700 font-semibold mb-1">Teacher Subject Remarks</label>
                      <input
                        type="text"
                        value={newHsScore.teacherRemarks}
                        onChange={(e) => setNewHsScore({ ...newHsScore, teacherRemarks: e.target.value })}
                        className="w-full p-2.5 rounded-lg border border-slate-200 bg-slate-50 focus:bg-white"
                        placeholder="Specific teacher feedback..."
                      />
                    </div>
                  </div>

                  <button
                    onClick={handleAddHsScore}
                    className="w-full py-3 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white font-bold text-xs transition-colors cursor-pointer"
                  >
                    Save Exam Mark Record
                  </button>
                </div>
              )}

              {/* TAB 4: Core Competencies Radar */}
              {activeTab === "competencies" && (
                <div className="bg-white rounded-2xl border border-slate-200 shadow-xs p-6 space-y-6">
                  <div className="flex items-center justify-between">
                    <div>
                      <h3 className="text-base font-bold text-slate-900">7 CBC Core Competencies Radar</h3>
                      <p className="text-xs text-slate-500">Holistic skill and values progression analysis</p>
                    </div>
                  </div>

                  {radarData.length > 0 ? (
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6 items-center">
                      <div className="h-64 w-full">
                        <ResponsiveContainer width="100%" height="100%">
                          <RadarChart data={radarData}>
                            <PolarGrid stroke="#e2e8f0" />
                            <PolarAngleAxis dataKey="competency" stroke="#475569" tick={{ fontSize: 10 }} />
                            <PolarRadiusAxis angle={30} domain={[0, 4]} stroke="#94a3b8" />
                            <Radar name={selectedStudent.name} dataKey="rating" stroke="#4f46e5" fill="#6366f1" fillOpacity={0.4} />
                          </RadarChart>
                        </ResponsiveContainer>
                      </div>

                      <div className="space-y-2 text-xs">
                        {selectedStudent.cbcCompetencies.map((c, i) => (
                          <div key={i} className="p-2.5 rounded-lg bg-slate-50 border border-slate-200/80 flex items-center justify-between">
                            <span className="font-semibold text-slate-800">{c.name}</span>
                            <span className={`px-2 py-0.5 rounded text-[11px] font-bold ${
                              c.rating === "EE" ? "bg-emerald-100 text-emerald-800" :
                              c.rating === "ME" ? "bg-indigo-100 text-indigo-800" :
                              "bg-amber-100 text-amber-800"
                            }`}>
                              {c.rating} ({c.score}/4)
                            </span>
                          </div>
                        ))}
                      </div>
                    </div>
                  ) : (
                    <p className="text-xs text-slate-500 italic">No CBC competency radar data available for this student.</p>
                  )}
                </div>
              )}

              {/* TAB 5: AI Report Generator (Gemini 3.1 Pro High Thinking) */}
              {activeTab === "ai_insights" && (
                <div className="bg-white rounded-2xl border border-slate-200 shadow-xs p-6 space-y-6">
                  <div className="flex items-center justify-between border-b border-slate-100 pb-4">
                    <div>
                      <h3 className="text-base font-bold text-slate-900 flex items-center gap-2">
                        <Sparkles className="w-5 h-5 text-amber-500" />
                        Automated AI Progress Comment Generator
                      </h3>
                      <p className="text-xs text-slate-500">
                        Powered by <strong className="text-slate-700">Gemini 3.1 Pro (ThinkingLevel.HIGH)</strong>
                      </p>
                    </div>

                    <button
                      onClick={handleGenerateAIReport}
                      disabled={isGeneratingAI}
                      className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-amber-500 hover:bg-amber-400 text-slate-950 font-bold text-xs shadow-sm transition-colors cursor-pointer disabled:opacity-50"
                    >
                      {isGeneratingAI ? (
                        <>
                          <Loader2 className="w-4 h-4 animate-spin" /> Thinking & Analyzing...
                        </>
                      ) : (
                        <>
                          <Sparkles className="w-4 h-4" /> Generate Report Comment
                        </>
                      )}
                    </button>
                  </div>

                  {aiError && (
                    <div className="p-4 rounded-xl bg-rose-50 border border-rose-200 text-rose-700 text-xs flex items-center gap-2">
                      <AlertTriangle className="w-4 h-4 text-rose-600 shrink-0" />
                      <span>{aiError}</span>
                    </div>
                  )}

                  {aiGeneratedResult || selectedStudent.aiProgressReport ? (
                    <div className="bg-slate-900 text-slate-200 p-5 rounded-xl border border-slate-800 text-xs leading-relaxed font-sans space-y-3">
                      <div className="flex items-center justify-between text-[11px] text-amber-400 font-semibold pb-2 border-b border-slate-800">
                        <span>Official AI Generated Progress Diagnostic</span>
                        <span>Gemini 3.1 Pro (High Reasoning)</span>
                      </div>
                      <div className="whitespace-pre-wrap font-sans text-slate-200">
                        {aiGeneratedResult || selectedStudent.aiProgressReport}
                      </div>
                    </div>
                  ) : (
                    <div className="p-8 text-center text-slate-500 text-xs bg-slate-50 rounded-xl border border-dashed border-slate-200 space-y-2">
                      <Sparkles className="w-8 h-8 text-amber-400 mx-auto" />
                      <p className="font-semibold text-slate-700">No AI Comment Generated Yet</p>
                      <p className="max-w-md mx-auto">
                        Click "Generate Report Comment" above to run Gemini's high thinking model over this student's strands, competencies, and attendance metrics.
                      </p>
                    </div>
                  )}

                </div>
              )}

            </>
          ) : (
            <div className="bg-white rounded-2xl border border-slate-200 p-12 text-center text-slate-400 space-y-2">
              <UserCheck className="w-10 h-10 mx-auto text-slate-300" />
              <p className="font-semibold text-slate-600">No Student Selected</p>
              <p className="text-xs">Select a student from the left roster to record grades or generate AI reports.</p>
            </div>
          )}

        </div>

      </div>

      {/* Email Modal */}
      {showEmailModal && selectedStudent && (
        <div className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl max-w-md w-full p-6 space-y-4 shadow-2xl border border-slate-200">
            <div className="flex items-center justify-between border-b border-slate-100 pb-3">
              <h3 className="font-bold text-slate-900 text-base flex items-center gap-2">
                <Mail className="w-5 h-5 text-indigo-600" />
                Dispatch Parent Email Alert
              </h3>
              <button
                onClick={() => setShowEmailModal(false)}
                className="text-slate-400 hover:text-slate-600 text-xs font-bold"
              >
                ✕
              </button>
            </div>

            {emailSuccessMsg ? (
              <div className="p-4 bg-emerald-50 border border-emerald-200 text-emerald-800 text-xs rounded-xl font-bold flex items-center gap-2">
                <CheckCircle2 className="w-5 h-5 text-emerald-600" />
                {emailSuccessMsg}
              </div>
            ) : (
              <div className="space-y-3 text-xs">
                <div>
                  <label className="block text-slate-700 font-semibold mb-1">Parent Recipient</label>
                  <input
                    type="text"
                    disabled
                    value={`${selectedStudent.parentName} (${selectedStudent.parentEmail})`}
                    className="w-full p-2.5 rounded-lg border border-slate-200 bg-slate-100 text-slate-700 font-semibold"
                  />
                </div>

                <div>
                  <label className="block text-slate-700 font-semibold mb-1">Email Subject</label>
                  <input
                    type="text"
                    value={emailSubject}
                    onChange={(e) => setEmailSubject(e.target.value)}
                    className="w-full p-2.5 rounded-lg border border-slate-200 bg-slate-50 focus:bg-white"
                  />
                </div>

                <div>
                  <label className="block text-slate-700 font-semibold mb-1">Email Content Body</label>
                  <textarea
                    rows={5}
                    value={emailBody}
                    onChange={(e) => setEmailBody(e.target.value)}
                    className="w-full p-2.5 rounded-lg border border-slate-200 bg-slate-50 focus:bg-white"
                  />
                </div>

                <div className="pt-2 flex justify-end gap-2">
                  <button
                    onClick={() => setShowEmailModal(false)}
                    className="px-4 py-2 rounded-xl bg-slate-100 text-slate-700 font-bold text-xs"
                  >
                    Cancel
                  </button>
                  <button
                    onClick={handleDispatchEmail}
                    className="px-4 py-2 rounded-xl bg-purple-600 hover:bg-purple-500 text-white font-bold text-xs flex items-center gap-1.5 cursor-pointer"
                  >
                    <Send className="w-3.5 h-3.5" /> Dispatch Email
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      )}

      {/* Add Student Modal */}
      {showAddStudentModal && (
        <div className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl max-w-lg w-full p-6 space-y-4 shadow-2xl border border-slate-200">
            <div className="flex items-center justify-between border-b border-slate-100 pb-3">
              <h3 className="font-bold text-slate-900 text-base flex items-center gap-2">
                <Plus className="w-5 h-5 text-indigo-600" />
                Add New Student Record
              </h3>
              <button
                onClick={() => setShowAddStudentModal(false)}
                className="text-slate-400 hover:text-slate-600 text-xs font-bold"
              >
                ✕
              </button>
            </div>

            <div className="grid grid-cols-2 gap-3 text-xs">
              <div>
                <label className="block text-slate-700 font-semibold mb-1">Student Full Name</label>
                <input
                  type="text"
                  value={newStudentData.name}
                  onChange={(e) => setNewStudentData({ ...newStudentData, name: e.target.value })}
                  placeholder="e.g., Kelvin Maina"
                  className="w-full p-2.5 rounded-lg border border-slate-200 bg-slate-50"
                />
              </div>

              <div>
                <label className="block text-slate-700 font-semibold mb-1">Admission Number</label>
                <input
                  type="text"
                  value={newStudentData.admissionNo}
                  onChange={(e) => setNewStudentData({ ...newStudentData, admissionNo: e.target.value })}
                  placeholder="e.g., CBC-2026-99"
                  className="w-full p-2.5 rounded-lg border border-slate-200 bg-slate-50"
                />
              </div>

              <div>
                <label className="block text-slate-700 font-semibold mb-1">Curriculum System</label>
                <select
                  value={newStudentData.curriculumSystem}
                  onChange={(e) => setNewStudentData({ ...newStudentData, curriculumSystem: e.target.value as any })}
                  className="w-full p-2.5 rounded-lg border border-slate-200 bg-white font-bold"
                >
                  <option value="CBC">CBC (Junior Secondary)</option>
                  <option value="High School">High School (Senior High)</option>
                </select>
              </div>

              <div>
                <label className="block text-slate-700 font-semibold mb-1">Grade / Class Level</label>
                <input
                  type="text"
                  value={newStudentData.gradeLevel}
                  onChange={(e) => setNewStudentData({ ...newStudentData, gradeLevel: e.target.value })}
                  className="w-full p-2.5 rounded-lg border border-slate-200 bg-slate-50"
                />
              </div>

              <div>
                <label className="block text-slate-700 font-semibold mb-1">Parent Full Name</label>
                <input
                  type="text"
                  value={newStudentData.parentName}
                  onChange={(e) => setNewStudentData({ ...newStudentData, parentName: e.target.value })}
                  placeholder="e.g., James Maina"
                  className="w-full p-2.5 rounded-lg border border-slate-200 bg-slate-50"
                />
              </div>

              <div>
                <label className="block text-slate-700 font-semibold mb-1">Parent Email</label>
                <input
                  type="email"
                  value={newStudentData.parentEmail}
                  onChange={(e) => setNewStudentData({ ...newStudentData, parentEmail: e.target.value })}
                  placeholder="parent@example.com"
                  className="w-full p-2.5 rounded-lg border border-slate-200 bg-slate-50"
                />
              </div>
            </div>

            <div className="pt-2 flex justify-end gap-2">
              <button
                onClick={() => setShowAddStudentModal(false)}
                className="px-4 py-2 rounded-xl bg-slate-100 text-slate-700 font-bold text-xs"
              >
                Cancel
              </button>
              <button
                onClick={() => {
                  if (!newStudentData.name || !newStudentData.parentEmail) return;
                  const newSt: Student = {
                    id: `STU-${Date.now()}`,
                    admissionNo: newStudentData.admissionNo || `ADM-${Math.floor(Math.random() * 1000)}`,
                    name: newStudentData.name,
                    gradeLevel: newStudentData.gradeLevel || "Grade 8 CBC",
                    curriculumSystem: newStudentData.curriculumSystem || "CBC",
                    stream: newStudentData.stream || "Blue",
                    gender: "Male",
                    avatar: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=200",
                    parentName: newStudentData.parentName || "Parent",
                    parentEmail: newStudentData.parentEmail,
                    parentPhone: newStudentData.parentPhone || "+254 700 000 000",
                    attendanceRate: 95,
                    status: "On Track",
                    cbcStrands: [],
                    highSchoolScores: [],
                    cbcCompetencies: [
                      { name: "Communication & Collaboration", rating: "ME", score: 3, comments: "Good group skills." },
                      { name: "Critical Thinking & Problem Solving", rating: "ME", score: 3, comments: "Analytical." },
                      { name: "Creativity & Imagination", rating: "ME", score: 3, comments: "Creative." },
                      { name: "Digital Literacy", rating: "ME", score: 3, comments: "Capable." },
                      { name: "Citizenship", rating: "ME", score: 3, comments: "Responsible." },
                      { name: "Learning to Learn", rating: "ME", score: 3, comments: "Attentive." },
                      { name: "Self-Efficacy", rating: "ME", score: 3, comments: "Confident." },
                    ],
                    lastUpdated: new Date().toISOString().split("T")[0],
                  };
                  onAddStudent(newSt);
                  setSelectedStudent(newSt);
                  setShowAddStudentModal(false);
                }}
                className="px-4 py-2 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white font-bold text-xs cursor-pointer"
              >
                Save Student Record
              </button>
            </div>
          </div>
        </div>
      )}

    </div>
  );
};
