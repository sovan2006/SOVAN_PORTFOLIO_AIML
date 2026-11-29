"use client";

import React from "react";
import Image from "next/image";
import { ArrowRight, Download, Github, Linkedin, Mail, Sparkles, Terminal, Code2, Cpu, Database, BrainCircuit } from "lucide-react";

export const HeroSection: React.FC = () => {
  return (
    <section id="hero" className="relative pt-32 pb-20 md:pt-40 md:pb-28 overflow-hidden">
      {/* Background radial ambient lights */}
      <div className="absolute top-1/4 left-1/4 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-electric/15 blur-[140px] pointer-events-none rounded-full" />
      <div className="absolute top-1/3 right-1/4 translate-x-1/2 -translate-y-1/2 w-[450px] h-[450px] bg-neon/15 blur-[140px] pointer-events-none rounded-full" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-cyber/10 blur-[180px] pointer-events-none rounded-full" />

      {/* Grid background overlay */}
      <div 
        className="absolute inset-0 opacity-[0.03] pointer-events-none"
        style={{
          backgroundImage: `radial-gradient(circle, #2563EB 1px, transparent 1px)`,
          backgroundSize: "24px 24px"
        }}
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
          {/* Left Column: Headline, Bio & CTAs */}
          <div className="lg:col-span-7 space-y-6 text-center lg:text-left">
            {/* Status pill */}
            <div className="inline-flex items-center gap-2.5 px-3.5 py-1.5 rounded-full bg-midnight-card/80 border border-midnight-border text-xs text-slate-subtle backdrop-blur-md shadow-sm">
              <span className="flex h-2 w-2 relative">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-cyber opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-cyber"></span>
              </span>
              <span className="font-mono text-slate-200">Sovan Barik</span>
              <span className="text-slate-muted">|</span>
              <span className="text-cyber font-medium flex items-center gap-1">
                <Sparkles className="w-3 h-3 text-cyber" /> Available for Opportunities
              </span>
            </div>

            {/* Primary Headline */}
            <div className="space-y-2">
              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight text-white leading-[1.1]">
                Engineering <br className="hidden sm:inline" />
                <span className="text-gradient-electric">Intelligent AI</span> &amp;{" "}
                <br className="hidden sm:inline" />
                <span className="text-gradient-brand">Modern Full-Stack</span>
              </h1>
              <p className="text-lg sm:text-xl font-medium text-cyber font-mono pt-1">
                AI/ML Engineer &amp; Full-Stack Developer
              </p>
            </div>

            {/* Subheadline / Bio */}
            <p className="text-base sm:text-lg text-slate-subtle max-w-2xl mx-auto lg:mx-0 leading-relaxed">
              Architecting production-grade machine learning pipelines, Retrieval-Augmented Generation (RAG) platforms, real-time computer vision models, and robust, type-safe web applications with precision engineering.
            </p>

            {/* Action Buttons */}
            <div className="flex flex-wrap items-center justify-center lg:justify-start gap-4 pt-2">
              <a
                href="#projects"
                className="px-6 py-3.5 rounded-xl font-semibold bg-gradient-to-r from-electric to-neon text-white shadow-lg shadow-electric/25 hover:shadow-electric/40 hover:scale-[1.02] active:scale-[0.98] transition-all flex items-center gap-2 group"
              >
                <span>Explore Projects</span>
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </a>

              <a
                href="/resume.pdf"
                download="Sovan_Barik_Resume.pdf"
                className="px-6 py-3.5 rounded-xl font-semibold bg-midnight-card border border-midnight-border text-white hover:border-cyber/50 hover:bg-midnight-border/50 hover:scale-[1.02] active:scale-[0.98] transition-all flex items-center gap-2 shadow-sm"
              >
                <Download className="w-4 h-4 text-cyber" />
                <span>Resume CV</span>
              </a>

              <a
                href="#terminal"
                className="px-5 py-3.5 rounded-xl font-semibold bg-midnight-card/50 border border-midnight-border text-slate-subtle hover:text-white hover:border-slate-subtle transition-all flex items-center gap-2 font-mono text-sm"
              >
                <Terminal className="w-4 h-4 text-magenta" />
                <span>Try CLI</span>
              </a>
            </div>

            {/* Social links & quick badges */}
            <div className="pt-4 flex flex-wrap items-center justify-center lg:justify-start gap-5 text-sm text-slate-muted">
              <span className="font-mono text-xs uppercase tracking-wider text-slate-subtle">Connect:</span>
              <a
                href="https://github.com/sovan2006"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-1.5 text-slate-subtle hover:text-white transition-colors"
              >
                <Github className="w-4 h-4 text-slate-subtle" />
                <span>GitHub</span>
              </a>
              <a
                href="https://linkedin.com/in/sovan-barik-711bba326"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-1.5 text-slate-subtle hover:text-white transition-colors"
              >
                <Linkedin className="w-4 h-4 text-electric-light" />
                <span>LinkedIn</span>
              </a>
              <a
                href="mailto:sovanbarik07@gmail.com"
                className="flex items-center gap-1.5 text-slate-subtle hover:text-white transition-colors"
              >
                <Mail className="w-4 h-4 text-cyber" />
                <span>Email</span>
              </a>
            </div>

            {/* Quick Stats Grid */}
            <div className="pt-6 grid grid-cols-2 sm:grid-cols-4 gap-3 max-w-xl mx-auto lg:mx-0">
              <div className="p-3.5 rounded-xl bg-midnight-card/60 border border-midnight-border/80 text-center">
                <div className="text-2xl font-bold font-mono text-white text-gradient-electric">9+</div>
                <div className="text-xs text-slate-muted mt-0.5">AI/ML Projects</div>
              </div>
              <div className="p-3.5 rounded-xl bg-midnight-card/60 border border-midnight-border/80 text-center">
                <div className="text-2xl font-bold font-mono text-white text-gradient-brand">4+</div>
                <div className="text-xs text-slate-muted mt-0.5">Specializations</div>
              </div>
              <div className="p-3.5 rounded-xl bg-midnight-card/60 border border-midnight-border/80 text-center">
                <div className="text-2xl font-bold font-mono text-cyber">100%</div>
                <div className="text-xs text-slate-muted mt-0.5">Type-Safe Code</div>
              </div>
              <div className="p-3.5 rounded-xl bg-midnight-card/60 border border-midnight-border/80 text-center">
                <div className="text-2xl font-bold font-mono text-magenta">Production</div>
                <div className="text-xs text-slate-muted mt-0.5">Ready Architectures</div>
              </div>
            </div>
          </div>

          {/* Right Column: Visual Concept Mascot & Interactive HUD */}
          <div className="lg:col-span-5 relative flex justify-center">
            {/* Ambient circular aura glow */}
            <div className="absolute -inset-4 bg-gradient-to-r from-electric/30 via-neon/25 to-cyber/30 rounded-3xl blur-2xl opacity-70 animate-pulse-glow" />

            {/* Main Character Frame */}
            <div className="relative w-full max-w-md rounded-2xl glass-card overflow-hidden border border-midnight-border/90 shadow-2xl group">
              {/* Top window header bar */}
              <div className="px-4 py-3 bg-midnight-border/40 border-b border-midnight-border flex items-center justify-between">
                <div className="flex items-center gap-1.5">
                  <span className="w-3 h-3 rounded-full bg-rose-500/80"></span>
                  <span className="w-3 h-3 rounded-full bg-amber-500/80"></span>
                  <span className="w-3 h-3 rounded-full bg-emerald-500/80"></span>
                </div>
                <div className="font-mono text-xs text-slate-muted flex items-center gap-1.5">
                  <BrainCircuit className="w-3.5 h-3.5 text-cyber" />
                  <span>sovan-ai-companion.exe</span>
                </div>
                <div className="w-6"></div>
              </div>

              {/* Character Illustration */}
              <div className="relative aspect-[4/3] w-full overflow-hidden bg-midnight">
                <Image
                  src="/images/portfolio-hero.png"
                  alt="Sovan Barik Developer Mascot & AI Companion in futuristic midnight workspace"
                  fill
                  priority
                  className="object-cover object-center group-hover:scale-105 transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-midnight via-transparent to-transparent opacity-80" />

                {/* HUD Overlay Info Badge */}
                <div className="absolute bottom-3 left-3 right-3 p-3 rounded-xl bg-midnight/90 backdrop-blur-md border border-midnight-border text-xs flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <span className="w-2 h-2 rounded-full bg-emerald-400 animate-ping"></span>
                    <span className="text-slate-200 font-mono">Neural Model: Active</span>
                  </div>
                  <span className="text-cyber font-mono font-medium">v1.0.0</span>
                </div>
              </div>

              {/* Floating Tech Chips Bottom Bar */}
              <div className="p-3 bg-midnight-card/80 border-t border-midnight-border/80 flex flex-wrap gap-1.5 justify-center">
                <span className="px-2.5 py-1 rounded-md bg-midnight text-[11px] font-mono text-electric-light border border-electric/30">
                  PyTorch
                </span>
                <span className="px-2.5 py-1 rounded-md bg-midnight text-[11px] font-mono text-cyber border border-cyber/30">
                  Next.js 15
                </span>
                <span className="px-2.5 py-1 rounded-md bg-midnight text-[11px] font-mono text-neon-light border border-neon/30">
                  LangChain
                </span>
                <span className="px-2.5 py-1 rounded-md bg-midnight text-[11px] font-mono text-magenta border border-magenta/30">
                  YOLOv8
                </span>
                <span className="px-2.5 py-1 rounded-md bg-midnight text-[11px] font-mono text-amber-300 border border-amber-300/30">
                  FastAPI
                </span>
              </div>
            </div>

            {/* Floating ambient badge 1 (Top Left) */}
            <div className="absolute -top-6 -left-6 hidden sm:flex items-center gap-2 px-3.5 py-2 rounded-xl bg-midnight-card/90 border border-electric/40 backdrop-blur-md shadow-lg shadow-electric/20 animate-float-slow">
              <Cpu className="w-4 h-4 text-electric-light" />
              <div className="text-xs">
                <span className="text-slate-muted block">Architecture</span>
                <span className="font-mono font-semibold text-white">Edge AI &amp; LLMs</span>
              </div>
            </div>

            {/* Floating ambient badge 2 (Bottom Right) */}
            <div className="absolute -bottom-6 -right-6 hidden sm:flex items-center gap-2 px-3.5 py-2 rounded-xl bg-midnight-card/90 border border-cyber/40 backdrop-blur-md shadow-lg shadow-cyber/20 animate-float-slow [animation-delay:2s]">
              <Code2 className="w-4 h-4 text-cyber" />
              <div className="text-xs">
                <span className="text-slate-muted block">Frontend</span>
                <span className="font-mono font-semibold text-white">TypeScript &amp; React 19</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
