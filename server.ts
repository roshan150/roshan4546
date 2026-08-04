import express from "express";
import path from "path";
import { createServer as createViteServer } from "vite";
import { GoogleGenAI, ThinkingLevel } from "@google/genai";
import dotenv from "dotenv";

dotenv.config();

const app = express();
const PORT = 3000;

app.use(express.json({ limit: "10mb" }));

// Initialize Gemini Client
const ai = new GoogleGenAI({
  apiKey: process.env.GEMINI_API_KEY || "",
  httpOptions: {
    headers: {
      "User-Agent": "aistudio-build",
    },
  },
});

// API Routes
app.get("/api/health", (req, res) => {
  res.json({ status: "ok", timestamp: new Date().toISOString() });
});

// AI Report & Comment Generation API with Gemini 3.1 Pro Preview and HIGH Thinking
app.post("/api/gemini/generate-comment", async (req, res) => {
  try {
    const { studentName, curriculumSystem, gradeLevel, subjectScores, cbcCompetencies, attendance, targetAreas } = req.body;

    const apiKey = process.env.GEMINI_API_KEY;
    if (!apiKey) {
      return res.status(400).json({
        error: "GEMINI_API_KEY environment variable is missing. Please configure it in Secrets.",
      });
    }

    const prompt = `You are a senior academic counselor and master teacher in a school utilizing ${curriculumSystem || "CBC (Competency-Based Curriculum) & High School"} standards.

Student Name: ${studentName}
Grade/Class Level: ${gradeLevel}
Attendance Rate: ${attendance}%

Subject Assessment Data:
${JSON.stringify(subjectScores, null, 2)}

CBC Core Competency Evaluation:
${JSON.stringify(cbcCompetencies || [], null, 2)}

Target Areas / Special Focus:
${targetAreas || "Balanced academic and holistic progression"}

Please generate a detailed, constructive, and professional student progress report comment including:
1. Executive Performance Summary (2-3 sentences acknowledging key strengths and competency attainment).
2. Key Academic Achievements & Strand Strengths (Specific bullet points).
3. CBC Core Competency Mastery & Growth Areas (Highlighting critical thinking, digital literacy, collaboration, etc.).
4. Actionable Guidance for Parents (Specific suggestions for home support).
5. Personalized Teacher Remarks & Encouragement.

Format the response clearly with clean markdown headers and structured sections.`;

    // Using gemini-3.1-pro-preview with ThinkingLevel.HIGH as mandated
    const response = await ai.models.generateContent({
      model: "gemini-3.1-pro-preview",
      contents: prompt,
      config: {
        thinkingConfig: {
          thinkingLevel: ThinkingLevel.HIGH,
        },
        systemInstruction: "You are an expert educator proficient in CBC (Competency-Based Curriculum: EE, ME, AE, BE) and Senior High School grading (KCSE/A-E Scale). Write empathetic, insightful, professional report cards.",
      },
    });

    res.json({ comment: response.text });
  } catch (error: any) {
    console.error("Error generating AI comment:", error);
    res.status(500).json({ error: error?.message || "Failed to generate AI report comment." });
  }
});

// Automated Email Dispatch Endpoint (Simulated Real Delivery + Log Tracking)
app.post("/api/notifications/send-email", async (req, res) => {
  try {
    const { recipientEmail, recipientName, studentName, subject, templateType, emailBody } = req.body;

    // Simulate network latency for SMTP delivery
    await new Promise((resolve) => setTimeout(resolve, 800));

    const emailLog = {
      id: `EML-${Date.now()}-${Math.floor(Math.random() * 1000)}`,
      recipientEmail,
      recipientName,
      studentName,
      subject,
      templateType,
      bodyPreview: emailBody ? emailBody.substring(0, 120) + "..." : "",
      fullBody: emailBody,
      sentAt: new Date().toISOString(),
      status: "Delivered",
      deliveryCode: "250 2.0.0 OK Message Accepted for Delivery",
    };

    res.json({
      success: true,
      message: `Email notification sent successfully to ${recipientEmail}`,
      log: emailLog,
    });
  } catch (error: any) {
    res.status(500).json({ error: error?.message || "Email dispatch failed." });
  }
});

// Automated Batch Report Card Engine Endpoint
app.post("/api/reports/generate-batch", async (req, res) => {
  try {
    const { classId, term, year, students } = req.body;

    // Simulate batch report compilation
    await new Promise((resolve) => setTimeout(resolve, 1000));

    const generatedReports = (students || []).map((student: any) => ({
      reportId: `REP-${year}-T${term}-${student.id}`,
      studentId: student.id,
      studentName: student.name,
      gradeLevel: student.gradeLevel,
      generatedAt: new Date().toISOString(),
      status: "Ready",
      pdfDownloadUrl: `#report-${student.id}`,
      emailSent: false,
    }));

    res.json({
      success: true,
      count: generatedReports.length,
      reports: generatedReports,
    });
  } catch (error: any) {
    res.status(500).json({ error: error?.message || "Batch report generation failed." });
  }
});

// Vite middleware or static serving
async function startServer() {
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath));
    app.get("*", (req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server running on http://localhost:${PORT}`);
  });
}

startServer();
