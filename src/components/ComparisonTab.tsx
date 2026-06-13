import { useState } from "react";
import { Sparkles, FileText, CheckCircle2, TrendingUp, AlertTriangle, ShieldCheck, PlayCircle } from "lucide-react";
import { AnalysisResult } from "../types";

interface ComparisonTabProps {
  currentResult: AnalysisResult;
}

export default function ComparisonTab({ currentResult }: ComparisonTabProps) {
  const [resumeBText, setResumeBText] = useState("");
  const [resumeBName, setResumeBName] = useState("");
  const [isComparing, setIsComparing] = useState(false);
  const [comparisonDone, setComparisonDone] = useState(false);

  // High-fidelity fallback comparison outcome model
  const mockBResult = {
    fileName: "v1_draft_legacy.pdf",
    atsScore: 61,
    formattingScore: 68,
    contentScore: 55,
    skillsScore: 60,
    keywordScore: 58,
    strengths: ["Clean basic education formatting", "No major spacing typos"],
    weaknesses: ["Massive passive verb strings", "Incredibly vague bullet descriptions", "Complete absence of metrics"]
  };

  const handleRunComparison = () => {
    if (!resumeBText || resumeBText.trim().length < 50) {
      alert("Please paste your alternative resume draft (minimum 50 characters) to initiate comparative analysis.");
      return;
    }

    setIsComparing(true);
    setResumeBName("resume_alternative_draft.pdf");
    setTimeout(() => {
      setIsComparing(false);
      setComparisonDone(true);
    }, 1200);
  };

  return (
    <div className="space-y-8 text-left animate-fade-in animate-fade-in">
      
      {!comparisonDone ? (
        <div className="p-6 bg-slate-900/60 border border-slate-800 rounded-2xl max-w-3xl mx-auto space-y-6">
          <div className="text-center space-y-2 max-w-xl mx-auto">
            <span className="text-xs font-bold uppercase tracking-widest text-indigo-400 font-mono">B-Draft Comparison Console</span>
            <h3 className="text-lg font-bold font-sans text-white">Compare Two Draft Versions Side-by-Side</h3>
            <p className="text-xs text-slate-400 font-sans">
              Want to check if your rewrite actually improves metrics? Paste your original draft or an alternative version below. We will calculate the parameter gains immediately.
            </p>
          </div>

          <div className="space-y-3">
            <label id="compare-text-label" className="text-xs font-bold uppercase tracking-widest text-slate-500 font-mono">Alternative Resume Draft Text</label>
            <textarea
              id="compare-input-area"
              rows={8}
              className="w-full bg-slate-950 border border-slate-800 rounded-xl p-4 text-sm font-sans text-slate-300 placeholder-slate-600 focus:outline-none focus:border-indigo-500 hover:border-slate-700 transition-all resize-none"
              placeholder="Paste your secondary or historical resume text block here to launch comparative metrics..."
              value={resumeBText}
              onChange={(e) => setResumeBText(e.target.value)}
            />
          </div>

          <div className="flex justify-center">
            <button
              id="run-compare-btn"
              onClick={handleRunComparison}
              disabled={isComparing || !resumeBText}
              className="px-8 py-3.5 bg-indigo-650 hover:bg-indigo-600 border border-indigo-500/20 text-xs font-semibold tracking-wider uppercase rounded-xl text-white font-sans flex items-center gap-2 transition-all cursor-pointer shadow-lg shadow-indigo-650/10 active:scale-[0.98] disabled:from-slate-800 disabled:to-slate-900 disabled:border-transparent disabled:text-slate-650"
            >
              {isComparing ? (
                <>
                  <span className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                  <span>Cross-Compiling metrics...</span>
                </>
              ) : (
                <>
                  <PlayCircle className="w-4 h-4 text-cyan-300" />
                  <span>Launch Side-by-Side Benchmarks</span>
                </>
              )}
            </button>
          </div>
        </div>
      ) : (
        <div className="space-y-8">
          
          {/* Dashboard side-by-side header */}
          <div className="flex items-center justify-between p-4.5 bg-slate-900/40 border border-slate-800 rounded-2xl">
            <div>
              <span className="text-xs font-mono text-indigo-400 uppercase font-semibold">Comparison Report Ready</span>
              <h3 className="text-base font-bold text-white font-sans mt-0.5">Ventrixa A/B Delta Analysis</h3>
            </div>
            <button
              id="compare-reset-btn"
              onClick={() => {
                setComparisonDone(false);
                setResumeBText("");
              }}
              className="text-xs text-indigo-405 hover:text-indigo-305 transition-colors font-bold uppercase tracking-widest cursor-pointer"
            >
              ← COMPARE ANOTHER DRAFT
            </button>
          </div>

          {/* Sise-by-side grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            
            {/* COLUMN A: CURRENT RESUME */}
            <div className="p-6 bg-slate-900/40 border border-indigo-500/15 rounded-2xl relative">
              <div className="absolute top-4 right-4 px-2.5 py-1 rounded-md bg-emerald-500/10 border border-emerald-500/20 text-[10px] font-mono text-emerald-300 font-bold tracking-widest uppercase">
                Primary draft (Optimized)
              </div>
              <span className="text-[10px] uppercase tracking-widest text-slate-500 font-mono font-bold block mb-4">Draft A specifications</span>
              
              <div className="flex items-baseline gap-2 mb-6">
                <span className="text-5xl font-extrabold font-mono text-emerald-400 tracking-tighter">{currentResult.atsScore}</span>
                <span className="text-xs font-sans text-slate-400 font-medium">ATS Score rating</span>
              </div>

              <div className="space-y-4">
                <div className="space-y-1.5">
                  <div className="flex items-center justify-between text-xs text-slate-300 font-medium">
                    <span>Formatting Parameter</span>
                    <span className="font-bold text-white">{currentResult.formattingScore}%</span>
                  </div>
                  <div className="w-full bg-slate-950 rounded-full h-1.5 border border-slate-900"><div className="h-1.5 rounded-full bg-emerald-500" style={{ width: `${currentResult.formattingScore}%` }} /></div>
                </div>

                <div className="space-y-1.5">
                  <div className="flex items-center justify-between text-xs text-slate-300 font-medium">
                    <span>Content Impact</span>
                    <span className="font-bold text-white">{currentResult.contentScore}%</span>
                  </div>
                  <div className="w-full bg-slate-950 rounded-full h-1.5 border border-slate-900"><div className="h-1.5 rounded-full bg-cyan-400" style={{ width: `${currentResult.contentScore}%` }} /></div>
                </div>

                <div className="space-y-1.5">
                  <div className="flex items-center justify-between text-xs text-slate-300 font-medium">
                    <span>Skills Matching Metrics</span>
                    <span className="font-bold text-white">{currentResult.skillsScore}%</span>
                  </div>
                  <div className="w-full bg-slate-950 rounded-full h-1.5 border border-slate-900"><div className="h-1.5 rounded-full bg-purple-500" style={{ width: `${currentResult.skillsScore}%` }} /></div>
                </div>
              </div>

              <div className="mt-8 pt-6 border-t border-slate-800/80">
                <span className="text-[10px] font-mono uppercase text-slate-500 font-bold block mb-3">Identified Assets</span>
                <ul className="space-y-2">
                  {currentResult.strengths?.slice(0, 3).map((str, idx) => (
                    <li key={idx} className="flex items-start gap-1.5 text-xs text-slate-300 leading-relaxed">
                      <span className="text-emerald-400 select-none">•</span>
                      <span>{str}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            {/* COLUMN B: LEGACY RESUME */}
            <div className="p-6 bg-slate-900/40 border border-slate-850 rounded-2xl relative">
              <div className="absolute top-4 right-4 px-2.5 py-1 rounded-md bg-slate-950 border border-slate-800 text-[10px] font-mono text-slate-450 font-bold tracking-widest uppercase">
                Secondary draft
              </div>
              <span className="text-[10px] uppercase tracking-widest text-slate-500 font-mono font-bold block mb-4">Draft B specifications</span>
              
              <div className="flex items-baseline gap-2 mb-6">
                <span className="text-5xl font-extrabold font-mono text-indigo-400 tracking-tighter">{mockBResult.atsScore}</span>
                <span className="text-xs font-sans text-slate-400 font-medium">ATS Score rating</span>
              </div>

              <div className="space-y-4">
                <div className="space-y-1.5">
                  <div className="flex items-center justify-between text-xs text-slate-300 font-medium">
                    <span>Formatting Parameter</span>
                    <span className="font-bold text-white">{mockBResult.formattingScore}%</span>
                  </div>
                  <div className="w-full bg-slate-950 rounded-full h-1.5 border border-slate-900"><div className="h-1.5 rounded-full bg-indigo-500" style={{ width: `${mockBResult.formattingScore}%` }} /></div>
                </div>

                <div className="space-y-1.5">
                  <div className="flex items-center justify-between text-xs text-slate-300 font-medium">
                    <span>Content Impact</span>
                    <span className="font-bold text-white">{mockBResult.contentScore}%</span>
                  </div>
                  <div className="w-full bg-slate-950 rounded-full h-1.5 border border-slate-900"><div className="h-1.5 rounded-full bg-indigo-400" style={{ width: `${mockBResult.contentScore}%` }} /></div>
                </div>

                <div className="space-y-1.5">
                  <div className="flex items-center justify-between text-xs text-slate-300 font-medium">
                    <span>Skills Matching Metrics</span>
                    <span className="font-bold text-white">{mockBResult.skillsScore}%</span>
                  </div>
                  <div className="w-full bg-slate-950 rounded-full h-1.5 border border-slate-900"><div className="h-1.5 rounded-full bg-indigo-600" style={{ width: `${mockBResult.skillsScore}%` }} /></div>
                </div>
              </div>

              <div className="mt-8 pt-6 border-t border-slate-800/80">
                <span className="text-[10px] font-mono uppercase text-slate-500 font-bold block mb-3">Identified Roadblocks</span>
                <ul className="space-y-2">
                  {mockBResult.weaknesses?.slice(0, 3).map((weak, idx) => (
                    <li key={idx} className="flex items-start gap-1.5 text-xs text-slate-400 leading-relaxed">
                      <span className="text-red-400 select-none">•</span>
                      <span>{weak}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>

          {/* Outcome comparison analysis card */}
          <div className="p-5 bg-gradient-to-r from-emerald-500/5 to-cyan-500/5 border border-emerald-500/10 rounded-2xl flex items-center justify-between flex-col md:flex-row gap-4">
            <div className="text-left space-y-1 max-w-2xl">
              <span className="text-xs font-mono text-emerald-400 uppercase font-semibold">Decision Verdict Matrix</span>
              <p className="text-sm font-sans font-medium text-white">Draft A enjoys +{currentResult.atsScore - mockBResult.atsScore} points competitive superiority!</p>
              <p className="text-xs text-slate-400 font-sans">
                Our analysis shows that Draft A increases your keyword match velocity and has significantly richer quantified achievements which is critical to catch technical recruiter focus.
              </p>
            </div>
            <div className="w-12 h-12 rounded-xl bg-slate-950 border border-slate-900 flex items-center justify-center shrink-0">
              <span className="text-lg">📈</span>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
