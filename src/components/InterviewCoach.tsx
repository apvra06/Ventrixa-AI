import { useState } from "react";
import { HelpCircle, Sparkles, MessageCircle, ArrowRight, User, BookOpen, ShieldAlert } from "lucide-react";
import { AnalysisResult } from "../types";

interface InterviewCoachProps {
  result: AnalysisResult;
}

export default function InterviewCoach({ result }: InterviewCoachProps) {
  const [selectedIdx, setSelectedIdx] = useState<number>(0);

  const defaultQuestions = [
    { type: "Technical", question: "Explain how you managed concurrency limits in Node.js server REST APIs as mentioned?", answerGuidance: "Highlight understanding of asynchronous queues, process clustering, thread limits, database pools, and caching mechanisms like Redis. Use STAR structure here." },
    { type: "Behavioral", question: "Describe a major roadblock in your Docker deployment staging and how you aligned local consistency.", answerGuidance: "Focus on define/measure/analyze/improve steps. Explain resolving path mapping issues, missing modules in container volumes, and collaborating." },
    { type: "Project", question: "What led you to choice Websockets over raw REST endpoints for medicine tracking data?", answerGuidance: "Justify the architectural design: websockets lower network request overhead for polling networks, creating real-time dynamic sync benefits." },
    { type: "HR", question: "Given your GPA of 3.82, how do you handle pressure and prioritize critical product delivery?", answerGuidance: "Pivot academic excellence to highlight strong personal execution systems. Discuss timeboxes, task limits, and communicating trade-offs." },
  ];

  const questions = result.interviewPrep?.questions || defaultQuestions;
  const careerCoach = result.careerCoach || {
    roles: ["Frontend React Engineer", "Full-Stack Web Architect", "Node Developer"],
    certs: ["AWS Certified Developer", "Professional Scrum Product Owner"],
    recommendations: ["Publish open-source systems", "Optimize key LinkedIn tags"]
  };

  const selectedQuestion = questions[selectedIdx] || questions[0];

  return (
    <div className="space-y-8 text-left animate-fade-in">
      
      {/* Top Coach Panel info */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        
        {/* Left column: Sidebar list of questions */}
        <div className="lg:col-span-1.5 space-y-4">
          <div className="flex items-center justify-between pointer-events-none">
            <span className="text-xs font-bold uppercase tracking-widest text-indigo-400 font-mono">Simulated Q&amp;A Pool</span>
            <span className="px-2 py-0.5 rounded bg-indigo-500/10 text-[10px] text-indigo-400 font-mono font-bold">Targeted</span>
          </div>

          <div className="space-y-3">
            {questions.map((q, idx) => {
              const typeColors = {
                Technical: "text-indigo-400 bg-indigo-500/10 border-indigo-500/15",
                Behavioral: "text-amber-450 bg-amber-500/10 border-amber-500/15",
                Project: "text-purple-400 bg-purple-500/10 border-purple-500/15",
                HR: "text-pink-400 bg-pink-500/10 border-pink-500/15",
              }[q.type] || "text-slate-400 bg-slate-950";

              return (
                <div
                  key={idx}
                  onClick={() => setSelectedIdx(idx)}
                  className={`p-4 rounded-xl border transition-all cursor-pointer text-left active:scale-[0.99] hover:scale-[1.002] ${
                    selectedIdx === idx
                      ? "bg-slate-900 border-indigo-500/50 shadow-lg shadow-indigo-500/10"
                      : "bg-slate-950 border-slate-900 hover:border-slate-800"
                  }`}
                >
                  <div className="flex items-center justify-between mb-2">
                    <span className={`text-[9px] font-mono uppercase font-bold tracking-widest px-2 py-0.5 border rounded ${typeColors}`}>
                      {q.type} Question
                    </span>
                    <span className="text-[10px] text-slate-600 font-mono">Q-{idx + 1}</span>
                  </div>
                  <p className="text-sm font-sans font-medium text-slate-200 line-clamp-2">"{q.question}"</p>
                </div>
              );
            })}
          </div>
        </div>

        {/* Right column: Blueprint sliding guidance */}
        <div className="lg:col-span-1.5 p-6 bg-slate-900/40 border border-slate-800 rounded-2xl flex flex-col justify-between h-fit">
          <div>
            <div className="flex items-center gap-1.5 text-xs text-indigo-400 uppercase tracking-widest font-mono pointer-events-none mb-3">
              <BookOpen className="w-4 h-4" /> Answer Blueprint Guidance
            </div>

            {selectedQuestion ? (
              <div className="space-y-4">
                <div className="bg-slate-950 p-4 rounded-xl border border-slate-900">
                  <span className="text-[10px] text-slate-500 font-mono uppercase font-bold">Selected Prompt</span>
                  <p className="text-sm text-white font-sans mt-1 leading-relaxed">"{selectedQuestion.question}"</p>
                </div>

                <div className="space-y-1">
                  <span className="text-[10px] text-emerald-400 font-mono uppercase font-bold">AI Strategy Advice</span>
                  <p className="text-sm text-slate-300 font-sans leading-relaxed pt-1.5">
                    {selectedQuestion.answerGuidance}
                  </p>
                </div>
              </div>
            ) : (
              <p className="text-sm text-slate-500 font-sans">Select a candidate question in the list to reveal simulated expert answer advice.</p>
            )}
          </div>

          <div className="mt-8 pt-4 border-t border-slate-800 flex items-center gap-1.5 text-[10px] text-slate-500 font-mono">
            <MessageCircle className="w-4 h-4 text-emerald-400" />
            <span>Generate mock pitches around these frames to build strong competence</span>
          </div>
        </div>
      </div>

      {/* Career Coach Section Cards */}
      <div className="p-6 bg-slate-900/40 border border-slate-800 rounded-2xl">
        <h3 className="text-sm font-bold uppercase tracking-widest text-indigo-400 flex items-center gap-1.5 mb-6 font-mono pointer-events-none">
          <User className="w-5 h-5 text-indigo-400" /> AI Career Coach Strategic Recommendations
        </h3>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="bg-slate-950 p-4.5 border border-slate-900 rounded-xl">
            <span className="text-[10px] text-slate-500 font-mono uppercase font-bold block mb-3">Top Matching Job Roles</span>
            <ul className="space-y-2">
              {careerCoach.roles?.map((role, idx) => (
                <li key={idx} className="flex items-center gap-2 text-xs text-slate-300">
                  <ArrowRight className="w-3.5 h-3.5 text-indigo-500" /> {role}
                </li>
              ))}
            </ul>
          </div>

          <div className="bg-slate-950 p-4.5 border border-slate-900 rounded-xl">
            <span className="text-[10px] text-slate-500 font-mono uppercase font-bold block mb-3">Target Industry Credentials</span>
            <ul className="space-y-2">
              {careerCoach.certs?.map((cert, idx) => (
                <li key={idx} className="flex items-center gap-2 text-xs text-slate-300">
                  <ArrowRight className="w-3.5 h-3.5 text-cyan-400" /> {cert}
                </li>
              ))}
            </ul>
          </div>

          <div className="bg-slate-950 p-4.5 border border-slate-900 rounded-xl">
            <span className="text-[10px] text-slate-500 font-mono uppercase font-bold block mb-3">Career Brand Benchmarks</span>
            <ul className="space-y-2">
              {careerCoach.recommendations?.map((rec, idx) => (
                <li key={idx} className="flex items-center gap-2 text-xs text-slate-300">
                  <ArrowRight className="w-3.5 h-3.5 text-emerald-400" /> {rec}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
}
