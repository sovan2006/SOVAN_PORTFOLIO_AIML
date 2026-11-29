"use client";

import React from "react";
import Link from "next/link";
import { ArrowUp, Github, Linkedin, Mail, Heart, Sparkles, Terminal } from "lucide-react";

export const Footer: React.FC = () => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer className="border-t border-midnight-border bg-midnight relative overflow-hidden pt-16 pb-12">
      {/* Background ambient gradient glow */}
      <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[600px] h-[250px] bg-electric/5 blur-[120px] pointer-events-none rounded-full" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-10 pb-12 border-b border-midnight-border/70">
          {/* Brand info */}
          <div className="md:col-span-2 space-y-4">
            <div className="flex items-center gap-3">
              <div className="w-9 h-9 rounded-xl bg-gradient-to-tr from-electric via-neon to-cyber p-0.5">
                <div className="w-full h-full bg-midnight rounded-[10px] flex items-center justify-center font-mono font-bold text-cyber text-sm">
                  SB
                </div>
              </div>
              <span className="font-bold text-lg text-white tracking-tight">Sovan Barik</span>
            </div>
            <p className="text-slate-muted text-sm max-w-md leading-relaxed">
              AI/ML Engineer and Full-Stack Developer passionate about designing intelligent agents, scalable RAG architectures, computer vision pipelines, and resilient web platforms.
            </p>
            <div className="flex items-center gap-2 text-xs font-mono text-slate-muted">
              <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></span>
              <span className="text-emerald-400 font-medium">All Systems Operational</span>
              <span className="text-slate-muted">•</span>
              <span>Latency: &lt;15ms</span>
            </div>
          </div>

          {/* Quick Links */}
          <div className="space-y-3">
            <h4 className="text-xs font-mono uppercase tracking-wider text-slate-subtle font-semibold">
              Navigation
            </h4>
            <ul className="space-y-2 text-sm text-slate-muted">
              <li>
                <a href="#about" className="hover:text-cyber transition-colors">
                  About Me
                </a>
              </li>
              <li>
                <a href="#skills" className="hover:text-cyber transition-colors">
                  Technical Skills
                </a>
              </li>
              <li>
                <a href="#projects" className="hover:text-cyber transition-colors">
                  Featured Projects
                </a>
              </li>
              <li>
                <a href="#terminal" className="hover:text-cyber transition-colors">
                  Interactive Terminal
                </a>
              </li>
              <li>
                <a href="#experience" className="hover:text-cyber transition-colors">
                  Experience & Roles
                </a>
              </li>
              <li>
                <a href="#contact" className="hover:text-cyber transition-colors">
                  Get in Touch
                </a>
              </li>
            </ul>
          </div>

          {/* Connect & Social */}
          <div className="space-y-3">
            <h4 className="text-xs font-mono uppercase tracking-wider text-slate-subtle font-semibold">
              Connect
            </h4>
            <div className="flex flex-col space-y-2 text-sm">
              <a
                href="https://github.com/sovan2006"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 text-slate-muted hover:text-white transition-colors"
              >
                <Github className="w-4 h-4 text-slate-subtle" />
                <span>github.com/sovan2006</span>
              </a>
              <a
                href="https://linkedin.com/in/sovan-barik-711bba326"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 text-slate-muted hover:text-white transition-colors"
              >
                <Linkedin className="w-4 h-4 text-electric-light" />
                <span>linkedin.com/in/sovan-barik-711bba326</span>
              </a>
              <a
                href="mailto:sovanbarik07@gmail.com"
                className="flex items-center gap-2 text-slate-muted hover:text-white transition-colors"
              >
                <Mail className="w-4 h-4 text-cyber" />
                <span>sovanbarik07@gmail.com</span>
              </a>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-muted">
          <div>
            © {new Date().getFullYear()} Sovan Barik. All rights reserved.
          </div>
          <div className="flex items-center gap-4">
            <span className="font-mono text-slate-subtle">
              Next.js 15 • React 19 • TypeScript • Tailwind
            </span>
            <button
              onClick={scrollToTop}
              aria-label="Back to top"
              className="p-2 rounded-lg bg-midnight-card border border-midnight-border text-slate-subtle hover:text-white hover:border-electric transition-all"
            >
              <ArrowUp className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
};
