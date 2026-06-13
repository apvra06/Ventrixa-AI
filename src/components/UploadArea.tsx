import React, { useState, useRef } from "react";
import { UploadCloud, FileText, CheckCircle2, Clipboard, Sparkles, HelpCircle, AlertCircle } from "lucide-react";
import mammoth from "mammoth";

interface UploadAreaProps {
  onAnalyze: (resumeText: string, jobDescription: string, fileName: string) => void;
  isLoading: boolean;
}

export default function UploadArea({ onAnalyze, isLoading }: UploadAreaProps) {
  const [dragActive, setDragActive] = useState(false);
  const [fileName, setFileName] = useState("");
  const [progress, setProgress] = useState(0);
  const [parsedText, setParsedText] = useState("");
  const [jobDescription, setJobDescription] = useState("");
  const [activeTab, setActiveTab] = useState<"file" | "text">("file");
  const fileInputRef = useRef<HTMLInputElement>(null);

  // Default pre-populated High-Quality demo resumes to explore
  const demoResume = `ELON BLACK
eleon.black@email.com | +1 (555) 019-2834 | New York, NY | github.com/eleonblack

PROFESSIONAL SUMMARY
Result-driven Full-Stack Software Developer with 3+ years of experience spearheading web development and building high-performance cloud applications. Expertise in React, Node.js, and TypeScript. Pioneered architecture optimizations resulting in a 40% reduction in page-load latency and saving 15 engineering hours weekly.

TECHNICAL SKILLS
Languages: TypeScript, JavaScript, Python, SQL, HTML5, CSS3, Go
Frameworks/Libraries: React 18, Node.js, Express, Tailwind CSS, Next.js
Databases/Tools: PostgreSQL, MongoDB, Docker, Git, REST APIs, AWS (S3, EC2, Lambda)
Methodologies: Agile (Scrum), System Design, Unit Testing (Jest)

PROFESSIONAL EXPERIENCE
Software Developer Intern | Nova Tech Solutions, New York, NY
June 2024 – Present
- Developed and deployed high-performance responsive customer dashboard using React and Tailwind CSS, increasing client onboarding rate by 22%.
- Integrated scalable REST API routes in Node.js server, resolving complex concurrency blocks and increasing system throughput by 35%.
- Implemented and configured a automated Docker pipeline for 2 major applications, streamlining local staging consistency by 100%.

Web Development Associate | Freelance, Remote
January 2023 – May 2024
- Engineered and launched 8 client e-commerce portals using modern Jamstack architectures, accelerating page load speeds by 45% on mobile devices.
- Designed schema relations inside MongoDB to represent 10k product SKUs securely, ensuring seamless multi-user shopping.

EDUCATION
Bachelor of Science in Computer Science | GPA: 3.82/4.0
Queens College, City University of New York | Expected Graduation: June 2027

PROJECTS
MedHub — Full-Stack Patient Portal
- Built a medicine tracking portal utilizing React and Express websockets, scaling live data syncing to 100+ active mock accounts.
- Integrated JWT authentication and bcrypt passwords, creating zero credential leak hazards.`;

  const demoJobDesc = `We are seeking a talented Junior Full-Stack Software Engineer to join our fast-paced product engineering team. You will participate in building responsive client-facing interfaces and developing robust server systems.

Key Responsibilities:
- Design and implement stateful web interfaces using React 18 and Tailwind CSS.
- Create and optimized secure REST APIs in Node.js/TypeScript.
- Containerize configurations and pipelines using Docker.
- Collaborate on system performance optimizations, profiling queries, and resolving backend bottlenecks.

Requirements:
- Strong knowledge of modern JavaScript/TypeScript, React, and Node.js.
- Exposure to Relational Databases like PostgreSQL.
- Experience with Docker is highly desirable.
- Excellent communication skills and outcome-oriented mindset.`;

  const handleDrag = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    if (e.type === "dragenter" || e.type === "dragover") {
      setDragActive(true);
    } else if (e.type === "dragleave") {
      setDragActive(false);
    }
  };

  const processFile = async (file: File) => {
    setFileName(file.name);
    setProgress(10);
    
    // Simulate reading increments
    const interval = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 60) {
          clearInterval(interval);
          return 60;
        }
        return prev + 15;
      });
    }, 150);

    try {
      if (file.name.endsWith(".docx")) {
        const reader = new FileReader();
        reader.onload = async (e) => {
          try {
            const arrayBuffer = e.target?.result as ArrayBuffer;
            const result = await mammoth.extractRawText({ arrayBuffer });
            setParsedText(result.value);
            setProgress(100);
            clearInterval(interval);
          } catch (err) {
            console.error("DOCX parsing error:", err);
            // Fallback to reading file binary as text
            const textResult = await file.text();
            setParsedText(textResult);
            setProgress(100);
            clearInterval(interval);
          }
        };
        reader.readAsArrayBuffer(file);
      } else if (file.name.endsWith(".txt")) {
        const text = await file.text();
        setParsedText(text);
        setProgress(100);
        clearInterval(interval);
      } else if (file.name.endsWith(".pdf")) {
        // Since client-side PDF is tricky without heavy CDN files, 
        // read text/data representation, or parse metadata
        // For standard files, let's extract plain reading streams
        const text = await file.text();
        // Fallback or preview notification
        setParsedText(text || "Please paste your PDF raw copy string into the text tab for accurate results.");
        setProgress(100);
        clearInterval(interval);
      } else {
        const text = await file.text();
        setParsedText(text);
        setProgress(100);
        clearInterval(interval);
      }
    } catch (err) {
      console.error(err);
      setProgress(100);
      clearInterval(interval);
    }
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setDragActive(false);

    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      processFile(e.dataTransfer.files[0]);
    }
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      processFile(e.target.files[0]);
    }
  };

  const triggerUploadClick = () => {
    fileInputRef.current?.click();
  };

  const handleLoadDemo = () => {
    setFileName("elon_black_resume_demo.docx");
    setParsedText(demoResume);
    setJobDescription(demoJobDesc);
    setProgress(100);
  };

  const handleAnalyzeClick = () => {
    const textToAnalyze = activeTab === "text" ? parsedText : parsedText;
    if (!textToAnalyze || textToAnalyze.trim().length < 50) {
      alert("Please upload a file or paste your resume text (at least 50 characters) to analyze.");
      return;
    }
    onAnalyze(textToAnalyze, jobDescription, fileName || "resume.txt");
  };

  return (
    <div className="w-full max-w-5xl mx-auto px-6 py-8">
      {/* Immersive card */}
      <div className="bg-slate-900/60 border border-slate-800 rounded-2xl md:p-8 p-6 backdrop-blur-md shadow-2xl relative">
        <div className="absolute -top-3 -right-3">
          <span className="flex h-3 w-3 relative">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-indigo-400 opacity-75" />
            <span className="relative inline-flex rounded-full h-3 w-3 bg-indigo-500" />
          </span>
        </div>

        {/* Section Heading */}
        <div className="text-center mb-10 max-w-2xl mx-auto">
          <h2 className="text-2xl font-bold tracking-tight text-white flex items-center justify-center gap-2">
            Configure Analysis Console <Sparkles className="w-5 h-5 text-indigo-400" />
          </h2>
          <p className="text-sm text-slate-400 mt-2 font-sans">
            Ready to beat recruiter metrics? Upload your resume (.docx, .txt, or paste details) and set your target Job Description for high-end comparative score matching.
          </p>
        </div>

        {/* Action Toggle TABS */}
        <div className="flex border-b border-slate-800 mb-8 max-w-md mx-auto justify-center bg-slate-950 p-1.5 rounded-xl">
          <button
            id="tab-file-upload"
            onClick={() => setActiveTab("file")}
            className={`w-1/2 py-2 text-xs font-semibold rounded-lg tracking-wider transition-all cursor-pointer ${
              activeTab === "file" 
                ? "bg-indigo-600 text-white shadow-md shadow-indigo-600/15" 
                : "text-slate-400 hover:text-white"
            }`}
          >
            DRAG & DROP FILE
          </button>
          <button
            id="tab-text-paste"
            onClick={() => {
              setActiveTab("text");
              if (!parsedText) setParsedText("");
            }}
            className={`w-1/2 py-2 text-xs font-semibold rounded-lg tracking-wider transition-all cursor-pointer ${
              activeTab === "text" 
                ? "bg-indigo-600 text-white shadow-md shadow-indigo-600/15" 
                : "text-slate-400 hover:text-white"
            }`}
          >
            DIRECT PASTE TEXT
          </button>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-start">
          
          {/* LEFT SIDE: Resume Source */}
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <label id="resume-label" className="text-xs font-bold uppercase tracking-widest text-indigo-400 flex items-center gap-1.5">
                <FileText className="w-4 h-4" /> 1. Resume Source
              </label>
              <button 
                id="load-demo-btn"
                type="button" 
                onClick={handleLoadDemo} 
                className="text-xs font-bold text-cyan-400 hover:text-cyan-300 transition-colors uppercase tracking-widest flex items-center gap-1 cursor-pointer"
              >
                <Sparkles className="w-3.5 h-3.5 animated" /> Load Live Demo
              </button>
            </div>

            {activeTab === "file" ? (
              <div 
                id="dropzone"
                onDragEnter={handleDrag}
                onDragOver={handleDrag}
                onDragLeave={handleDrag}
                onDrop={handleDrop}
                onClick={triggerUploadClick}
                className={`relative border-2 border-dashed rounded-xl md:p-12 p-8 text-center transition-all cursor-pointer flex flex-col justify-center items-center h-64 select-none ${
                  dragActive 
                    ? "border-indigo-400 bg-indigo-650/10 scale-[1.01]" 
                    : "border-slate-800 bg-slate-950/80 hover:border-slate-700 hover:bg-slate-950"
                }`}
              >
                <input
                  id="resume-file-input"
                  ref={fileInputRef}
                  type="file"
                  accept=".docx,.txt,.pdf"
                  onChange={handleFileChange}
                  className="hidden"
                />

                {fileName ? (
                  <div className="flex flex-col items-center max-w-sm">
                    <div className="w-16 h-16 rounded-2xl bg-indigo-500/10 border border-indigo-500/20 flex items-center justify-center mb-4">
                      <CheckCircle2 className="w-8 h-8 text-indigo-400 animate-bounce" />
                    </div>
                    <span className="text-sm font-semibold text-white truncate max-w-xs">{fileName}</span>
                    <span className="text-xs text-slate-500 mt-1 uppercase font-mono">Parsed Successfully</span>
                    
                    {progress < 100 ? (
                      <div className="w-full bg-slate-900 rounded-full h-2.5 mt-4 overflow-hidden border border-slate-800">
                        <div className="bg-indigo-600 h-2.5 rounded-full transition-all duration-300" style={{ width: `${progress}%` }} />
                      </div>
                    ) : (
                      <button 
                        id="re-upload-btn"
                        type="button"
                        onClick={(e) => {
                          e.stopPropagation();
                          setFileName("");
                          setParsedText("");
                        }}
                        className="text-xs font-semibold text-indigo-400 hover:text-indigo-300 mt-4 underline cursor-pointer"
                      >
                        Reset & Upload Different File
                      </button>
                    )}
                  </div>
                ) : (
                  <div className="flex flex-col items-center pointer-events-none">
                    <UploadCloud className="w-12 h-12 text-slate-500 mb-4" />
                    <p className="text-sm font-semibold text-white">Drag and drop file here</p>
                    <p className="text-xs text-slate-500 mt-1 mb-3">Supports DOCX, PDF, or Plain TXT</p>
                    <span className="px-3 py-1.5 bg-slate-900 border border-slate-800 hover:border-slate-750 text-xs rounded-lg text-slate-300">
                      Browse Files
                    </span>
                  </div>
                )}
              </div>
            ) : (
              <div className="relative">
                <textarea
                  id="resume-text-input"
                  rows={10}
                  className="w-full bg-slate-950 border border-slate-800 rounded-xl p-4 text-sm font-sans text-slate-300 placeholder-slate-600 focus:outline-none focus:border-indigo-500 hover:border-slate-700 transition-all resize-none h-64 font-sans"
                  placeholder="Paste your professional qualifications / resume text content here directly..."
                  value={parsedText}
                  onChange={(e) => setParsedText(e.target.value)}
                />
                
                {parsedText && parsedText.length > 0 && (
                  <span className="absolute bottom-3 right-3 text-[10px] font-mono text-slate-600">
                    {parsedText.length} Characters
                  </span>
                )}
              </div>
            )}
          </div>

          {/* RIGHT SIDE: Target Job Description */}
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <label id="jd-label" className="text-xs font-bold uppercase tracking-widest text-indigo-400 flex items-center gap-1.5">
                <Clipboard className="w-4 h-4" /> 2. Target Job Description <span className="text-[10px] text-slate-500 font-mono">(Highly Recommended)</span>
              </label>
            </div>

            <div className="relative">
              <textarea
                id="jd-text-input"
                rows={10}
                className="w-full bg-slate-950 border border-slate-800 rounded-xl p-4 text-sm font-sans text-slate-300 placeholder-slate-600 focus:outline-none focus:border-indigo-500 hover:border-slate-700 transition-all resize-none h-64 font-sans"
                placeholder="Paste the target Job Description (JD) here to trigger high-fidelity role comparisons, industry skills gap analysis, and keyword tracking..."
                value={jobDescription}
                onChange={(e) => setJobDescription(e.target.value)}
              />
              
              {jobDescription && jobDescription.length > 0 && (
                <span className="absolute bottom-3 right-3 text-[10px] font-mono text-slate-600">
                  {jobDescription.length} Characters
                </span>
              )}
            </div>
          </div>
        </div>

        {/* Warning notification about PDF content block if text length is small */}
        {activeTab === "file" && fileName && fileName.endsWith(".pdf") && parsedText.length < 20 && (
          <div className="mt-6 flex items-start gap-2.5 p-3.5 bg-amber-500/10 border border-amber-500/20 text-xs rounded-xl text-amber-300 max-w-3xl mx-auto">
            <AlertCircle className="w-4 h-4 mt-0.5 shrink-0" />
            <span>
              <strong>PDF Format warning:</strong> Client-side browser parsers sometimes struggle to parse PDFs depending on encoding. To ensure Gemini extracts full layout details, we recommend using the <strong>DIRECT PASTE TEXT</strong> tab and copying/pasting your resume text directly!
            </span>
          </div>
        )}

        {/* Start Button */}
        <div className="mt-8 flex justify-center">
          <button
            id="trigger-analysis-btn"
            onClick={handleAnalyzeClick}
            disabled={isLoading || (!parsedText && activeTab === "text") || (activeTab === "file" && !fileName)}
            className="w-full md:w-auto px-12 py-4 bg-gradient-to-r from-indigo-600 to-cyan-500 text-white rounded-xl font-semibold shadow-xl shadow-indigo-600/25 transition-all text-sm tracking-widest uppercase hover:scale-[1.02] active:scale-[0.98] disabled:from-slate-800 disabled:to-slate-900 disabled:text-slate-600 disabled:cursor-not-allowed cursor-pointer flex items-center justify-center gap-2"
          >
            {isLoading ? (
              <>
                <span className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                <span>AI ANALYZING... PLEASE WAIT</span>
              </>
            ) : (
              <>
                <Sparkles className="w-4 h-4 text-cyan-300" />
                <span>GENERATE PREMIUM ATS REPORT</span>
              </>
            )}
          </button>
        </div>
      </div>
    </div>
  );
}
