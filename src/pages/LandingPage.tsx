import { motion } from "motion/react";
import { 
  Sparkles, CheckCircle, FileText, BarChart3, 
  BrainCircuit, ArrowRight, ShieldCheck, Cpu, 
  TrendingUp, Award, UserCheck, MessageSquare 
} from "lucide-react";

interface LandingPageProps {
  onStart: () => void;
  onViewDemo: () => void;
}

export default function LandingPage({ onStart, onViewDemo }: LandingPageProps) {
  return (
    <div className="relative min-h-screen bg-slate-950 overflow-hidden text-white flex flex-col justify-between">
      {/* Immersive Animated Gradient Background */}
      <div className="absolute inset-0 z-0">
        <div className="absolute top-1/4 left-1/4 w-[350px] sm:w-[500px] h-[350px] sm:h-[500px] bg-indigo-600/10 rounded-full blur-[100px] animate-pulse" />
        <div className="absolute bottom-1/4 right-1/4 w-[250px] sm:w-[400px] h-[250px] sm:h-[400px] bg-cyan-500/10 rounded-full blur-[90px] animate-pulse delay-700" />
        {/* Particle Overlay */}
        <div className="absolute inset-0 opacity-[0.03] bg-[radial-gradient(#ffffff_1px,transparent_1px)] [background-size:24px_24px]" />
      </div>

      {/* Landing Header */}
      <nav id="landing-navbar" className="relative z-10 px-6 py-5 max-w-7xl mx-auto w-full flex items-center justify-between border-b border-white/5 bg-slate-950/40 backdrop-blur-md">
        <div className="flex items-center gap-2">
          <div className="w-9 h-9 rounded-xl bg-gradient-to-tr from-indigo-600 to-cyan-500 flex items-center justify-center shadow-lg shadow-indigo-500/20">
            <Cpu className="w-5 h-5 text-white" />
          </div>
          <span className="font-sans text-xl font-bold bg-gradient-to-r from-white via-indigo-200 to-cyan-100 bg-clip-text text-transparent">
            Ventrixa AI
          </span>
        </div>
        <div className="flex items-center gap-4">
          <button 
            id="nav-demo-btn"
            onClick={onViewDemo} 
            className="text-sm font-medium text-slate-300 hover:text-white transition-colors cursor-pointer"
          >
            Quick Demo
          </button>
          <button 
            id="nav-join-btn"
            onClick={onStart} 
            className="px-4 py-2 text-sm font-medium rounded-xl bg-indigo-600 hover:bg-indigo-500 transition-all shadow-md shadow-indigo-600/20 text-white cursor-pointer"
          >
            Analyze Resume
          </button>
        </div>
      </nav>

      {/* Main Content Area */}
      <main className="relative z-10 flex-1 flex flex-col justify-center items-center px-6 py-12 text-center max-w-5xl mx-auto w-full">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-indigo-500/10 border border-indigo-500/20 text-indigo-300 text-sm font-semibold mb-6 shadow-sm"
        >
          <Sparkles className="w-4 h-4" />
          <span>Next-Gen Gemini 3.5 ATS Engine</span>
        </motion.div>

        <motion.h1 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="font-sans text-4xl sm:text-6xl font-bold tracking-tight text-white mb-6 leading-[1.12]"
        >
          Optimize Your Resume.<br />
          <span
            style={{
              backgroundImage:
                "linear-gradient(90deg, #818cf8 0%, #22d3ee 50%, #34d399 100%)",
              WebkitBackgroundClip: "text",
              backgroundClip: "text",
              WebkitTextFillColor: "transparent",
              display: "inline-block",
            }}
          >
            Beat ATS Filters.
          </span> Land More Interviews.
        </motion.h1>

        <motion.p 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="text-base sm:text-lg text-slate-400 max-w-3xl mb-10 leading-relaxed font-sans"
        >
          AI-powered resume analysis with high-fidelity ATS scoring, keyword optimization, 
          skills gap blueprints, side-by-side comparison, and direct interactive improvement rewriting.
        </motion.p>

        {/* Call to Actions */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="flex flex-col sm:flex-row gap-4 justify-center items-center mb-16 w-full sm:w-auto"
        >
          <button 
            id="start-analyzing-btn"
            onClick={onStart} 
            className="w-full sm:w-auto flex items-center justify-center gap-2 px-8 py-4 bg-indigo-600 hover:bg-indigo-500 text-white rounded-xl font-medium shadow-xl shadow-indigo-600/30 transition-all hover:scale-[1.02] cursor-pointer"
          >
            <span>Start Analyzing Now</span>
            <ArrowRight className="w-5 h-5" />
          </button>
          
          <button 
            id="view-demo-btn"
            onClick={onViewDemo} 
            className="w-full sm:w-auto flex items-center justify-center gap-2 px-8 py-4 bg-slate-900 border border-slate-800 hover:border-slate-700 hover:bg-slate-800 text-slate-200 hover:text-white rounded-xl font-medium transition-all hover:scale-[1.02] cursor-pointer"
          >
            <span>Explore Demo Resume</span>
            <FileText className="w-5 h-5 text-indigo-400" />
          </button>
        </motion.div>

        {/* Feature Preview Bento Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 text-left w-full">
          {[
            {
              icon: <Award className="w-6 h-6 text-indigo-400" />,
              title: "ATS Score Meter",
              desc: "Get an instant, granular rating covering formatting compliance, skill coverage, and keyword density mapping."
            },
            {
              icon: <TrendingUp className="w-6 h-6 text-cyan-400" />,
              title: "Keyword Matching Engine",
              desc: "Compare your resume alongside your target job descriptions to identify exact keyword weights."
            },
            {
              icon: <BrainCircuit className="w-6 h-6 text-emerald-400" />,
              title: "AI Interactive Rewriter",
              desc: "Polishes sentences using elite recruiter frameworks, injecting strong verbs and rich simulated KPI statistics."
            },
            {
              icon: <Cpu className="w-6 h-6 text-purple-400" />,
              title: "Skill Gap & Learning Map",
              desc: "Generates clear, milestone-driven technical path solutions to systematically close development gaps."
            },
            {
              icon: <MessageSquare className="w-6 h-6 text-pink-400" />,
              title: "Contextual AI Advice Chat",
              desc: "Discuss your qualifications directly with an intelligent consultant trained strictly on your credentials."
            },
            {
              icon: <UserCheck className="w-6 h-6 text-rose-400" />,
              title: "AI Recruiter Simulator",
              desc: "Examine first-impression scores and shortlist thresholds calculated through rigorous recruiter personas."
            }
          ].map((feature, i) => (
            <motion.div
              key={feature.title}
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.15 + i * 0.05 }}
              className="p-6 rounded-2xl bg-slate-900/60 border border-slate-800/80 backdrop-blur-sm shadow-xl shadow-slate-950/20 hover:border-indigo-500/30 transition-all hover:-translate-y-1 block"
            >
              <div className="w-12 h-12 rounded-xl bg-slate-950/80 mb-4 flex items-center justify-center border border-slate-800">
                {feature.icon}
              </div>
              <h3 className="text-base font-semibold text-white/95 font-sans mb-2">{feature.title}</h3>
              <p className="text-sm text-slate-400 font-sans leading-relaxed">{feature.desc}</p>
            </motion.div>
          ))}
        </div>
      </main>

      {/* Elegant Footer */}
      <footer className="relative z-10 py-6 border-t border-white/5 bg-slate-950/80 backdrop-blur-sm px-6 text-center text-xs text-slate-500 font-mono flex flex-col sm:flex-row items-center justify-between max-w-7xl mx-auto w-full">
        <div>
          <span>Ventrixa AI Engine</span> 
        </div>
        <div className="flex items-center gap-4 mt-2 sm:mt-0">
          <span className="flex items-center gap-1"><ShieldCheck className="w-3.5 h-3.5 text-emerald-400" /> Secure Sandbox Encryption</span>
          <span>v1.0.0</span>
        </div>
      </footer>
    </div>
  );
}
