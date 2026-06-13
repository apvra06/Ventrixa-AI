import { motion } from "motion/react";
import { 
  Award, Star, Milestone, Flag, Sparkles, AlertCircle, CheckCircle, 
  ChevronRight, ArrowRight, ShieldCheck, Download, Users, TrendingUp 
} from "lucide-react";
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from "recharts";
import { AnalysisResult } from "../types";

interface DashboardOverviewProps {
  result: AnalysisResult;
  onNavigateToTab: (tab: string) => void;
  onExportPDF: () => void;
  historyScores?: number[];
}

export default function DashboardOverview({ result, onNavigateToTab, onExportPDF, historyScores = [55, 62, 70, 78] }: DashboardOverviewProps) {
  
  // Calculate gamification levels
  const currentPoints = result.atsScore * 10;
  let level = "Beginner";
  let badgeName = "Resume Starter";
  if (result.atsScore >= 90) {
    level = "ATS Master";
    badgeName = "Grandmaster";
  } else if (result.atsScore >= 80) {
    level = "Expert";
    badgeName = "Keyword Champion";
  } else if (result.atsScore >= 70) {
    level = "Intermediate";
    badgeName = "Resume Optimizer";
  }

  // Pre-formatted history for the trend line chart
  const data = historyScores.map((score, index) => ({
    attempt: `Scan ${index + 1}`,
    score: score,
  }));

  // Simple category metadata
  const categories = [
    { title: "Formatting", score: result.formattingScore, desc: "Margins, layout spacing & parsing mechanics", color: "from-indigo-500 to-indigo-600" },
    { title: "Content Impact", score: result.contentScore, desc: "Metrics, accomplishments & descriptions", color: "from-cyan-500 to-cyan-600" },
    { title: "Skills Alignment", score: result.skillsScore, desc: "Relevant technologies & certifications", color: "from-emerald-500 to-emerald-600" },
    { title: "Keyword Density", score: result.keywordScore, desc: "Industry tags matched vs missed", color: "from-purple-500 to-purple-600" },
  ];

  return (
    <div className="space-y-8 animate-fade-in">
      
      {/* Top Banner stats and actions */}
      <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4 p-6 bg-slate-900/60 border border-slate-800 rounded-2xl backdrop-blur-sm">
        <div>
          <span className="text-xs font-mono text-indigo-400 font-semibold tracking-wider uppercase">Active Analysis Platform</span>
          <h2 className="text-xl font-bold font-sans text-white mt-1 truncate max-w-lg">{result.fileName}</h2>
          <p className="text-xs text-slate-500 mt-1 font-mono">Size: {result.fileSize} | Simulated DB Hash Checked</p>
        </div>
        <div className="flex flex-wrap items-center gap-3 w-full md:w-auto">
          <button
            id="export-pdf-btn"
            onClick={onExportPDF}
            className="flex items-center gap-2 px-5 py-2.5 bg-slate-950 border border-slate-800 hover:border-slate-755 hover:bg-slate-900 transition-all rounded-xl text-xs font-semibold tracking-wider text-slate-200 hover:text-white cursor-pointer"
          >
            <Download className="w-4 h-4 text-cyan-400" />
            <span>EXPORT PDF REPORT</span>
          </button>

          <button
            id="quick-rewriter-btn"
            onClick={() => onNavigateToTab("heatmap")}
            className="flex items-center gap-1.5 px-5 py-2.5 bg-indigo-600 hover:bg-indigo-500 transition-all rounded-xl text-xs font-semibold tracking-wider text-white shadow-lg shadow-indigo-600/15 cursor-pointer"
          >
            <span>OPTIMIZE BULLET POINTS</span>
            <ArrowRight className="w-3.5 h-3.5 text-indigo-200" />
          </button>
        </div>
      </div>

      {/* Main Score & Gamification Panel */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        
        {/* Animated Circle Meter Card */}
        <div className="md:col-span-1 p-6 bg-slate-900/40 border border-slate-800 rounded-2xl flex flex-col items-center justify-center text-center relative overflow-hidden h-80">
          <div className="absolute top-0 right-0 w-24 h-24 bg-indigo-600/5 rounded-full blur-xl" />
          
          <span className="text-xs font-bold uppercase tracking-widest text-slate-500 mb-4 font-mono">ATS Compliance Score</span>

          {/* Large SVG ring */}
          <div className="relative w-36 h-36 flex items-center justify-center">
            <svg className="w-full h-full transform -rotate-90">
              <circle
                cx="72"
                cy="72"
                r="64"
                className="stroke-slate-800"
                strokeWidth="8"
                fill="transparent"
              />
              <circle
                cx="72"
                cy="72"
                r="64"
                className="stroke-indigo-500"
                strokeWidth="10"
                strokeDasharray={`${2 * Math.PI * 64}`}
                strokeDashoffset={`${2 * Math.PI * 64 * (1 - result.atsScore / 100)}`}
                strokeLinecap="round"
                fill="transparent"
              />
            </svg>
            <div className="absolute flex flex-col items-center justify-center">
              <span className="text-4xl font-bold font-mono tracking-tighter text-white">{result.atsScore}</span>
              <span className="text-[10px] uppercase font-bold tracking-wider text-slate-500 mt-1">out of 100</span>
            </div>
          </div>

          <div className="mt-5 text-xs text-slate-400 font-sans leading-relaxed">
            {result.atsScore >= 80 
              ? "Strong profile. You surpass standard corporate recruitment screening filters." 
              : "Moderate rank. Critical adjustments are needed to bypass competitive resumes."}
          </div>
        </div>

        {/* Gamification Level & Badges */}
        <div className="md:col-span-1 p-6 bg-slate-900/40 border border-slate-800 rounded-2xl flex flex-col justify-between h-80">
          <div>
            <div className="flex items-center justify-between pointer-events-none">
              <span className="text-xs font-bold uppercase tracking-widest text-slate-500 font-mono">Developer Gamification</span>
              <Award className="w-5 h-5 text-amber-500" />
            </div>

            <div className="mt-4 flex items-baseline gap-2">
              <span className="text-3xl font-bold text-white tracking-tight">{level}</span>
              <span className="text-xs text-slate-500 font-mono uppercase font-semibold">Rank</span>
            </div>

            <div className="mt-3 flex items-center gap-2">
              <div className="px-2.5 py-1 rounded-md bg-indigo-500/10 border border-indigo-500/20 text-[10px] font-mono text-indigo-300 uppercase tracking-widest flex items-center gap-1">
                <Star className="w-3 h-3 fill-indigo-400 text-indigo-400" /> {badgeName} Badge
              </div>
              <span className="text-xs text-slate-400 font-sans font-medium">{currentPoints} / 1000 XP</span>
            </div>

            {/* Achievement progression bar */}
            <div className="w-full bg-slate-950 rounded-full h-2 mt-5 overflow-hidden border border-slate-800">
              <div className="bg-indigo-600 h-2 rounded-full transition-all duration-300" style={{ width: `${(currentPoints / 1000) * 100}%` }} />
            </div>
          </div>

          <div className="pt-4 border-t border-slate-800/60">
            <h4 className="text-xs font-semibold uppercase tracking-widest text-slate-500 font-mono mb-2">My Achievement unlocks</h4>
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 rounded-lg bg-slate-950 border border-slate-800 flex items-center justify-center" title="ATS Master Badge">
                <span className="text-sm">💎</span>
              </div>
              <div className="w-8 h-8 rounded-lg bg-slate-950 border border-slate-800 flex items-center justify-center" title="Keyword Overlord">
                <span className="text-sm">🚀</span>
              </div>
              <div className="w-8 h-8 rounded-lg bg-slate-950 border border-slate-800 flex items-center justify-center" title="Interview Hero">
                <span className="text-sm">🗣️</span>
              </div>
              <div className="w-8 h-8 rounded-lg bg-slate-950 border border-slate-800 flex items-center justify-center opacity-40 filter grayscale" title="Score Maxer Unlock">
                <span className="text-sm">👑</span>
              </div>
            </div>
          </div>
        </div>

        {/* AI Recruiter Simulation Score */}
        <div className="md:col-span-1 p-6 bg-slate-900/40 border border-slate-800 rounded-2xl flex flex-col justify-between h-80">
          <div>
            <div className="flex items-center justify-between pointer-events-none">
              <span className="text-xs font-bold uppercase tracking-widest text-slate-500 font-mono">Recruiter Simulator</span>
              <Users className="w-5 h-5 text-cyan-400 animate-pulse" />
            </div>

            <div className="mt-5 grid grid-cols-2 gap-4">
              <div className="bg-slate-950 p-3 rounded-xl border border-slate-800 text-left">
                <span className="text-[10px] text-slate-500 font-mono uppercase">First Impression</span>
                <p className="text-lg font-bold text-white font-mono mt-1">{result.recruiterSimulator?.firstImpression || 80}%</p>
              </div>
              <div className="bg-slate-950 p-3 rounded-xl border border-slate-800 text-left">
                <span className="text-[10px] text-slate-500 font-mono uppercase">Shortlist Rate</span>
                <p className="text-lg font-bold text-emerald-400 font-mono mt-1">{result.recruiterSimulator?.shortlistLikelihood || 75}%</p>
              </div>
            </div>
          </div>

          <div className="pt-4 border-t border-slate-800/60">
            <span className="text-[10px] font-mono text-slate-500 uppercase font-semibold">Simulated Feedback Report</span>
            <p className="text-xs text-slate-400 font-sans leading-relaxed mt-1 scrollbar-thin line-clamp-3">
              {result.recruiterSimulator?.feedback || "Resume quickly highlights modern technologies, but would perform much stronger if bullet points began with action verbs."}
            </p>
          </div>
        </div>
      </div>

      {/* Progress trend & Category scores */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        
        {/* Trend line tracker */}
        <div className="lg:col-span-2 p-6 bg-slate-900/40 border border-slate-800 rounded-2xl h-80 flex flex-col justify-between">
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center gap-1.5 pointer-events-none">
              <TrendingUp className="w-5 h-5 text-indigo-400" />
              <span className="text-xs font-bold uppercase tracking-widest text-slate-400 font-mono">History Progress Tracker</span>
            </div>
            <span className="text-xs text-emerald-400 font-mono font-semibold uppercase">+{historyScores[historyScores.length - 1] - historyScores[0]}% Cumulative Increase</span>
          </div>

          <div className="flex-1 min-h-[180px] w-full">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={data} margin={{ top: 10, right: 10, left: -25, bottom: 0 }}>
                <defs>
                  <linearGradient id="colorScore" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#4f46e5" stopOpacity={0.25}/>
                    <stop offset="95%" stopColor="#4f46e5" stopOpacity={0.0}/>
                  </linearGradient>
                </defs>
                <CartesianGrid stroke="#1e293b" strokeDasharray="3 3" />
                <XAxis dataKey="attempt" stroke="#64748b" fontSize={10} fontFamily="monospace" />
                <YAxis stroke="#64748b" fontSize={10} fontFamily="monospace" domain={[40, 100]} />
                <Tooltip 
                  contentStyle={{ backgroundColor: "#0f172a", borderColor: "#1e293b", color: "#f8fafc", borderRadius: "12px", fontSize: "12px" }}
                />
                <Area type="monotone" dataKey="score" stroke="#6366f1" strokeWidth={2} fillOpacity={1} fill="url(#colorScore)" />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Category lists */}
        <div className="lg:col-span-1 p-6 bg-slate-900/40 border border-slate-800 rounded-2xl h-80 flex flex-col justify-between">
          <span className="text-xs font-bold uppercase tracking-widest text-slate-500 font-mono mb-3 block">Compliance Breakdown</span>
          
          <div className="space-y-4 flex-1">
            {categories.map((cat) => (
              <div key={cat.title} className="space-y-1.5">
                <div className="flex items-center justify-between text-xs">
                  <span className="font-semibold text-white/90">{cat.title}</span>
                  <span className="font-mono text-indigo-400 font-bold">{cat.score}%</span>
                </div>
                <div className="w-full bg-slate-950 rounded-full h-1.5 overflow-hidden border border-slate-800">
                  <div className={`h-1.5 rounded-full bg-gradient-to-r ${cat.color}`} style={{ width: `${cat.score}%` }} />
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Main feedback panels */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 text-left">
        
        {/* Strengths Card */}
        <div className="p-6 bg-slate-900/40 border border-slate-800 rounded-2xl">
          <h3 className="text-sm font-bold uppercase tracking-wider text-emerald-400 flex items-center gap-1.5 mb-4 font-mono pointer-events-none">
            <CheckCircle className="w-4 h-4 text-emerald-400" /> Key Strengths
          </h3>
          <ul className="space-y-3">
            {result.strengths?.map((str, index) => (
              <li key={index} className="flex items-start gap-2 text-sm text-slate-300">
                <span className="text-emerald-500 font-mono shrink-0 mt-0.5">•</span>
                <span>{str}</span>
              </li>
            ))}
          </ul>
        </div>

        {/* Weaknesses Card */}
        <div className="p-6 bg-slate-900/40 border border-slate-800 rounded-2xl">
          <h3 className="text-sm font-bold uppercase tracking-wider text-amber-500 flex items-center gap-1.5 mb-4 font-mono pointer-events-none">
            <AlertCircle className="w-4 h-4 text-amber-400" /> Critical Weaknesses
          </h3>
          <ul className="space-y-3">
            {result.weaknesses?.map((weak, index) => (
              <li key={index} className="flex items-start gap-2 text-sm text-slate-300">
                <span className="text-amber-500 font-mono shrink-0 mt-0.5">•</span>
                <span>{weak}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
}
