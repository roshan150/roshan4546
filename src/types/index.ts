export type CurriculumSystem = "CBC" | "High School" | "Hybrid";

export type CBCRating = "EE" | "ME" | "AE" | "BE"; 
// EE: Exceeding Expectations (4)
// ME: Meeting Expectations (3)
// AE: Approaching Expectations (2)
// BE: Below Expectations (1)

export type HighSchoolGrade = "A" | "A-" | "B+" | "B" | "B-" | "C+" | "C" | "C-" | "D+" | "D" | "D-" | "E";

export interface CBCCoreCompetency {
  name: "Communication & Collaboration" | "Critical Thinking & Problem Solving" | "Creativity & Imagination" | "Digital Literacy" | "Citizenship" | "Learning to Learn" | "Self-Efficacy";
  rating: CBCRating;
  score: number; // 1-4 scale
  comments: string;
}

export interface CBCStrandScore {
  id: string;
  subject: string;
  strand: string;
  subStrand: string;
  rating: CBCRating;
  evidence: string;
  teacherRemarks: string;
  date: string;
}

export interface HighSchoolSubjectScore {
  id: string;
  subject: string;
  score: number; // 0-100
  grade: HighSchoolGrade;
  points: number; // 1-12
  examSeries: "Opener" | "Mid-Term" | "End-Term" | "Continuous Assessment";
  teacherRemarks: string;
  date: string;
}

export interface Student {
  id: string;
  admissionNo: string;
  name: string;
  gradeLevel: string; // e.g., "Grade 7 CBC", "Grade 8 CBC", "Form 3 High School"
  curriculumSystem: CurriculumSystem;
  stream: string; // e.g., "Blue", "Gold", "East"
  gender: "Male" | "Female" | "Other";
  avatar: string;
  parentName: string;
  parentEmail: string;
  parentPhone: string;
  attendanceRate: number; // percentage e.g. 94.5
  status: "On Track" | "Needs Attention" | "Critical";
  cbcStrands: CBCStrandScore[];
  highSchoolScores: HighSchoolSubjectScore[];
  cbcCompetencies: CBCCoreCompetency[];
  aiProgressReport?: string;
  lastUpdated: string;
}

export interface ReportCard {
  id: string;
  studentId: string;
  studentName: string;
  admissionNo: string;
  gradeLevel: string;
  term: "Term 1" | "Term 2" | "Term 3";
  year: number;
  dateGenerated: string;
  curriculumSystem: CurriculumSystem;
  cbcStrands?: CBCStrandScore[];
  highSchoolScores?: HighSchoolSubjectScore[];
  cbcCompetencies?: CBCCoreCompetency[];
  overallGpaOrMean?: string; // e.g. "ME (Meeting Expectations)" or "B+ (10.2 Points)"
  attendanceSummary: {
    totalDays: number;
    daysPresent: number;
    daysAbsent: number;
    percentage: number;
  };
  teacherRemarks: string;
  principalRemarks: string;
  aiInsights?: string;
  emailSentStatus: "Pending" | "Sent" | "Failed";
  emailSentAt?: string;
}

export interface NotificationLog {
  id: string;
  recipientEmail: string;
  recipientName: string;
  studentId: string;
  studentName: string;
  subject: string;
  triggerType: "Report Card Released" | "Low Performance Warning" | "Attendance Alert" | "Commendation Note" | "General Announcement";
  bodyPreview: string;
  fullBody: string;
  sentAt: string;
  status: "Delivered" | "Pending" | "Failed";
  deliveryCode: string;
}

export interface EmailTemplate {
  id: string;
  name: string;
  triggerType: NotificationLog["triggerType"];
  subjectPattern: string;
  bodyPattern: string;
}

export interface SchoolSettings {
  schoolName: string;
  motto: string;
  primaryLogoUrl: string;
  useCustomLogoUrl: boolean;
  address: string;
  email: string;
  phone: string;
  currentTerm: "Term 1" | "Term 2" | "Term 3";
  currentYear: number;
  principalName: string;
  autoSendReportEmails: boolean;
  lowGradeAlertThreshold: CBCRating | HighSchoolGrade;
}
