"use client";

import React, { useEffect } from "react";
import Image from "next/image";
import { Project } from "@/types/portfolio";
import { X, Github, ExternalLink, Cpu, CheckCircle2, AlertCircle, Sparkles, Layers, ArrowRight } from "lucide-react";

interface ProjectModalProps {
  project: Project | null;
  onClose: () => void;
}

export const ProjectModal: React.FC<ProjectModalProps> = ({ project, onClose }) => {
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    if (project) {
      document.body.style.overflow = "hidden";
      window.addEventListener("keydown", handleKeyDown);
    }
    return () => {
      document.body.style.overflow = "unset";
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [project, onClose]);

  if (!project) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 overflow-y-auto bg-black/80 backdrop-blur-md animate-in fade-in duration-200">
      {/* Backdrop click */}
      <div className="fixed inset-0" onClick={onClose} />

      {/* Modal Dialog Card */}
      <div className="relative w-full max-w-3xl rounded-2xl glass-card border border-midnight-border bg-midnight-card/95 shadow-2xl p-6 sm:p-8 space-y-6 z-10 max-h-[90vh] overflow-y-auto">
        {/* Top Header */}
        <div className="flex items-start justify-between gap-4 border-b border-midnight-border pb-4">
          <div>
            <div className="flex items-center gap-2 mb-1">
              <span className="px-2.5 py-0.5 rounded text-[11px] font-mono uppercase bg-electric/20 text-electric-light border border-electric/30">
                {project.category}
              </span>
              {project.featured && (
                <span className="px-2.5 py-0.5 rounded text-[11px] font-mono bg-neon/20 text-neon-light border border-neon/30 flex items-center gap-1">
                  <Sparkles className="w-3 h-3" /> Featured
                </span>
              )}
            </div>
            <h3 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight">
              {project.title}
            </h3>
            <p className="text-sm text-cyber font-mono mt-1">{project.tagline}</p>
          </div>

          <button
            onClick={onClose}
            aria-label="Close dialog"
            className="p-2 rounded-xl bg-midnight border border-midnight-border text-slate-muted hover:text-white hover:border-slate-subtle transition-all focus:outline-none"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Large 16:9 Project Cover Visual */}
        {project.imageUrl && (
          <div className="relative w-full aspect-video rounded-xl overflow-hidden bg-midnight border border-midnight-border/80 shadow-inner">
            <Image
              src={project.imageUrl}
              alt={project.imageAlt || `${project.title} - Silver Tech 3D Architecture Visual`}
              fill
              priority
              className="object-cover object-center"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-midnight/60 via-transparent to-transparent pointer-events-none" />
          </div>
        )}

        {/* Metrics Banner */}
        {project.metrics && project.metrics.length > 0 && (
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 p-4 rounded-xl bg-midnight/80 border border-midnight-border/80">
            {project.metrics.map((m, idx) => (
              <div key={idx} className="text-center">
                <div className="text-lg font-bold font-mono text-white text-gradient-electric">{m.value}</div>
                <div className="text-xs text-slate-muted">{m.label}</div>
              </div>
            ))}
          </div>
        )}

        {/* Problem & Solution */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          <div className="p-4 rounded-xl bg-midnight/50 border border-midnight-border space-y-2">
            <div className="flex items-center gap-2 text-rose-400 font-semibold text-sm">
              <AlertCircle className="w-4 h-4" />
              <span>Problem Statement</span>
            </div>
            <p className="text-xs sm:text-sm text-slate-subtle leading-relaxed">
              {project.problem}
            </p>
          </div>

          <div className="p-4 rounded-xl bg-midnight/50 border border-midnight-border space-y-2">
            <div className="flex items-center gap-2 text-emerald-400 font-semibold text-sm">
              <CheckCircle2 className="w-4 h-4" />
              <span>Engineering Solution</span>
            </div>
            <p className="text-xs sm:text-sm text-slate-subtle leading-relaxed">
              {project.solution}
            </p>
          </div>
        </div>

        {/* Architecture & Data Flow */}
        <div className="p-4 rounded-xl bg-midnight/80 border border-midnight-border space-y-2">
          <div className="flex items-center gap-2 text-cyber font-semibold text-sm">
            <Layers className="w-4 h-4" />
            <span>Architecture &amp; Pipeline Flow</span>
          </div>
          <div className="p-3 rounded-lg bg-midnight border border-midnight-border font-mono text-xs text-slate-200 leading-relaxed overflow-x-auto">
            {project.architecture}
          </div>
        </div>

        {/* Key Features */}
        <div className="space-y-2.5">
          <h4 className="text-sm font-semibold text-white uppercase tracking-wider font-mono">
            Key Capabilities &amp; Features
          </h4>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
            {project.keyFeatures.map((feat, idx) => (
              <div key={idx} className="flex items-start gap-2 text-xs sm:text-sm text-slate-subtle">
                <CheckCircle2 className="w-4 h-4 text-cyber shrink-0 mt-0.5" />
                <span>{feat}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Tech Stack Tags */}
        <div className="space-y-2">
          <h4 className="text-xs font-mono uppercase tracking-wider text-slate-muted">
            Technologies &amp; Libraries Used
          </h4>
          <div className="flex flex-wrap gap-2">
            {project.tags.map((tag, idx) => (
              <span
                key={idx}
                className="px-2.5 py-1 rounded-md bg-midnight text-xs font-mono text-slate-subtle border border-midnight-border"
              >
                {tag}
              </span>
            ))}
          </div>
        </div>

        {/* Action Buttons */}
        <div className="pt-4 border-t border-midnight-border flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            <a
              href={project.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="px-5 py-2.5 rounded-xl font-semibold bg-midnight-card border border-midnight-border text-white hover:border-slate-subtle transition-all flex items-center gap-2 text-sm shadow-sm"
            >
              <Github className="w-4 h-4" />
              <span>Source Repository</span>
            </a>

            {project.liveDemoUrl && (
              <a
                href={project.liveDemoUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="px-5 py-2.5 rounded-xl font-semibold bg-gradient-to-r from-electric to-neon text-white hover:scale-[1.02] transition-all flex items-center gap-2 text-sm shadow-md shadow-electric/25"
              >
                <ExternalLink className="w-4 h-4" />
                <span>Live Interactive Demo</span>
              </a>
            )}
          </div>

          <button
            onClick={onClose}
            className="px-4 py-2 rounded-xl text-xs font-mono text-slate-muted hover:text-white transition-colors"
          >
            Close Window
          </button>
        </div>
      </div>
    </div>
  );
};
