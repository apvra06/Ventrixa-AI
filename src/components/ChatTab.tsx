import { useState, useRef, useEffect } from "react";
import { MessageSquare, Send, Sparkles, User, RefreshCw, Cpu, ShieldCheck } from "lucide-react";

interface Message {
  id: string;
  sender: "user" | "ai";
  text: string;
}

interface ChatTabProps {
  resumeText: string;
  jobDescription?: string;
}

export default function ChatTab({ resumeText, jobDescription }: ChatTabProps) {
  const [messages, setMessages] = useState<Message[]>([
    { id: "1", sender: "ai", text: "Hello! I am your AI Recruiter Assistant. I have indexed your parsed resume credentials. Ask me anything—from how to restructure your summary profile to what courses or certifications will help bridge your gaps!" }
  ]);
  const [inputValue, setInputValue] = useState("");
  const [isSending, setIsSending] = useState(false);
  const threadEndRef = useRef<HTMLDivElement>(null);

  // Suggestion chips
  const suggestionQueries = [
    "What are my top 3 weak points?",
    "Draft an executive summary bullet for me.",
    "Which courses help close my PostgreSQL gap?",
    "How should I describe my intern project?",
  ];

  useEffect(() => {
    threadEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  const handleSendMessage = async (textToSend: string) => {
    if (!textToSend.trim()) return;

    const userMsg: Message = {
      id: Date.now().toString(),
      sender: "user",
      text: textToSend
    };

    setMessages((prev) => [...prev, userMsg]);
    setInputValue("");
    setIsSending(true);

    try {
      const chatHistory = [...messages, userMsg].map((m) => ({
        sender: m.sender,
        text: m.text
      }));

      const response = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          messages: chatHistory,
          resumeText,
          jobDescription
        })
      });

      const data = await response.json();
      setMessages((prev) => [
        ...prev,
        {
          id: (Date.now() + 1).toString(),
          sender: "ai",
          text: data.text || "I am here to support you. Ask me about any specific bullet point on your resume."
        }
      ]);
    } catch (err) {
      console.error(err);
      setMessages((prev) => [
        ...prev,
        {
          id: (Date.now() + 1).toString(),
          sender: "ai",
          text: "Offline Simulator Mode: Try quantifying your experience further or specifying your Docker container setups in detail."
        }
      ]);
    } finally {
      setIsSending(false);
    }
  };

  return (
    <div className="flex flex-col h-[520px] bg-slate-900/40 border border-slate-800 rounded-2xl overflow-hidden text-left animate-fade-in">
      
      {/* Thread Header */}
      <div className="p-4 bg-slate-950 border-b border-slate-900 flex items-center justify-between pointer-events-none">
        <div className="flex items-center gap-2">
          <Cpu className="w-5 h-5 text-indigo-400" />
          <div>
            <h3 className="text-sm font-bold text-white font-sans">AI Career Assistant</h3>
            <span className="text-[9px] text-indigo-300 font-mono tracking-widest uppercase font-semibold">Conversational Recruiter Agent</span>
          </div>
        </div>
        <div className="flex items-center gap-1.5 text-xs text-emerald-400 font-mono font-bold">
          <span className="h-2 w-2 rounded-full bg-emerald-500 animate-pulse" />
          <span>Active Coaching Session</span>
        </div>
      </div>

      {/* Messages Thread list */}
      <div className="flex-1 p-4 overflow-y-auto space-y-4 bg-slate-950/20 scrollbar-thin">
        {messages.map((m) => {
          const isAI = m.sender === "ai";
          return (
            <div
              key={m.id}
              className={`flex gap-3 max-w-[85%] ${isAI ? "mr-auto text-left" : "ml-auto flex-row-reverse text-right"}`}
            >
              {/* Profile Bubble icon */}
              <div className={`w-8 h-8 rounded-lg border flex items-center justify-center shrink-0 font-mono text-xs select-none ${
                isAI 
                  ? "bg-slate-900 border-indigo-500/20 text-indigo-400 font-bold" 
                  : "bg-indigo-650 border-indigo-550 text-white"
              }`}>
                {isAI ? "IQ" : "ME"}
              </div>

              {/* Message text block */}
              <div>
                <div className={`rounded-2xl p-4.5 text-sm leading-relaxed ${
                  isAI 
                    ? "bg-slate-900 border border-slate-850 text-slate-200" 
                    : "bg-indigo-600 border border-indigo-550 text-white"
                }`}>
                  <p className="whitespace-pre-line font-sans">{m.text}</p>
                </div>
                {/* Timestamp signature */}
                <span className="text-[9px] text-slate-600 font-mono mt-1 block">
                  {isAI ? "Ventrixa Agent" : "You"}
                </span>
              </div>
            </div>
          );
        })}
        {isSending && (
          <div className="flex gap-3 mr-auto items-center text-slate-500 text-xs font-mono">
            <div className="w-8 h-8 rounded-lg bg-slate-900 border border-slate-850 flex items-center justify-center text-indigo-400">
              <RefreshCw className="w-4 h-4 animate-spin" />
            </div>
            <span>Career Coach structuring recommendation...</span>
          </div>
        )}
        <div ref={threadEndRef} />
      </div>

      {/* Suggestion Chips list */}
      <div className="p-3 bg-slate-950/60 border-t border-slate-900 flex items-center gap-2 overflow-x-auto whitespace-nowrap scrollbar-thin">
        <span className="text-[10px] text-indigo-400 font-mono uppercase font-bold shrink-0">Quick Options:</span>
        {suggestionQueries.map((query) => (
          <button
            key={query}
            onClick={() => handleSendMessage(query)}
            disabled={isSending}
            className="px-3.5 py-1.5 bg-slate-900 border border-slate-800 hover:border-slate-700 text-xs text-slate-350 hover:text-white rounded-lg transition-all cursor-pointer truncate disabled:opacity-40"
          >
            {query}
          </button>
        ))}
      </div>

      {/* Inputs box */}
      <form
        onSubmit={(e) => {
          e.preventDefault();
          handleSendMessage(inputValue);
        }}
        className="p-3.5 bg-slate-950 border-t border-slate-900 flex items-center gap-3"
      >
        <input
          id="chat-message-input"
          type="text"
          className="flex-1 bg-slate-900 border border-slate-800 rounded-xl px-4 py-3 text-sm font-sans text-slate-300 placeholder-slate-600 focus:outline-none focus:border-indigo-500"
          placeholder="Ask about formatting rules, specific bullet rewrites, or career certifications..."
          value={inputValue}
          onChange={(e) => setInputValue(e.target.value)}
          disabled={isSending}
        />
        <button
          id="chat-send-btn"
          type="submit"
          disabled={isSending || !inputValue.trim()}
          className="w-12 h-12 rounded-xl bg-indigo-650 hover:bg-indigo-600 text-white flex items-center justify-center transition-all cursor-pointer disabled:bg-slate-900 disabled:text-slate-650"
        >
          <Send className="w-4 h-4" />
        </button>
      </form>
    </div>
  );
}
