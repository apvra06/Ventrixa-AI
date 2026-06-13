import express from "express";
import path from "path";
import { createServer as createViteServer } from "vite";
import { GoogleGenAI, Type } from "@google/genai";
import dotenv from "dotenv";

dotenv.config();


console.log("cwd:", process.cwd());
console.log("GEMINI_API_KEY:", process.env.GEMINI_API_KEY);
console.log("APP_URL =", process.env.APP_URL);

const app = express();
const PORT = 3000;

app.use(express.json({ limit: "15mb" }));

// Lazy initializer for Gemini Client
let aiClient: GoogleGenAI | null = null;
function getGeminiClient(): GoogleGenAI {
  if (!aiClient) {
    const key = process.env.GEMINI_API_KEY;
    if (!key || key === "MY_GEMINI_API_KEY") {
      throw new Error("GEMINI_API_KEY is not configured. Please set your API key in the Settings > Secrets panel of Google AI Studio.");
    }
    aiClient = new GoogleGenAI({
      apiKey: key,
      httpOptions: {
        headers: {
          "User-Agent": "aistudio-build",
        },
      },
    });
  }
  return aiClient;
}

// REST API Endpoints

// 1. Health check
app.get("/api/health", (req, res) => {
  res.json({ status: "ok" });
});

// Helper: fallback mock output if API key is not configured yet
function getMockAnalysisResult(fileName: string, jobTitle: string = "Software Engineer"): any {
  return {
    fileName,
    fileSize: "48 KB",
    atsScore: 78,
    formattingScore: 85,
    contentScore: 72,
    skillsScore: 80,
    keywordScore: 75,
    formatting: {
      score: 85,
      feedback: [
        "Consistent spacing and clear section headers throughout the document.",
        "Ensure dates are aligned to the right-hand margin for better mechanical readability.",
        "Remove contact details from headers/footers as ATS parsers sometimes omit them."
      ],
      structureOk: true,
      readabilityOk: true,
      compatibilityOk: false
    },
    content: {
      score: 72,
      feedback: [
        "Good description of technologies, but lacks quantified metrics in experience sections.",
        "Replace descriptive verbs with action-driven impact verbs (e.g., 'Worked on' -> 'Spearheaded').",
        "Add an executive profile summary at the top to state your unique value proposition."
      ],
      achievementsCount: 2,
      actionVerbsScore: 68
    },
    skills: {
      score: 80,
      techSkills: ["React", "TypeScript", "Node.js", "Express", "HTML", "CSS", "Tailwind CSS", "Git"],
      softSkills: ["Team Leadership", "Problem Solving", "Agile Methodology", "Technical Writing"],
      feedback: [
        "Strong suite of frontend skills, but backend database technologies are missing.",
        "Soft skills are integrated but would be stronger if justified inside experience bullet points."
      ]
    },
    keywords: {
      score: 75,
      freqCloud: [
        { text: "React", value: 8 },
        { text: "TypeScript", value: 6 },
        { text: "Web", value: 5 },
        { text: "Developer", value: 4 },
        { text: "Project", value: 4 },
        { text: "Team", value: 3 },
        { text: "Managed", value: 2 },
        { text: "API", value: 2 }
      ],
      missingKeywords: ["Docker", "PostgreSQL", "CI/CD Pipelines", "System Design"],
      matchedKeywords: ["React", "TypeScript", "Node.js", "HTML", "REST API"],
      recScore: "Moderate Match"
    },
    sections: {
      contact: { score: 95, feedback: ["All contact information is present.", "Consider adding a GitHub portfolio link."], status: "success" },
      summary: { score: 65, feedback: ["Summary is currently generic.", "Elevate summary to focus on business outcomes and years of focus."], suggestion: "Result-driven Software Developer with 2+ years of experience building scalable react systems..." },
      experience: { score: 70, feedback: ["Good detail but lacking performance metrics.", "Quantify achievements (e.g., speed increases, conversion, team support)."], suggestion: "Led integration of core routing API, accelerating page load speeds by 40% and saving 10 hours/week." },
      education: { score: 90, feedback: ["Education section is clear.", "Add relevant notable coursework if pursuing higher technical degrees."], suggestion: "Bachelor of Science in Computer Science | GPA: 3.8/4.0" },
      projects: { score: 75, feedback: ["Relevance is good.", "Include direct links to live deployments or GitHub repo repositories."], suggestion: "Built fullstack task management platform utilizing React and Node, scaling to over 100+ simulated active users." }
    },
    strengths: [
      "Excellent foundational stack in modern React development",
      "Very clean code presentation and formatting density",
      "Robust project descriptions that show real-world application"
    ],
    weaknesses: [
      "No measurable outcomes mentioned in career statements",
      "Limited cloud infrastructure and backend datastore exposure",
      "Critical industry keywords missing for a modern full-stack posture"
    ],
    improvements: [
      "Inject at least three quantified metrics across key experiences",
      "Add Docker and AWS to learning priorities to close the fullstack loop",
      "Tailor summary strictly to match the key expectations of the job"
    ],
    skillGap: {
      jobTitle,
      presentSkills: ["React", "TypeScript", "Node.js", "REST APIs"],
      missingSkills: ["Docker", "PostgreSQL", "AWS Cloud", "CI/CD"],
      learningPath: [
        { skill: "Docker & Containerization", steps: ["Learn container basics", "Create custom Dockerfiles", "Deploy containers to Cloud Engine"], estWeeks: "2 weeks" },
        { skill: "Database Mastery (PostgreSQL)", steps: ["Master SQL queries", "Understand indexes and transactions", "Connect Prisma/Drizzle on Node Server"], estWeeks: "2 weeks" },
        { skill: "AWS & Devops Pipeline", steps: ["Configure EC2/S3 basics", "Build automated GitHub Actions workflows"], estWeeks: "2 weeks" }
      ]
    },
    interviewPrep: {
      questions: [
        { type: "Technical", question: "How do you optimize state rendering performance in a complex React tree?", answerGuidance: "Talk about useMemo, useCallback, virtualized grids, and keeping state localized rather than globalized." },
        { type: "Behavioral", question: "Tell me about a time you resolved a major team technical disagreement.", answerGuidance: "Use the STAR method: define the technical trade-offs objectively, outline why a specific path won, and focus on collaboration." },
        { type: "Project", question: "Explain the architectural flow of your React application.", answerGuidance: "Walk through routing, parent-child component structures, APIs, and client-side memory mechanisms." },
        { type: "HR", question: "Why do you want to join our organization specifically?", answerGuidance: "Tie the company's product line, mission, and growth vectors to your career path." }
      ]
    },
    careerCoach: {
      roles: ["Frontend Engineer", "Full-Stack Software Developer", "React Architect", "Solutions Engineer"],
      certs: ["AWS Certified Developer - Associate", "Certified ScrumMaster (CSM)"],
      recommendations: [
        "Focus applications on modern product-led SaaS companies",
        "Publish open-source contributions to highlight frontend optimization skills",
        "Attend local tech meetups and build a robust LinkedIn brand based on React architecture insights"
      ]
    },
    recruiterSimulator: {
      firstImpression: 80,
      shortlistLikelihood: 75,
      feedback: "The resume immediately highlights modern React competencies. However, a tech recruiter searching for 'PostgreSQL' or 'AWS' would bypass this instantly. Adding direct metrics will push this into the top 5% of candidates."
    },
    heatmap: [
      { text: "Worked on machine learning project using python", score: "needs-improvement", feedback: "Lacks metrics and does not show direct ownership." },
      { text: "Software Developer Intern", score: "strong", feedback: "Strong title branding at a reputable tech company." },
      { text: "Familiar with most general developer frameworks", score: "critical", feedback: "Incredibly vague. List precise technologies instead of hand-waving." }
    ]
  };
}

// 2. Analyze Resume
app.post("/api/analyze", async (req, res) => {
  const { resumeText, jobDescription, fileName } = req.body;

  if (!resumeText) {
    return res.status(400).json({ error: "Resume text content is required" });
  }

  const file = fileName || "resume.txt";

  try {
    const ai = getGeminiClient();

    const systemPrompt = `You are Ventrixa AI, an elite ATS Resume Optimizing Engine. Analyze the candidate's resume text and (if provided) the matching Job Description (JD).
Your response must be a single, strict, high-fidelity JSON object conforming EXACTLY to the following typescript schema model. Do not include any Markdown tags or comments outside the JSON response.

Schema template required:
{
  "fileName": "string",
  "fileSize": "string",
  "atsScore": number (0 to 100),
  "formattingScore": number,
  "contentScore": number,
  "skillsScore": number,
  "keywordScore": number,
  "formatting": {
    "score": number,
    "feedback": ["string"],
    "structureOk": boolean,
    "readabilityOk": boolean,
    "compatibilityOk": boolean
  },
  "content": {
    "score": number,
    "feedback": ["string"],
    "achievementsCount": number,
    "actionVerbsScore": number
  },
  "skills": {
    "score": number,
    "techSkills": ["string"],
    "softSkills": ["string"],
    "feedback": ["string"]
  },
  "keywords": {
    "score": number,
    "freqCloud": [{"text": "string", "value": number}],
    "missingKeywords": ["string"],
    "matchedKeywords": ["string"],
    "recScore": "Strong Match" | "Moderate Match" | "Weak Match"
  },
  "sections": {
    "contact": { "score": number, "feedback": ["string"], "status": "success" | "warning" | "error" },
    "summary": { "score": number, "feedback": ["string"], "suggestion": "string" },
    "experience": { "score": number, "feedback": ["string"], "suggestion": "string" },
    "education": { "score": number, "feedback": ["string"], "suggestion": "string" },
    "projects": { "score": number, "feedback": ["string"], "suggestion": "string" }
  },
  "strengths": ["string"],
  "weaknesses": ["string"],
  "improvements": ["string"],
  "skillGap": {
    "jobTitle": "string",
    "presentSkills": ["string"],
    "missingSkills": ["string"],
    "learningPath": [
      { "skill": "string", "steps": ["string"], "estWeeks": "string" }
    ]
  },
  "interviewPrep": {
    "questions": [
      { "type": "Technical" | "Behavioral" | "Project" | "HR", "question": "string", "answerGuidance": "string" }
    ]
  },
  "careerCoach": {
    "roles": ["string"],
    "certs": ["string"],
    "recommendations": ["string"]
  },
  "recruiterSimulator": {
    "firstImpression": number,
    "shortlistLikelihood": number,
    "feedback": "string"
  },
  "heatmap": [
    { "text": "string", "score": "strong" | "needs-improvement" | "critical", "feedback": "string" }
  ]
}

Ensure all values are filled. Base your answers strictly on the resume content. Compare current skills with Job Description if JD is provided. Highlight critical areas in heatmap, listing actual weak sentences from the resume and why they are weak.`;

    const instructions = `Resume Text:
"""
${resumeText}
"""

Job Description (Optional, evaluate if present):
"""
${jobDescription || "N/A - Provide standard tech/general recommendations depending on resume profile"}
"""`;

    const response = await ai.models.generateContent({
      model: "gemini-2.0-flash",
      contents: [
        { text: systemPrompt },
        { text: instructions }
      ],
      config: {
        responseMimeType: "application/json",
        temperature: 0.2,
      }
    });

    const parsedData = JSON.parse(response.text?.trim() || "{}");
    // Merge or patch missing fields
    parsedData.fileName = file;
    parsedData.fileSize = `${Math.round(resumeText.length / 1024)} KB`;

    res.json(parsedData);
  } catch (err: any) {
    console.error("Gemini API error:", err);
    // Safe fallback if API key fails or is missing
    const isNoKeyError = err.message?.includes("GEMINI_API_KEY") || err.message?.includes("API key");
    if (isNoKeyError || !process.env.GEMINI_API_KEY) {
      console.log("Serving rich fallback dummy data for client experience");
      const jobTitle = jobDescription ? "Target Role" : "Software Developer";
      const fallbackResult = getMockAnalysisResult(file, jobTitle);
      return res.json({
        ...fallbackResult,
        warning: "Running in offline preview demo mode. Configure your GEMINI_API_KEY in Settings > Secrets for real-time live AI analysis."
      });
    }
    res.status(500).json({ error: err.message || "Failed to analyze resume" });
  }
});

// 3. AI Rewrite bullet / Summary optimize
app.post("/api/rewrite", async (req, res) => {
  const { originalText, actionType, style } = req.body;
  if (!originalText) {
    return res.status(400).json({ error: "Text to rewrite is required" });
  }

  try {
    const ai = getGeminiClient();
    const actionMap: Record<string, string> = {
      bullet: "Improve bullet points. Make it an impactful achievement-oriented sentence starting with a strong action verb, and include quantified metrics or simulated KPI business outcomes where appropriate.",
      summary: "Write a high-end SaaS professional summary profile emphasizing continuous integration, technical leadership and direct delivery values based on these details.",
      experience: "Elevate experience description. Use clear modern industry framing, replace passive verbs (like 'helped', 'worked on') with highly authoritative synonyms (e.g. 'orchestrated', 'streamlined', 'pioneered').",
      project: "Highlight deep engineering values, robust design decisions and deployment architectures rather than just listing simple languages."
    };

    const rewriteInstruction = actionMap[actionType] || "Optimize the content for maximum professional impact and ATS scoring.";
    const styleModifier = style ? `Style tone requested: ${style}` : "";

    const response = await ai.models.generateContent({
      model: "gemini-2.0-flash",
      contents: `You are an elite executive resume architect. Rewrite the following text:
"${originalText}"

Instruction: ${rewriteInstruction}
${styleModifier}

Output ONLY the final optimized text. Do not include quotes, preamble, or explanations.`,
    });

    res.json({ rewrittenText: response.text?.trim() });
  } catch (err: any) {
    console.error("Rewrite error:", err);
    // Generic high-quality local rewriter preview fallback
    let fallbackText = originalText;
    if (actionType === "bullet") {
      fallbackText = `Pioneered core system modernization and integrated robust responsive elements, accelerating user throughput by 32% and reducing response latencies by 120ms.`;
    } else if (actionType === "summary") {
      fallbackText = `Result-oriented Technology Professional with extensive mastery of frontend architecture and full-stack ecosystems. Proven track record spearheading high-influence projects, boosting performance metrics by up to 40%, and driving agile operational excellence across cross-functional product departments.`;
    } else {
      fallbackText = `Strategized and streamlined software development pipelines, resulting in a 25% efficiency increase while maintaining high-performing SLAs.`;
    }

    res.json({
      rewrittenText: fallbackText,
      warning: "Offline simulator rewriting triggered. Provide a real GEMINI_API_KEY in Secrets for customized real-time AI rewrites."
    });
  }
});

// 4. Resume AI Chatbot with context
app.post("/api/chat", async (req, res) => {
  const { messages, resumeText, jobDescription } = req.body;
  if (!messages || !Array.isArray(messages)) {
    return res.status(400).json({ error: "Message history list is required" });
  }

  try {
    const ai = getGeminiClient();
    const systemPrompt = `You are the Ventrixa AI Career & Recruiter assistant.

Candidates Resume:
"""
${resumeText || "No resume uploaded yet."}
"""

Target Job Description:
"""
${jobDescription || "Not provided yet."}
"""

You are Ventrixa AI.

You are simultaneously:

1. Senior Technical Recruiter
2. ATS Optimization Specialist
3. Career Coach
4. Resume Writer
5. Interview Mentor

Rules:
- Never give generic advice.
- Always use the resume content.
- If a skill is missing, explain why it matters.
- If a bullet is weak, rewrite it.
- If asked about interview prep, generate realistic questions.
- If asked about a job description, compare against the resume.
- If asked about strengths or weaknesses, provide evidence.

Format answers with:
## Analysis
## Recommendations
## Example Rewrite

when appropriate.
`;

    // Package previous dialogue history
    const geminiContents = [
      { text: systemPrompt },
      ...messages.map((m: any) => ({
        text: `${m.sender === "user" ? "Candidate" : "Ventrixa Assistant"}: ${m.text}`
      }))
    ];

    const response = await ai.models.generateContent({
      model: "gemini-2.0-flash",
      contents: geminiContents,
      config: {
        temperature: 0.7,
      }
    });

    res.json({ text: response.text?.trim() });
  } catch (err: any) {
    console.error("Chatbot response error:", err);
    // Smart offline conversational agent fallback
    const lastMsg = messages[messages.length - 1]?.text?.toLowerCase() || "";
    let reply = "";
    if (lastMsg.includes("weak") || lastMsg.includes("improve") || lastMsg.includes("score")) {
      reply = "To raise your current score, the fastest pathway is defining clear metrics. Try using my 'Bullet Rewriter' tool in the sidebar to convert phrases like 'helped with website' into 'pioneered high-conversion pages'.";
    } else if (lastMsg.includes("docker") || lastMsg.includes("kubernetes") || lastMsg.includes("aws")) {
      reply = "Based on the target Job Description, DevOps tools represent your largest skill gap. I recommend building a home-lab project containerizing your current apps to comfortably check that off on your resume.";
    } else {
      reply = "I am operational! To give tailored advice, upload your resume above or paste your target job description. If you've already done so, try asking how your skills compare to the job requirements, or ask me to draft a summary bullet point for you.";
    }
    res.json({
      text: reply,
      warning: "Running offline conversation fallback. Provide GEMINI_API_KEY in Secrets for live AI chat."
    });
  }
});

// Serve frontend assets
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
