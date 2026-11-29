"use client";

import React from "react";
import Image from "next/image";
import { Project } from "@/types/portfolio";
import { Github, ExternalLink, Sparkles, Layers, ArrowRight, CheckCircle2 } from "lucide-react";

interface ProjectCardProps {
  project: Project;
  onOpenModal: (project: Project) => void;
}

export const ProjectCard: React.FC<ProjectCardProps> = ({ project, onOpenModal }) => {
  return (
    <div className="glass-card rounded-2xl p-6 border border-midnight-border glass-card-hover flex flex-col justify-between h-full group relative overflow-hidden">
      {/* Top ambient highlight line on hover */}
      <div className="absolute top-0 left-0 right-0 h-[2px] bg-gradient-to-r from-transparent via-electric/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />

      {/* Optional 16:9 Project Visual Cover */}
      {project.imageUrl && (
        <div className="relative w-full aspect-video rounded-xl overflow-hidden mb-4 bg-midnight-card border border-midnight-border/70">
          <Image
            src={project.imageUrl}
            alt={project.imageAlt || `${project.title} cover image`}
            fill
            sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
            className="object-cover object-center transform transition-transform duration-500 ease-out group-hover:scale-105"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-midnight/80 via-transparent to-transparent pointer-events-none" />
        </div>
      )}

      <div className="space-y-4">
        {/* Category & Status Banner */}
        <div className="flex items-center justify-between gap-2">
          <span className="px-2.5 py-0.5 rounded-full text-[11px] font-mono uppercase tracking-wider bg-midnight-border/80 text-cyber border border-cyber/30">
            {project.category}
          </span>
          {project.featured && (
            <span className="px-2.5 py-0.5 rounded-full text-[11px] font-mono bg-neon/20 text-neon-light border border-neon/30 flex items-center gap-1">
              <Sparkles className="w-3 h-3" /> Featured
            </span>
          )}
        </div>

        {/* Project Title & Tagline */}
        <div>
          <h3 className="text-xl font-bold text-white tracking-tight group-hover:text-cyber transition-colors">
            {project.title}
          </h3>
          <p className="text-xs font-mono text-slate-muted mt-1 leading-snug">
            {project.tagline}
          </p>
        </div>

        {/* Description */}
        <p className="text-sm text-slate-subtle leading-relaxed line-clamp-3">
          {project.description}
        </p>

        {/* Key Metrics Chips */}
        {project.metrics && project.metrics.length > 0 && (
          <div className="grid grid-cols-3 gap-2 py-2 px-3 rounded-xl bg-midnight/80 border border-midnight-border text-center">
            {project.metrics.map((m, idx) => (
              <div key={idx}>
                <div className="text-xs font-bold font-mono text-white text-gradient-electric">{m.value}</div>
                <div className="text-[10px] text-slate-muted truncate">{m.label}</div>
              </div>
            ))}
          </div>
        )}

        {/* Tech Stack Tags */}
        <div className="flex flex-wrap gap-1.5 pt-1">
          {project.tags.slice(0, 5).map((tag, idx) => (
            <span
              key={idx}
              className="px-2 py-0.5 rounded bg-midnight text-[11px] font-mono text-slate-muted border border-midnight-border"
            >
              {tag}
            </span>
          ))}
          {project.tags.length > 5 && (
            <span className="px-1.5 py-0.5 text-[10px] font-mono text-slate-muted">
              +{project.tags.length - 5}
            </span>
          )}
        </div>
      </div>

      {/* Action Buttons */}
      <div className="pt-5 mt-5 border-t border-midnight-border/70 flex items-center justify-between gap-2">
        <button
          onClick={() => onOpenModal(project)}
          className="text-xs font-mono text-electric-light hover:text-white flex items-center gap-1.5 group/btn transition-colors focus:outline-none"
        >
          <span>Deep Dive</span>
          <ArrowRight className="w-3.5 h-3.5 group-hover/btn:translate-x-1 transition-transform" />
        </button>

        <div className="flex items-center gap-2">
          <a
            href={project.githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`View ${project.title} on GitHub`}
            className="p-2 rounded-lg bg-midnight border border-midnight-border text-slate-muted hover:text-white hover:border-slate-subtle transition-all"
          >
            <Github className="w-4 h-4" />
          </a>

          {project.liveDemoUrl && (
            <a
              href={project.liveDemoUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`Open live demo for ${project.title}`}
              className="p-2 rounded-lg bg-midnight border border-midnight-border text-cyber hover:text-white hover:border-cyber transition-all"
            >
              <ExternalLink className="w-4 h-4" />
            </a>
          )}
        </div>
      </div>
    </div>
  );
};
