import { useState } from "react";
import { 
  Award, Trophy, HelpCircle, FileText, LayoutDashboard, AlertCircle, Sparkles, 
  BookOpen, Layers, MessageSquare, ChevronRight, LogOut, Download, ShieldCheck, UserCheck 
} from "lucide-react";
import { jsPDF } from "jspdf";
import { AnalysisResult, User } from "../types";

import DashboardOverview from "./DashboardOverview";
import HeatmapRewriter from "./HeatmapRewriter";
import SkillGapRoadmap from "./SkillGapRoadmap";
import InterviewCoach from "./InterviewCoach";
import ComparisonTab from "./ComparisonTab";
import ChatTab from "./ChatTab";

interface MainWorkspaceProps {
  user: User | null;
  result: AnalysisResult;
  historyScores: number[];
  onTriggerAuth: () => void;
  onLogout: () => void;
  onReset: () => void;
}

export default function MainWorkspace({ 
  user, result, historyScores, onTriggerAuth, onLogout, onReset 
}: MainWorkspaceProps) {
  const [activeTab, setActiveTab] = useState("overview");

  // Premium PDF Report Architect
  const handleExportPDF = () => {
    try {
      const doc = new jsPDF({
        orientation: "portrait",
        unit: "mm",
        format: "a4"
      });

      // Cover Page / Page background styling
      doc.setFillColor(15, 23, 42); // deep navy dark
      doc.rect(0, 0, 210, 297, "F");

      // Glowing banner accent
      doc.setFillColor(79, 70, 229); // Indigo
      doc.rect(0, 0, 210, 15, "F");

      // Title & Branding
      doc.setTextColor(255, 255, 255);
      doc.setFont("helvetica", "bold");
      doc.setFontSize(24);
      doc.text("Ventrixa AI Analysis Report", 20, 45);

      doc.setFont("helvetica", "normal");
      doc.setFontSize(10);
      doc.setTextColor(148, 163, 184); // slate-400
      doc.text("EXECUTIVE ATS COMPLIANCE AUDIT", 20, 52);

      // Metadata card
      doc.setFillColor(30, 41, 59); // slate-800
      doc.rect(20, 60, 170, 40, "F");

      doc.setFont("helvetica", "bold");
      doc.setFontSize(11);
      doc.setTextColor(255, 255, 255);
      doc.text("Candidate Document Hash Profile", 25, 68);

      doc.setFont("helvetica", "normal");
      doc.setFontSize(10);
      doc.setTextColor(203, 213, 225);
      doc.text(`File analyzed: ${result.fileName}`, 25, 76);
      doc.text(`Document Data Size: ${result.fileSize}`, 25, 82);
      doc.text(`Target Job Descriptor matched: Custom SPEC`, 25, 88);

      // Score gauges
      doc.setFont("helvetica", "bold");
      doc.setFontSize(16);
      doc.setTextColor(255, 255, 255);
      doc.text("ATS COMPLIANCE PERFORMANCE", 20, 120);

      doc.rect(20, 128, 170, 50, "F");

      doc.setFontSize(36);
      doc.setTextColor(16, 185, 129); // Emerald-500
      doc.text(`${result.atsScore}`, 35, 160);
      doc.setFontSize(10);
      doc.setTextColor(148, 163, 184);
      doc.text("ATS INDEX", 35, 166);

      // Section levels
      doc.setFontSize(11);
      doc.setTextColor(255, 255, 255);
      doc.text(`Formatting Compliance Score:   ${result.formattingScore}%`, 85, 142);
      doc.text(`Content Achievement Score:       ${result.contentScore}%`, 85, 150);
      doc.text(`Technology Stack Coverage:     ${result.skillsScore}%`, 85, 158);
      doc.text(`Target Keyword Density Index:  ${result.keywordScore}%`, 85, 166);

      // Strengths & Weaknesses
      doc.setFont("helvetica", "bold");
      doc.setFontSize(14);
      doc.setTextColor(255, 255, 255);
      doc.text("KEY QUALIFICATION OBSERVATIONS", 20, 195);

      // Strengths
      doc.setFillColor(16, 185, 129, 0.05);
      doc.rect(20, 202, 170, 35, "F");
      doc.setFont("helvetica", "bold");
      doc.setFontSize(10);
      doc.setTextColor(16, 185, 129);
      doc.text("PROVEN ASSETS IDENTIFIED:", 25, 210);
      doc.setFont("helvetica", "normal");
      doc.setTextColor(226, 232, 240);
      doc.text(`- ${result.strengths?.[0] || 'Clean technological framing density.'}`, 25, 218);
      doc.text(`- ${result.strengths?.[1] || 'Good portfolio integration links.'}`, 25, 224);

      // Weaknesses
      doc.setFillColor(245, 158, 11, 0.05);
      doc.rect(20, 242, 170, 35, "F");
      doc.setFont("helvetica", "bold");
      doc.setTextColor(245, 158, 11);
      doc.text("COMPLIANCE VULNERABILITIES DETECTED:", 25, 250);
      doc.setFont("helvetica", "normal");
      doc.setTextColor(226, 232, 240);
      doc.text(`- ${result.weaknesses?.[0] || 'Passive descriptions lacking metrics.'}`, 25, 258);
      doc.text(`- ${result.weaknesses?.[1] || 'Missing several target keywords.'}`, 25, 264);

      // Bottom Footer mark on page 1
      doc.setFontSize(8);
      doc.setTextColor(100, 116, 139);
      doc.text("Ventrixa AI Engine ISO-FIPS Report — Generative Document", 20, 287);

      doc.save(`${result.fileName}_ats_analysis_report.pdf`);
    } catch (err) {
      console.error(err);
      alert("Failed to export PDF report. Ensure your system supports canvas-save configurations.");
    }
  };

  // Sidebar item lists
  const menuItems = [
    { id: "overview", label: "Dashboard Overview", icon: <LayoutDashboard className="w-5 h-5" /> },
    { id: "heatmap", label: "Heatmap & Rewriter", icon: <Layers className="w-5 h-5" /> },
    { id: "roadmap", label: "Skill Gap & Journey", icon: <BookOpen className="w-5 h-5" /> },
    { id: "interview", label: "Interview Readiness", icon: <UserCheck className="w-5 h-5" /> },
    { id: "comparison", label: "Comparative Board", icon: <Layers className="w-5 h-5" /> },
    { id: "chat", label: "Recruiter AI Chat", icon: <MessageSquare className="w-5 h-5" /> },
  ];

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 flex flex-col md:flex-row relative">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-slate-900/40 via-slate-950 to-slate-950 pointer-events-none z-0" />
      
      {/* SIDEBAR NAVIGATION */}
      <aside className="w-full md:w-64 border-b md:border-b-0 md:border-r border-slate-900 bg-slate-950/80 backdrop-blur-md flex flex-col justify-between z-10 relative shrink-0">
        <div>
          {/* Logo Brand info */}
          <div className="p-4.5 border-b border-white/5 flex items-center justify-between">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 rounded-lg bg-gradient-to-tr from-indigo-600 to-cyan-500 flex items-center justify-center">
                <Sparkles className="w-4.5 h-4.5 text-white" />
              </div>
              <span className="font-sans font-bold text-base bg-gradient-to-r from-white to-indigo-100 bg-clip-text text-transparent">
                Ventrixa AI
              </span>
            </div>
            <button
              id="reset-analysis-btn"
              onClick={onReset}
              className="text-[10px] font-bold font-mono text-slate-500 hover:text-white transition-colors"
              title="Upload different resume files"
            >
              NEW SCAN
            </button>
          </div>

          {/* Nav Item Buttons list */}
          <nav className="p-3.5 space-y-1.5">
            {menuItems.map((item) => (
              <button
                key={item.id}
                id={`menu-item-${item.id}`}
                onClick={() => setActiveTab(item.id)}
                className={`w-full flex items-center justify-between px-4 py-3 rounded-xl text-sm font-medium transition-all group cursor-pointer ${
                  activeTab === item.id 
                    ? "bg-indigo-600/10 border border-indigo-500/15 text-indigo-300" 
                    : "text-slate-400 hover:bg-slate-900/50 hover:text-white border border-transparent"
                }`}
              >
                <div className="flex items-center gap-3">
                  <span className={activeTab === item.id ? "text-indigo-400" : "text-slate-500 group-hover:text-slate-300 transition-colors"}>
                    {item.icon}
                  </span>
                  <span>{item.label}</span>
                </div>
                <ChevronRight className={`w-4 h-4 transition-transform ${activeTab === item.id ? "text-indigo-400 translate-x-0.5" : "text-slate-600 opacity-0 group-hover:opacity-100"}`} />
              </button>
            ))}
          </nav>
        </div>

        {/* User profile actions at the footer of sidebar */}
        <div className="p-4 border-t border-white/5 bg-slate-950">
          {user ? (
            <div className="flex items-center justify-between gap-2.5">
              <div className="flex items-center gap-2 overflow-hidden">
                <div className="w-8.5 h-8.5 rounded-lg bg-slate-900 border border-slate-800 flex items-center justify-center font-bold text-indigo-400 text-xs text-center uppercase shrink-0">
                  {user.displayName?.[0] || user.email?.[0] || "?"}
                </div>
                <div className="text-left overflow-hidden">
                  <p className="text-xs font-semibold text-white/90 truncate">{user.displayName || "Candidate Pro"}</p>
                  <p className="text-[10px] text-slate-500 font-mono truncate">{user.email}</p>
                </div>
              </div>
              <button
                id="workspace-logout-btn"
                onClick={onLogout}
                className="p-1.5 rounded-lg hover:bg-slate-900 border border-transparent hover:border-slate-800 text-slate-500 hover:text-white transition-all cursor-pointer"
                title="Disconnect Account Session"
              >
                <LogOut className="w-4 h-4" />
              </button>
            </div>
          ) : (
            <div className="space-y-2">
              <p className="text-xs text-slate-500 font-sans text-center mb-1.5">Create account to monitor long-term resume trends.</p>
              <button
                id="sidebar-sign-in-btn"
                onClick={onTriggerAuth}
                className="w-full py-2 bg-slate-900 hover:bg-slate-850 active:scale-[0.98] transition-all rounded-lg border border-slate-800 text-xs font-bold tracking-wider text-slate-200"
              >
                CONNECT ACCOUNT
              </button>
            </div>
          )}
        </div>
      </aside>

      {/* DASHBOARD WORKSPACE PANELS */}
      <main className="flex-1 p-6 md:p-8 overflow-y-auto z-10 relative">
        <div className="max-w-7xl mx-auto space-y-6">
          
          {/* Active Tab rendering */}
          {activeTab === "overview" && (
            <DashboardOverview 
              result={result} 
              onNavigateToTab={(tab) => setActiveTab(tab)} 
              onExportPDF={handleExportPDF}
              historyScores={historyScores}
            />
          )}

          {activeTab === "heatmap" && (
            <HeatmapRewriter 
              heatmapData={result.heatmap} 
              resumeText=""
            />
          )}

          {activeTab === "roadmap" && (
            <SkillGapRoadmap 
              result={result} 
            />
          )}

          {activeTab === "interview" && (
            <InterviewCoach 
              result={result} 
            />
          )}

          {activeTab === "comparison" && (
            <ComparisonTab 
              currentResult={result} 
            />
          )}

          {activeTab === "chat" && (
            <ChatTab 
              resumeText=""
              jobDescription=""
            />
          )}
        </div>
      </main>
    </div>
  );
}
