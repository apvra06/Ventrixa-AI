export interface User {
  uid: string;
  email: string;
  displayName: string;
  photoURL?: string;
}

export interface HistoryItem {
  id: string;
  fileName: string;
  timestamp: string; // ISO string
  atsScore: number;
  jobTitle?: string;
  analysisResult: AnalysisResult;
}

export interface AnalysisResult {
  fileName: string;
  fileSize: string;
  atsScore: number;
  formattingScore: number;
  contentScore: number;
  skillsScore: number;
  keywordScore: number;
  
  // Scoring Breakdown Details
  formatting: {
    score: number;
    feedback: string[];
    structureOk: boolean;
    readabilityOk: boolean;
    compatibilityOk: boolean;
  };
  content: {
    score: number;
    feedback: string[];
    achievementsCount: number;
    actionVerbsScore: number;
  };
  skills: {
    score: number;
    techSkills: string[];
    softSkills: string[];
    feedback: string[];
  };
  keywords: {
    score: number;
    freqCloud: { text: string; value: number }[];
    missingKeywords: string[];
    matchedKeywords: string[];
    recScore: 'Strong Match' | 'Moderate Match' | 'Weak Match';
  };

  // Sections Detailed Analysis
  sections: {
    contact: { score: number; feedback: string[]; status: 'success' | 'warning' | 'error' };
    summary: { score: number; feedback: string[]; suggestion: string };
    experience: { score: number; feedback: string[]; suggestion: string };
    education: { score: number; feedback: string[]; suggestion: string };
    projects: { score: number; feedback: string[]; suggestion: string };
  };

  // Strengths & Weaknesses
  strengths: string[];
  weaknesses: string[];
  improvements: string[];

  // Skill Gap Analysis (relative to job desc)
  skillGap?: {
    jobTitle: string;
    presentSkills: string[];
    missingSkills: string[];
    learningPath: {
      skill: string;
      steps: string[];
      estWeeks: string;
    }[];
  };

  // Interview Prep
  interviewPrep: {
    questions: {
      type: 'Technical' | 'Behavioral' | 'Project' | 'HR';
      question: string;
      answerGuidance: string;
    }[];
  };

  // AI Career Coach
  careerCoach: {
    roles: string[];
    certs: string[];
    recommendations: string[];
  };

  // Recruiter Simulator
  recruiterSimulator: {
    firstImpression: number; // 0-100
    shortlistLikelihood: number; // 0-100
    feedback: string;
  };

  // Heatmap highlights
  heatmap: {
    text: string;
    score: 'strong' | 'needs-improvement' | 'critical';
    feedback: string;
  }[];
}

export interface ComparisonResult {
  resumeA: AnalysisResult;
  resumeB: AnalysisResult;
  comparisonPoints: {
    title: string;
    valA: string | number;
    valB: string | number;
    better: 'A' | 'B' | 'Equal';
  }[];
}
