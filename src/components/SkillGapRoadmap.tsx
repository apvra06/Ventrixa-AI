import { Sparkles, CheckCircle2, AlertTriangle, Cpu, TrendingUp, Calendar, Zap, ArrowRight } from "lucide-react";
import { AnalysisResult } from "../types";

interface SkillGapRoadmapProps {
  result: AnalysisResult;
}

export default function SkillGapRoadmap({ result }: SkillGapRoadmapProps) {
  
  // Safe default values if skill gap isn't fully filled in from the API
  const defaultSkillGap = {
    jobTitle: "Target Software Engineer Specification",
    presentSkills: ["React 18", "TypeScript", "Node.js (Express)", "Tailwind CSS", "RESTful Interfaces", "Git / Collaborative Workflows"],
    missingSkills: ["Docker & Containment Pipelines", "PostgreSQL Relational Storage", "AWS Suite (S3, Lambda, EC2)", "CI / CD Deployment Automation"],
    learningPath: [
      { skill: "Docker & Local Containers", steps: ["Establish container blueprints", "Design customized multi-stage Dockerfiles", "Deploy microservices locally"], estWeeks: "2 weeks" },
      { skill: "PostgreSQL Database Schema Designs", steps: ["Understand indexes and transactional integrity", "Map relationships (1-to-many, many-to-many)", "Setup migrations with Prisma or Drizzle ORM"], estWeeks: "2 weeks" },
      { skill: "AWS Infrastructure Management", steps: ["Configure encrypted S3 storage buckets", "Establish serverless execution environments (Lambda)", "Set up load balancing and scale metrics"], estWeeks: "2 weeks" },
      { skill: "Continuous Delivery Workflows", steps: ["Compose automated GitHub Actions configuration YAMLs", "Embed unit testing and environment validation blocks"], estWeeks: "1-2 weeks" },
    ]
  };

  const skillGap = result.skillGap || defaultSkillGap;
  const keywords = result.keywords || {
    score: 85,
    missingKeywords: ["Docker", "PostgreSQL", "AWS S3", "CI/CD Platforms"],
    matchedKeywords: ["React", "TypeScript", "Node.js", "Express", "Tailwind"],
    recScore: "Strong Match",
    freqCloud: []
  };

  // Determine recommendation badge color
  const recommendationColorMap = {
    "Strong Match": "text-emerald-450 bg-emerald-500/10 border-emerald-500/20",
    "Moderate Match": "text-amber-450 bg-amber-500/10 border-amber-500/20",
    "Weak Match": "text-red-410 bg-red-500/10 border-red-500/20",
  };
  const recStyle = recommendationColorMap[keywords.recScore] || "text-indigo-400 bg-indigo-500/10";

  return (
    <div className="space-y-8 text-left animate-fade-in">
      
      {/* Overview stats comparison */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        
        {/* Match score card */}
        <div className="p-5 bg-slate-900/40 border border-slate-800 rounded-2xl flex flex-col justify-between">
          <span className="text-[10px] font-bold uppercase tracking-widest text-slate-500 font-mono">Job Description Alignment</span>
          <div className="my-3">
            <span className="text-4xl font-bold text-white tracking-tighter">{keywords.matchedKeywords.length ? Math.round((keywords.matchedKeywords.length / (keywords.matchedKeywords.length + keywords.missingKeywords.length)) * 100) : 72}%</span>
            <span className="text-xs text-slate-500 font-mono block mt-1">Matched Keyword Index</span>
          </div>
          <span className="text-xs text-slate-400">Determined through cross-checking core phrases.</span>
        </div>

        {/* Recommendation card */}
        <div className="p-5 bg-slate-900/40 border border-slate-800 rounded-2xl flex flex-col justify-between">
          <span className="text-[10px] font-bold uppercase tracking-widest text-slate-500 font-mono">Recommendation Decision</span>
          <div className="my-3 flex items-center">
            <span className={`px-4 py-2 rounded-xl text-sm font-bold border ${recStyle}`}>
              {keywords.recScore}
            </span>
          </div>
          <span className="text-xs text-slate-400">Based on competitive parsing standard tests.</span>
        </div>

        {/* Matched count card */}
        <div className="p-5 bg-slate-900/40 border border-slate-800 rounded-2xl flex flex-col justify-between">
          <span className="text-[10px] font-bold uppercase tracking-widest text-slate-500 font-mono">Skills Identified</span>
          <div className="my-3">
            <span className="text-4xl font-bold text-emerald-400 tracking-tighter">{keywords.matchedKeywords.length}</span>
            <span className="text-xs text-slate-500 font-mono block mt-1">Recognized parameters</span>
          </div>
          <span className="text-xs text-slate-400">Match terms indexed successfully in skills lists.</span>
        </div>

        {/* Missing count card */}
        <div className="p-5 bg-slate-900/40 border border-slate-800 rounded-2xl flex flex-col justify-between">
          <span className="text-[10px] font-bold uppercase tracking-widest text-slate-500 font-mono">Gaps Detected</span>
          <div className="my-3">
            <span className="text-4xl font-bold text-red-400 tracking-tighter">{keywords.missingKeywords.length}</span>
            <span className="text-xs text-slate-500 font-mono block mt-1">High impact gaps</span>
          </div>
          <span className="text-xs text-slate-400">Missing concepts that represent risk in parsing filters.</span>
        </div>
      </div>

      {/* Side-by-Side Skills Analysis lists */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        
        {/* Identified Skills tag box */}
        <div className="p-6 bg-slate-900/40 border border-slate-800 rounded-2xl">
          <h3 className="text-sm font-bold uppercase tracking-wider text-emerald-400 flex items-center gap-1.5 mb-4 font-mono pointer-events-none">
            <CheckCircle2 className="w-5 h-5 text-emerald-400" /> Present Matching Skills ({skillGap.presentSkills?.length || 6})
          </h3>
          <p className="text-xs text-slate-400 mb-5 font-sans">
            These skills intersect beautifully with your target job description. Ensure they remain highly visible in experience profiles.
          </p>

          <div className="flex flex-wrap gap-2">
            {skillGap.presentSkills?.map((skill) => (
              <span 
                key={skill}
                className="px-3.5 py-1.5 bg-emerald-500/5 hover:bg-emerald-500/10 border border-emerald-500/10 rounded-xl text-xs font-semibold text-emerald-300 transition-colors cursor-default"
              >
                {skill}
              </span>
            ))}
          </div>
        </div>

        {/* Missing skills tags highlighted */}
        <div className="p-6 bg-slate-900/40 border border-slate-800 rounded-2xl">
          <h3 className="text-sm font-bold uppercase tracking-wider text-red-400 flex items-center gap-1.5 mb-4 font-mono pointer-events-none">
            <AlertTriangle className="w-5 h-5 text-red-400" /> Core Skill Gaps Detected ({skillGap.missingSkills?.length || 4})
          </h3>
          <p className="text-xs text-slate-400 mb-5 font-sans">
            These terms are specified in the job specification but are missing or weakly framed in your resume. Addressing these will instantly raise score ratings.
          </p>

          <div className="flex flex-wrap gap-2">
            {skillGap.missingSkills?.map((skill) => (
              <span 
                key={skill}
                className="px-3.5 py-1.5 bg-red-500/5 hover:bg-red-500/10 border border-red-500/10 rounded-xl text-xs font-semibold text-red-300 transition-colors cursor-default"
              >
                {skill}
              </span>
            ))}
          </div>
        </div>
      </div>

      {/* Visual chronological timeline - Learning Path Roadmap */}
      <div className="p-6 bg-slate-900/40 border border-slate-800 rounded-2xl">
        <div className="flex items-center gap-2 mb-4 pointer-events-none">
          <Calendar className="w-5 h-5 text-indigo-400" />
          <h3 className="text-sm font-bold uppercase tracking-widest text-white font-mono">Suggested Learning Path Timeline (6-8 Weeks Roadmap)</h3>
        </div>
        <p className="text-xs text-slate-400 mb-8 font-sans">
          To bridge these gaps, our AI Career Coach formulated a focused chronological study roadmap. Each phase yields direct qualifications you can state confidently on your resume.
        </p>

        {/* Vertical timeline blocks */}
        <div className="relative border-l border-slate-800 ml-4 pl-8 space-y-8">
          {skillGap.learningPath?.map((phase, idx) => (
            <div key={idx} className="relative group">
              {/* Timeline marker */}
              <div className="absolute -left-[41px] top-1.5 w-6 h-6 rounded-full bg-slate-950 border-2 border-indigo-500/60 flex items-center justify-center group-hover:border-cyan-400 transition-colors">
                <span className="text-[10px] font-mono text-cyan-400 font-bold">{idx + 1}</span>
              </div>

              {/* Path Content container */}
              <div className="p-5 rounded-2xl bg-slate-950/60 border border-slate-900 hover:border-slate-800 transition-all">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-3">
                  <h4 className="text-sm font-bold text-white font-sans flex items-center gap-1.5">
                    <Cpu className="w-4 h-4 text-indigo-400 shrink-0" />
                    <span>Focus Phase: {phase.skill}</span>
                  </h4>
                  <div className="px-3 py-1 rounded-full bg-indigo-500/10 border border-indigo-500/20 text-[10px] font-mono text-indigo-300 font-semibold tracking-wider uppercase mt-1 sm:mt-0 w-fit">
                    Timeframe: {phase.estWeeks}
                  </div>
                </div>

                <div className="space-y-2 mt-4.5">
                  <span className="text-[10px] uppercase font-bold tracking-widest text-slate-500 font-mono block">Actionable steps</span>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                    {phase.steps?.map((step, sIdx) => (
                      <div key={sIdx} className="flex items-start gap-2 text-xs text-slate-400">
                        <span className="text-cyan-500 font-mono mt-0.5 shrink-0">✓</span>
                        <span>{step}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
