import { Student, ReportCard, NotificationLog, EmailTemplate, SchoolSettings } from "../types";

export const initialSchoolSettings: SchoolSettings = {
  schoolName: "CBC & Senior High School Academy",
  motto: "Excellence in Competencies, Knowledge, and Character",
  primaryLogoUrl: "C:\\Users\\Eddyson\\Downloads\\pexels-joaquinrr-37476309.jpg",
  useCustomLogoUrl: true,
  address: "Academy Heights Road, P.O. Box 40100",
  email: "admin@cbchighschool.edu",
  phone: "+254 (0) 700 123 456",
  currentTerm: "Term 2",
  currentYear: 2026,
  principalName: "Dr. Evelyn Mwangi",
  autoSendReportEmails: true,
  lowGradeAlertThreshold: "AE",
};

export const initialStudents: Student[] = [
  {
    id: "STU-101",
    admissionNo: "CBC-2024-089",
    name: "Amani Kibet",
    gradeLevel: "Grade 8 Junior Sec (CBC)",
    curriculumSystem: "CBC",
    stream: "Eagle Stream",
    gender: "Female",
    avatar: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=200",
    parentName: "David Kibet",
    parentEmail: "david.kibet@example.com",
    parentPhone: "+254 712 345 678",
    attendanceRate: 96.5,
    status: "On Track",
    lastUpdated: "2026-08-01",
    cbcStrands: [
      {
        id: "STR-1",
        subject: "Integrated Science",
        strand: "Living Things & Environment",
        subStrand: "Cell Structure & Microscopy",
        rating: "EE",
        evidence: "Constructed working plant cell model with recycled materials and explained osmosis accurately.",
        teacherRemarks: "Outstanding analytical skills in scientific inquiry.",
        date: "2026-07-28",
      },
      {
        id: "STR-2",
        subject: "Mathematics (CBC)",
        strand: "Numbers & Algebra",
        subStrand: "Linear Equations & Ratios",
        rating: "ME",
        evidence: "Solved real-life ratio allocation word problems with 85% accuracy.",
        teacherRemarks: "Consistently meets target sub-strand indicators.",
        date: "2026-07-25",
      },
      {
        id: "STR-3",
        subject: "Computer Studies & Robotics",
        strand: "Digital Literacy & Coding",
        subStrand: "Block Coding & Algorithm Logic",
        rating: "EE",
        evidence: "Designed an automated weather sensing script in Scratch.",
        teacherRemarks: "Demonstrates advanced computational problem solving.",
        date: "2026-07-29",
      },
      {
        id: "STR-4",
        subject: "English Language Arts",
        strand: "Listening & Speaking",
        subStrand: "Public Debate & Persuasive Speech",
        rating: "ME",
        evidence: "Delivered a compelling 3-minute presentation on environmental conservation.",
        teacherRemarks: "Good clarity and vocal expression.",
        date: "2026-07-20",
      },
      {
        id: "STR-5",
        subject: "Agriculture & Nutrition",
        strand: "Crop Production",
        subStrand: "Vertical Gardening & Soil Testing",
        rating: "AE",
        evidence: "Requires extra assistance in calculating soil pH adjustments.",
        teacherRemarks: "Needs practice in soil nutrient identification.",
        date: "2026-07-22",
      },
    ],
    highSchoolScores: [],
    cbcCompetencies: [
      { name: "Communication & Collaboration", rating: "EE", score: 4, comments: "Articulate team leader during project work." },
      { name: "Critical Thinking & Problem Solving", rating: "EE", score: 4, comments: "Identifies creative solutions independently." },
      { name: "Creativity & Imagination", rating: "ME", score: 3, comments: "Good artistic and design expression." },
      { name: "Digital Literacy", rating: "EE", score: 4, comments: "Proficient in spreadsheet data analysis and coding." },
      { name: "Citizenship", rating: "ME", score: 3, comments: "Active participant in school community service." },
      { name: "Learning to Learn", rating: "ME", score: 3, comments: "Self-driven study habits." },
      { name: "Self-Efficacy", rating: "EE", score: 4, comments: "Highly confident in taking initiative." },
    ],
    aiProgressReport: "Amani is an exemplary CBC student demonstrating Exceeding Expectations in Integrated Science and Digital Literacy. Her critical thinking skills are well developed. With focused practice in Agriculture soil testing, she will achieve uniform excellence across all strands.",
  },
  {
    id: "STU-102",
    admissionNo: "HS-2023-114",
    name: "Brian Ochieng",
    gradeLevel: "Form 3 Senior High",
    curriculumSystem: "High School",
    stream: "Form 3 Blue",
    gender: "Male",
    avatar: "https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?auto=format&fit=crop&q=80&w=200",
    parentName: "Mary Ochieng",
    parentEmail: "mary.ochieng@example.com",
    parentPhone: "+254 722 987 654",
    attendanceRate: 98.0,
    status: "On Track",
    lastUpdated: "2026-08-02",
    cbcStrands: [],
    highSchoolScores: [
      { id: "HS-1", subject: "Mathematics", score: 88, grade: "A", points: 12, examSeries: "Mid-Term", teacherRemarks: "Mastery of calculus and trigonometry.", date: "2026-07-29" },
      { id: "HS-2", subject: "Physics", score: 84, grade: "A-", points: 11, examSeries: "Mid-Term", teacherRemarks: "Strong numerical problem solving in electromagnetism.", date: "2026-07-29" },
      { id: "HS-3", subject: "Chemistry", score: 79, grade: "B+", points: 10, examSeries: "Mid-Term", teacherRemarks: "Good work in organic chemistry synthesis.", date: "2026-07-28" },
      { id: "HS-4", subject: "English", score: 75, grade: "B+", points: 10, examSeries: "Mid-Term", teacherRemarks: "Well structured essay composition.", date: "2026-07-27" },
      { id: "HS-5", subject: "Kiswahili", score: 81, grade: "A-", points: 11, examSeries: "Mid-Term", teacherRemarks: "Insha na Fasihi nzuri sana.", date: "2026-07-27" },
      { id: "HS-6", subject: "Computer Studies", score: 92, grade: "A", points: 12, examSeries: "Mid-Term", teacherRemarks: "Top mark in system development and database design.", date: "2026-07-30" },
    ],
    cbcCompetencies: [],
    aiProgressReport: "Brian continues to maintain a top-tier Mean Grade of A- (11.0 Points) in Form 3. Outstanding aptitude in Mathematics and Computer Studies. Recommended for regional STEM olympiad participation.",
  },
  {
    id: "STU-103",
    admissionNo: "CBC-2024-142",
    name: "Faith Wanjiku",
    gradeLevel: "Grade 7 Junior Sec (CBC)",
    curriculumSystem: "CBC",
    stream: "Falcon Stream",
    gender: "Female",
    avatar: "https://images.unsplash.com/photo-1517841905240-472988babdf9?auto=format&fit=crop&q=80&w=200",
    parentName: "Joseph Wanjiku",
    parentEmail: "joseph.wanjiku@example.com",
    parentPhone: "+254 733 456 789",
    attendanceRate: 82.0,
    status: "Needs Attention",
    lastUpdated: "2026-08-03",
    cbcStrands: [
      {
        id: "STR-6",
        subject: "Mathematics (CBC)",
        strand: "Measurement & Geometry",
        subStrand: "Area & Volume of Prisms",
        rating: "AE",
        evidence: "Struggles with multi-step volume formulas.",
        teacherRemarks: "Needs additional remedial guided practice.",
        date: "2026-07-28",
      },
      {
        id: "STR-7",
        subject: "Creative Arts & Sports",
        strand: "Performing Arts",
        subStrand: "Musical Notation & Choral Verse",
        rating: "EE",
        evidence: "Led school choir performance with high rhythmic precision.",
        teacherRemarks: "Exceptional artistic talent and stage presence.",
        date: "2026-07-24",
      },
      {
        id: "STR-8",
        subject: "Social Studies & Religious Education",
        strand: "Governance & Human Rights",
        subStrand: "Constitutional Rights",
        rating: "ME",
        evidence: "Good understanding of civic duties and fundamental freedoms.",
        teacherRemarks: "Active participant in class discussions.",
        date: "2026-07-21",
      },
    ],
    highSchoolScores: [],
    cbcCompetencies: [
      { name: "Communication & Collaboration", rating: "ME", score: 3, comments: "Works harmoniously in groups." },
      { name: "Critical Thinking & Problem Solving", rating: "AE", score: 2, comments: "Requires step-by-step guidance in complex math." },
      { name: "Creativity & Imagination", rating: "EE", score: 4, comments: "Highly creative in artistic expressions." },
      { name: "Digital Literacy", rating: "ME", score: 3, comments: "Understands core computer applications." },
      { name: "Citizenship", rating: "EE", score: 4, comments: "Shows great empathy and leadership in class." },
      { name: "Learning to Learn", rating: "AE", score: 2, comments: "Absences have impacted homework completion." },
      { name: "Self-Efficacy", rating: "ME", score: 3, comments: "Resilient attitude when supported." },
    ],
    aiProgressReport: "Faith excels in Creative Arts and Citizenship (EE), but attendance rate (82%) has created learning gaps in Mathematics (Approaching Expectations). Automated notification sent to parent to coordinate weekend remedial sessions.",
  },
  {
    id: "STU-104",
    admissionNo: "HS-2022-045",
    name: "Emmanuel Hassan",
    gradeLevel: "Form 4 Senior High",
    curriculumSystem: "High School",
    stream: "Form 4 Gold",
    gender: "Male",
    avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=200",
    parentName: "Amina Hassan",
    parentEmail: "amina.hassan@example.com",
    parentPhone: "+254 701 555 444",
    attendanceRate: 99.1,
    status: "On Track",
    lastUpdated: "2026-08-03",
    cbcStrands: [],
    highSchoolScores: [
      { id: "HS-7", subject: "Mathematics", score: 94, grade: "A", points: 12, examSeries: "End-Term", teacherRemarks: "Perfect score in Vectors and Calculus.", date: "2026-07-30" },
      { id: "HS-8", subject: "Biology", score: 86, grade: "A", points: 12, examSeries: "End-Term", teacherRemarks: "Excellent practical lab work.", date: "2026-07-30" },
      { id: "HS-9", subject: "Chemistry", score: 89, grade: "A", points: 12, examSeries: "End-Term", teacherRemarks: "Top score in Stoichiometry.", date: "2026-07-29" },
      { id: "HS-10", subject: "Physics", score: 91, grade: "A", points: 12, examSeries: "End-Term", teacherRemarks: "Flawless application of physical laws.", date: "2026-07-29" },
      { id: "HS-11", subject: "English", score: 80, grade: "A-", points: 11, examSeries: "End-Term", teacherRemarks: "Insightful literature analysis.", date: "2026-07-28" },
      { id: "HS-12", subject: "Geography", score: 88, grade: "A", points: 12, examSeries: "End-Term", teacherRemarks: "Comprehensive map work.", date: "2026-07-28" },
    ],
    cbcCompetencies: [],
    aiProgressReport: "Emmanuel is on target for a straight A national rank in Form 4 KCSE examinations. Mean grade of 11.8 Points. Recommended for university medicine and engineering track scholarship options.",
  },
];

export const initialReportCards: ReportCard[] = [
  {
    id: "REP-2026-T2-STU-101",
    studentId: "STU-101",
    studentName: "Amani Kibet",
    admissionNo: "CBC-2024-089",
    gradeLevel: "Grade 8 Junior Sec (CBC)",
    term: "Term 2",
    year: 2026,
    dateGenerated: "2026-08-01",
    curriculumSystem: "CBC",
    overallGpaOrMean: "EE (Exceeding Expectations)",
    cbcStrands: initialStudents[0].cbcStrands,
    cbcCompetencies: initialStudents[0].cbcCompetencies,
    attendanceSummary: {
      totalDays: 60,
      daysPresent: 58,
      daysAbsent: 2,
      percentage: 96.5,
    },
    teacherRemarks: "Amani is an inspiring learner. Her enthusiasm for science and digital tools sets a high benchmark for her peers.",
    principalRemarks: "Promoted to Term 3 with High Distinction in CBC core competencies.",
    aiInsights: "Recommended for inter-school Robotics & Science Innovation Fair.",
    emailSentStatus: "Sent",
    emailSentAt: "2026-08-01 14:30:00",
  },
  {
    id: "REP-2026-T2-STU-102",
    studentId: "STU-102",
    studentName: "Brian Ochieng",
    admissionNo: "HS-2023-114",
    gradeLevel: "Form 3 Senior High",
    term: "Term 2",
    year: 2026,
    dateGenerated: "2026-08-02",
    curriculumSystem: "High School",
    overallGpaOrMean: "A- (11.0 Points)",
    highSchoolScores: initialStudents[1].highSchoolScores,
    attendanceSummary: {
      totalDays: 60,
      daysPresent: 59,
      daysAbsent: 1,
      percentage: 98.3,
    },
    teacherRemarks: "Brian is extremely disciplined. Keeps high academic focus in analytical subjects.",
    principalRemarks: "Consistently in the top 3% of the Form 3 cohort.",
    aiInsights: "Focus on English literature essay structure to push overall aggregate to solid A 12.0.",
    emailSentStatus: "Sent",
    emailSentAt: "2026-08-02 09:15:00",
  },
];

export const initialNotificationLogs: NotificationLog[] = [
  {
    id: "EML-98401",
    recipientEmail: "david.kibet@example.com",
    recipientName: "David Kibet",
    studentId: "STU-101",
    studentName: "Amani Kibet",
    subject: "Official Term 2 Report Card Released: Amani Kibet",
    triggerType: "Report Card Released",
    bodyPreview: "Dear David Kibet, Amani's Term 2 CBC progress report card is now available for download...",
    fullBody: `Dear David Kibet,

We are pleased to publish Amani Kibet's official Term 2 Competency-Based Curriculum (CBC) Progress Report Card.

Summary:
- Overall Level: Exceeding Expectations (EE)
- Core Competency Strengths: Critical Thinking, Digital Literacy & Communication
- Attendance: 96.5%

You can log into the Parent Portal or open the attached official PDF report card.

Warm regards,
CBC & High School Academic Office`,
    sentAt: "2026-08-01 14:30:00",
    status: "Delivered",
    deliveryCode: "250 2.0.0 OK Message Accepted",
  },
  {
    id: "EML-98402",
    recipientEmail: "joseph.wanjiku@example.com",
    recipientName: "Joseph Wanjiku",
    studentId: "STU-103",
    studentName: "Faith Wanjiku",
    subject: "Academic Support & Attendance Alert: Faith Wanjiku",
    triggerType: "Attendance Alert",
    bodyPreview: "Dear Joseph Wanjiku, Faith's attendance has dropped to 82%, affecting her Mathematics strand progress...",
    fullBody: `Dear Joseph Wanjiku,

This is an automated academic update regarding Faith Wanjiku (Grade 7 CBC).

Faith is performing exceptionally in Creative Arts (Exceeding Expectations). However, her attendance rate has dropped to 82.0%, which is currently impacting her progress in Mathematics (Approaching Expectations).

We encourage a brief consultation with her class teacher to schedule remedial guidance.

Best regards,
Student Progress Tracking System`,
    sentAt: "2026-08-03 11:05:00",
    status: "Delivered",
    deliveryCode: "250 2.0.0 OK Message Accepted",
  },
];

export const initialEmailTemplates: EmailTemplate[] = [
  {
    id: "TMP-1",
    name: "Termly Report Card Notification",
    triggerType: "Report Card Released",
    subjectPattern: "Official {{term}} {{year}} Report Card Released: {{student_name}}",
    bodyPattern: `Dear {{parent_name}},

We are pleased to release the official {{term}} {{year}} Academic & Progress Report for {{student_name}} ({{admission_no}}).

Summary of Performance:
- Grade Level: {{grade_level}}
- Performance Summary: {{overall_grade}}
- Attendance: {{attendance_rate}}%

You can view the full report card and breakdown of CBC competencies / subject scores in your Parent Portal.

Best regards,
{{school_name}} Management`,
  },
  {
    id: "TMP-2",
    name: "Competency / Grade Alert Notice",
    triggerType: "Low Performance Warning",
    subjectPattern: "Academic Progress Notice: {{student_name}} - {{subject_name}}",
    bodyPattern: `Dear {{parent_name}},

This notification is to inform you that {{student_name}} is currently rated as '{{rating_or_grade}}' in {{subject_name}} for the recent strand assessment.

Our teaching team has prepared remedial learning materials to support {{student_name}}'s improvement. Please review the student progress portal or contact the subject teacher for details.

Warm regards,
{{school_name}} Academic Department`,
  },
  {
    id: "TMP-3",
    name: "Attendance Alert Notice",
    triggerType: "Attendance Alert",
    subjectPattern: "Student Attendance Alert: {{student_name}}",
    bodyPattern: `Dear {{parent_name}},

This is an automated notification regarding {{student_name}}'s school attendance. As of {{current_date}}, the attendance rate stands at {{attendance_rate}}%.

Consistent attendance is critical for CBC strand mastery and High School exam preparation. Please contact the school if your child has an excused absence.

Thank you for your cooperation,
Administration Office`,
  },
];
