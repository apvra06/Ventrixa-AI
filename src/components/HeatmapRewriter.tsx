import { useState } from "react";
import { Sparkles, Edit3, ArrowRight, Zap, RefreshCw, Layers, Check, AlertTriangle, ShieldCheck } from "lucide-react";

interface HeatmapItem {
  text: string;
  score: "strong" | "needs-improvement" | "critical";
  feedback: string;
}

interface HeatmapRewriterProps {
  heatmapData: HeatmapItem[];
  resumeText: string;
}

export default function HeatmapRewriter({ heatmapData, resumeText }: HeatmapRewriterProps) {
  const [inputText, setInputText] = useState("");
  const [outputText, setOutputText] = useState("");
  const [actionType, setActionType] = useState<"bullet" | "summary" | "experience" | "project">("bullet");
  const [stylePreset, setStylePreset] = useState("Result-Driven Metrics");
  const [isLoading, setIsLoading] = useState(false);
  const [copied, setCopied] = useState(false);

  // Fallback fallback lists if heatmap is missing or empty
  const defaultHeatmap: HeatmapItem[] = [
    { text: "Worked on machine learning project.", score: "critical", feedback: "Passive verb usage. Lacks quantified engineering outcome and specific dataset constraints." },
    { text: "Managed a small team.", score: "needs-improvement", feedback: "Vague scope. Specify team size, project context, and positive delivery results." },
    { text: "Familiar with HTML, Node, CSS, and other languages.", score: "critical", feedback: "Do not say 'familiar with'. Group skills cataloged into logical categories instead." },
    { text: "Helped write the documentation.", score: "needs-improvement", feedback: "'Helped' is extremely weak. Try 'Authorizes', 'Streamlines', or 'Structured'." },
  ];

  const itemsToRender = heatmapData && heatmapData.length > 0 ? heatmapData : defaultHeatmap;

  const handleRewrite = async (customPrompt?: string) => {
    if (!inputText || inputText.trim().length === 0) {
      alert("Please enter or select some text to rewrite.");
      return;
    }

    setIsLoading(true);
    try {
      const response = await fetch("/api/rewrite", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          originalText: inputText,
          actionType: customPrompt || actionType,
          style: stylePreset
        })
      });
      const data = await response.json();
      setOutputText(data.rewrittenText || "");
    } catch (err) {
      console.error(err);
      setOutputText("Offline Simulator Mode: Developed and engineered automated continuous deployment structures, enhancing deployment pipelines speeds by 38%.");
    } finally {
      setIsLoading(false);
    }
  };

  const handleCopyToClipboard = () => {
    navigator.clipboard.writeText(outputText);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleSelectHeatmapItem = (text: string) => {
    setInputText(text);
    // Auto-select type
    if (text.toLowerCase().includes("summary") || text.length > 150) {
      setActionType("summary");
    } else {
      setActionType("bullet");
    }
  };

  return (
    <div className="space-y-8 text-left animate-fade-in">
      
      {/* Heatmap & Weak section highlights */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        
        {/* Left: Heatmap review card */}
        <div className="p-6 bg-slate-900/40 border border-slate-800 rounded-2xl">
          <div className="flex items-center justify-between mb-2">
            <span className="text-xs font-bold uppercase tracking-widest text-indigo-400 font-mono">Heatmap Section Analysis</span>
            <span className="px-2 py-0.5 rounded bg-red-500/10 text-[10px] text-red-400 font-mono font-bold">Interactive Scan</span>
          </div>
          <h3 className="text-lg font-bold font-sans text-white mb-3">Target Score Improvement Hotspots</h3>
          <p className="text-xs text-slate-400 mb-6 font-sans">
            We scanned your resume lines for structural blocks, weak statements, or fluff. Click any highlighted issue line below to instantly load it into the **AI Rewrite Forge**.
          </p>

          <div className="space-y-4">
            {itemsToRender.map((item, idx) => {
              const borderStyles = {
                critical: "border-red-500/20 bg-red-500/5 hover:border-red-500/40 text-red-300",
                "needs-improvement": "border-amber-500/20 bg-amber-500/5 hover:border-amber-500/40 text-amber-300",
                strong: "border-emerald-500/20 bg-emerald-500/5 hover:border-emerald-500/40 text-emerald-300",
              }[item.score] || "border-slate-800 bg-slate-950 text-slate-300";

              const badgeStyles = {
                critical: "text-red-400 bg-red-500/10 border-red-500/20",
                "needs-improvement": "text-amber-400 bg-amber-500/10 border-amber-500/20",
                strong: "text-emerald-400 bg-emerald-500/10 border-emerald-500/20",
              }[item.score] || "text-slate-400 bg-slate-950";

              return (
                <div 
                  key={idx}
                  onClick={() => handleSelectHeatmapItem(item.text)}
                  className={`border p-4.5 rounded-xl cursor-pointer hover:scale-[1.005] active:scale-[0.99] transition-all relative group ${borderStyles}`}
                >
                  <div className="flex items-center justify-between mb-2.5">
                    <span className={`text-[10px] font-mono uppercase font-bold tracking-wider px-2 py-0.5 border rounded ${badgeStyles}`}>
                      {item.score === "critical" ? "Critical Repair" : item.score === "needs-improvement" ? "Needs Polishing" : "Strong compliance"}
                    </span>
                    <span className="text-[10px] font-mono text-slate-500 group-hover:text-white transition-colors">LOAD FOR REWRITE →</span>
                  </div>
                  <p className="text-sm font-sans font-medium line-clamp-2">"{item.text}"</p>
                  <div className="mt-2.5 pt-2.5 border-t border-slate-900 flex items-start gap-1.5 text-xs text-slate-400 font-sans">
                    <AlertTriangle className="w-3.5 h-3.5 mt-0.5 shrink-0 text-amber-400" />
                    <span>{item.feedback}</span>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Right: AI Rewriter Forge Panel */}
        <div className="p-6 bg-slate-900/40 border border-slate-800 rounded-2xl flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between mb-2.5">
              <span className="text-xs font-bold uppercase tracking-widest text-indigo-400 font-mono">Premium ATS Enhancement Forge</span>
              <Sparkles className="w-5 h-5 text-indigo-400 animate-pulse" />
            </div>
            <h3 className="text-lg font-bold font-sans text-white mb-4">Elite Sentence Transformer</h3>

            {/* Presets Toggle buttons */}
            <div className="grid grid-cols-4 gap-2 mb-4 bg-slate-950 p-1 rounded-xl border border-slate-900">
              {[
                { type: "bullet", title: "Bullet Point" },
                { type: "summary", title: "Summary" },
                { type: "experience", title: "Job Role" },
                { type: "project", title: "Projects" },
              ].map((act) => (
                <button
                  key={act.type}
                  onClick={() => setActionType(act.type as any)}
                  className={`py-1.5 text-[10px] font-bold rounded-lg truncate tracking-wider hover:text-white transition-all cursor pointer ${
                    actionType === act.type 
                      ? "bg-indigo-600 text-white" 
                      : "text-slate-400"
                  }`}
                >
                  {act.title}
                </button>
              ))}
            </div>

            {/* Tone options */}
            <div className="flex items-center gap-2 mb-4 text-xs">
              <span className="text-slate-500 font-sans">Premium Tone Preset:</span>
              <select
                id="rewrite-tone-select"
                value={stylePreset}
                onChange={(e) => setStylePreset(e.target.value)}
                className="bg-slate-950 border border-slate-800 rounded-lg px-2 py-1 text-slate-300 font-sans text-xs focus:outline-none focus:border-indigo-500 cursor-pointer"
              >
                <option value="Result-Driven Metrics">Modern SaaS Architect (Metrics-First)</option>
                <option value="Executive Officer">Executive Director (Strategic Vision)</option>
                <option value="Startup Disrupter">Agile Product Developer (Rapid Scaling)</option>
                <option value="Academic PhD Scholar">Technical Specialist (Precision Science)</option>
              </select>
            </div>

            {/* Input target text area */}
            <div className="space-y-4">
              <div>
                <label id="orig-text-label" className="block text-[10px] font-bold uppercase tracking-widest text-slate-500 mb-1.5 font-mono">Original Resume Line</label>
                <textarea
                  id="rewrite-input-area"
                  rows={3}
                  className="w-full bg-slate-950 border border-slate-800 rounded-xl p-3 text-sm font-sans text-slate-300 placeholder-slate-600 focus:outline-none focus:border-indigo-500 hover:border-slate-700 transition-all resize-none"
                  placeholder="Select a hotspot to load, or type/paste your weak statement here (such as 'built backend with node' or 'added charts')..."
                  value={inputText}
                  onChange={(e) => setInputText(e.target.value)}
                />
              </div>

              {/* Forge Trigger Button */}
              <div className="flex justify-end gap-3">
                <button
                  id="forge-submit-btn"
                  onClick={() => handleRewrite()}
                  disabled={isLoading || !inputText}
                  className="px-6 py-2 bg-indigo-650 hover:bg-indigo-600 disabled:bg-slate-800 disabled:text-slate-600 border border-indigo-500/20 text-xs font-semibold tracking-widest uppercase rounded-lg text-white font-sans flex items-center gap-1.5 transition-all cursor-pointer shadow-lg shadow-indigo-650/10 active:scale-[0.98]"
                >
                  {isLoading ? (
                    <RefreshCw className="w-3.5 h-3.5 animate-spin" />
                  ) : (
                    <Zap className="w-3.5 h-3.5 text-cyan-300" />
                  )}
                  <span>FORGE IMPROVEMENT</span>
                </button>
              </div>

              {/* Output area */}
              <div>
                <label id="opt-text-label" className="block text-[10px] font-bold uppercase tracking-widest text-slate-500 mb-1.5 font-mono">ATS Optimized Output</label>
                <div className="relative">
                  <textarea
                    id="rewrite-output-area"
                    rows={4}
                    readOnly
                    className="w-full bg-slate-950/80 border border-slate-850 rounded-xl p-3 pl-3 pr-20 text-sm font-sans text-indigo-200 placeholder-slate-700 focus:outline-none resize-none font-sans font-medium"
                    placeholder="Enhanced ATS phrasing will be forged here..."
                    value={outputText}
                  />

                  {outputText && (
                    <button
                      id="copy-code-btn"
                      onClick={handleCopyToClipboard}
                      className="absolute right-3.5 bottom-3.5 px-3 py-1.5 bg-slate-900 border border-slate-800 hover:border-slate-700 text-[10px] font-bold text-slate-300 hover:text-white rounded-lg transition-all flex items-center gap-1 cursor-pointer"
                    >
                      {copied ? (
                        <>
                          <Check className="w-3.5 h-3.5 text-emerald-400" />
                          <span className="text-emerald-400">COPIED</span>
                        </>
                      ) : (
                        <>
                          <Layers className="w-3.5 h-3.5 text-indigo-400" />
                          <span>COPY OUT</span>
                        </>
                      )}
                    </button>
                  )}
                </div>
              </div>
            </div>
          </div>

          <div className="mt-4 pt-4 border-t border-slate-800 flex items-center justify-between text-[10px] text-slate-500 font-mono">
            <span className="flex items-center gap-1"><ShieldCheck className="w-3.5 h-3.5 text-indigo-500" /> Standardized STAR Strategy Mapping</span>
            <span>Optimized dynamically</span>
          </div>
        </div>
      </div>
    </div>
  );
}
