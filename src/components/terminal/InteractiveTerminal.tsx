"use client";

import React, { useState, useRef, useEffect } from "react";
import { Terminal as TerminalIcon, Sparkles, CornerDownLeft, Play, ShieldAlert, Cpu } from "lucide-react";
import { projectsData } from "@/data/projectsData";

interface CommandHistory {
  command: string;
  output: string | string[];
}

export const InteractiveTerminal: React.FC = () => {
  const [inputVal, setInputVal] = useState("");
  const [history, setHistory] = useState<CommandHistory[]>([
    {
      command: "welcome",
      output: [
        "Sovan Barik Intelligent Terminal CLI [Version 1.0.0]",
        "Type 'help' to see available commands, or click quick actions below.",
        "System Ready: Neural Coprocessor Active | Latency: 4ms"
      ]
    }
  ]);

  const bottomRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [history]);

  const handleCommand = (cmdStr: string) => {
    const rawCmd = cmdStr.trim().toLowerCase();
    const parts = rawCmd.split(" ");
    const cmd = parts[0];

    let output: string | string[] = "";

    switch (cmd) {
      case "help":
        output = [
          "Available Commands:",
          "  whoami      - Print professional bio and identity",
          "  skills      - Overview of key AI/ML and engineering skillsets",
          "  projects    - List featured repositories & architectures",
          "  contact     - Display email, GitHub, and LinkedIn coordinates",
          "  ai          - Chat with Sovan's simulated AI companion",
          "  clear       - Clear the terminal console buffer",
          "  matrix      - Activate cyberpunk terminal greeting",
          "  date        - Display current system time & uptime"
        ];
        break;

      case "whoami":
        output = [
          "Sovan Barik",
          "Role: AI/ML Engineer & Full-Stack Developer",
          "Mission: Architecting intelligent, type-safe, production-grade AI platforms.",
          "Location: India (Available worldwide for remote full-time & contracts)"
        ];
        break;

      case "skills":
        output = [
          "Core Technical Arsenal:",
          "  [AI / ML]       Python, PyTorch, Scikit-Learn, XGBoost, Pandas, SHAP",
          "  [GenAI & RAG]   LangChain, LlamaIndex, ChromaDB, Transformers, Whisper",
          "  [Vision]        YOLOv8, OpenCV, ResNet, Transfer Learning, Edge AI",
          "  [Full-Stack]    Next.js 15, React 19, TypeScript, FastAPI, Tailwind CSS",
          "  [Storage]       PostgreSQL, Supabase, ChromaDB, FAISS, Redis",
          "  [DevOps]        Docker, Linux, Git, CI/CD, Vercel, GCP"
        ];
        break;

      case "projects":
        output = [
          "Featured Production Projects:",
          ...projectsData.slice(0, 5).map((p, idx) => `  ${idx + 1}. [${p.category.toUpperCase()}] ${p.title} - ${p.tagline}`),
          "Type 'help' or explore the full interactive project cards above."
        ];
        break;

      case "contact":
        output = [
          "Direct Communication Channels:",
          "  Email:    sovanbarik07@gmail.com",
          "  Phone:    +91 96410 56162",
          "  Location: Gurgaon, Haryana, India",
          "  GitHub:   https://github.com/sovan2006",
          "  LinkedIn: https://linkedin.com/in/sovan-barik-711bba326",
          "  Kaggle:   https://kaggle.com/sovanbarik",
          "Feel free to submit a direct message in the Contact Section below!"
        ];
        break;

      case "ai":
        const aiGreetings = [
          "AI Companion: Greetings, researcher! Sovan built me to assist visitors exploring his portfolio. How can I help you?",
          "AI Companion: All neural systems functioning at 99.98% efficiency. Sovan specializes in RAG, CV, and Full-Stack Next.js.",
          "AI Companion: Did you know? Sovan's YOLOv8 PPE detection model runs at over 50 frames per second on edge hardware!"
        ];
        output = aiGreetings[Math.floor(Math.random() * aiGreetings.length)];
        break;

      case "matrix":
        output = [
          "Wake up, Neo...",
          "The matrix of intelligent software is built with PyTorch, TypeScript, and clean code.",
          "System integrity: VERIFIED 100%"
        ];
        break;

      case "clear":
        setHistory([]);
        return;

      case "date":
        output = `System Time: ${new Date().toISOString()} | Uptime: 99.99%`;
        break;

      case "sudo":
        output = "Permission denied: You are operating in guest sandbox mode.";
        break;

      case "":
        return;

      default:
        output = `Command not recognized: '${cmd}'. Type 'help' for a list of supported commands.`;
        break;
    }

    setHistory((prev) => [...prev, { command: cmdStr, output }]);
    setInputVal("");
  };

  const onSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    handleCommand(inputVal);
  };

  const quickCommands = ["help", "whoami", "skills", "projects", "contact", "ai"];

  return (
    <section id="terminal" className="py-24 relative overflow-hidden bg-midnight/95">
      {/* Background ambient glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[550px] h-[350px] bg-electric/10 blur-[160px] pointer-events-none rounded-full" />

      <div className="max-w-4xl mx-auto px-4 sm:px-6 relative z-10">
        {/* Header */}
        <div className="text-center space-y-3 mb-10">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-midnight-card border border-midnight-border text-xs font-mono text-magenta">
            <TerminalIcon className="w-3.5 h-3.5" />
            <span>INTERACTIVE CLI EMULATOR</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
            Developer <span className="text-gradient-electric">Command Console</span>
          </h2>
          <p className="text-slate-subtle text-sm sm:text-base">
            Query Sovan&apos;s background, skills, and portfolio directly via terminal commands.
          </p>
        </div>

        {/* Terminal Window */}
        <div className="rounded-2xl glass-card border border-midnight-border shadow-2xl overflow-hidden bg-midnight/90">
          {/* Top Bar */}
          <div className="px-4 py-3 bg-midnight-border/50 border-b border-midnight-border flex items-center justify-between">
            <div className="flex items-center gap-2">
              <span className="w-3 h-3 rounded-full bg-rose-500/80"></span>
              <span className="w-3 h-3 rounded-full bg-amber-500/80"></span>
              <span className="w-3 h-3 rounded-full bg-emerald-500/80"></span>
            </div>
            <div className="font-mono text-xs text-slate-muted flex items-center gap-1.5">
              <Cpu className="w-3.5 h-3.5 text-cyber" />
              <span>guest@sovan-portfolio:~ (bash)</span>
            </div>
            <div className="text-[11px] font-mono text-emerald-400">READY</div>
          </div>

          {/* Console Buffer */}
          <div
            onClick={() => inputRef.current?.focus()}
            className="p-5 font-mono text-xs sm:text-sm text-slate-200 min-h-[300px] max-h-[420px] overflow-y-auto space-y-3 cursor-text"
          >
            {history.map((entry, idx) => (
              <div key={idx} className="space-y-1">
                {entry.command && (
                  <div className="flex items-center gap-2 text-cyber">
                    <span className="text-slate-muted">sovan@ai:~$</span>
                    <span className="text-white font-semibold">{entry.command}</span>
                  </div>
                )}
                {Array.isArray(entry.output) ? (
                  <div className="space-y-0.5 text-slate-300 pl-4 border-l border-midnight-border">
                    {entry.output.map((line, lIdx) => (
                      <div key={lIdx} className="leading-relaxed">
                        {line}
                      </div>
                    ))}
                  </div>
                ) : (
                  <div className="text-slate-300 pl-4 border-l border-midnight-border leading-relaxed">
                    {entry.output}
                  </div>
                )}
              </div>
            ))}

            {/* Current Input Line */}
            <form onSubmit={onSubmit} className="flex items-center gap-2 pt-2 text-cyber">
              <span className="text-slate-muted shrink-0">sovan@ai:~$</span>
              <input
                ref={inputRef}
                type="text"
                value={inputVal}
                onChange={(e) => setInputVal(e.target.value)}
                placeholder="type command (e.g. 'help')..."
                className="w-full bg-transparent border-none outline-none text-white font-mono text-xs sm:text-sm placeholder-slate-600 focus:ring-0"
              />
              <button
                type="submit"
                aria-label="Execute command"
                className="text-slate-muted hover:text-white p-1"
              >
                <CornerDownLeft className="w-3.5 h-3.5" />
              </button>
            </form>

            <div ref={bottomRef} />
          </div>

          {/* Quick Command Action Chips */}
          <div className="p-3 bg-midnight-border/30 border-t border-midnight-border flex flex-wrap items-center gap-2 text-xs font-mono">
            <span className="text-slate-muted text-[11px] mr-1">Quick Run:</span>
            {quickCommands.map((cmd) => (
              <button
                key={cmd}
                onClick={() => handleCommand(cmd)}
                className="px-2.5 py-1 rounded-md bg-midnight-card border border-midnight-border hover:border-cyber/60 text-slate-subtle hover:text-white transition-all text-xs"
              >
                {cmd}
              </button>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
