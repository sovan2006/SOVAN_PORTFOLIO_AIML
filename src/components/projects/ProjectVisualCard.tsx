"use client";

import React, { useState } from "react";
import Image from "next/image";
import { Project } from "@/types/portfolio";
import { Github, ExternalLink, ArrowRight, Sparkles } from "lucide-react";

export interface ProjectVisualCardProps {
  project: Project;
  onOpenModal: (project: Project) => void;
  priority?: boolean;
}

export const ProjectVisualCard: React.FC<ProjectVisualCardProps> = ({
  project,
  onOpenModal,
  priority = false
}) => {
  const [imageLoaded, setImageLoaded] = useState(false);
  const [imageError, setImageError] = useState(false);

  const imageUrl = project.imageUrl || "/assets/projects/plant-disease-detection.jpg";
  const imageAlt = project.imageAlt || `${project.title} - 3D architecture visual illustration`;

  return (
    <article
      onClick={() => onOpenModal(project)}
      className="group relative flex flex-col justify-between rounded-2xl bg-slate-900/40 border border-slate-800/80 hover:border-sky-400/50 hover:shadow-[0_12px_36px_rgba(186,230,253,0.08)] transition-all duration-300 overflow-hidden cursor-pointer backdrop-blur-sm"
      role="button"
      tabIndex={0}
      onKeyDown={(e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          onOpenModal(project);
        }
      }}
      aria-label={`View case study for ${project.title}`}
    >
      {/* Top subtle highlight border line on hover */}
      <div className="absolute top-0 left-0 right-0 h-[2px] bg-gradient-to-r from-transparent via-sky-400/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 z-10" />

      {/* 16:9 Visual Cover Frame */}
      <div className="relative w-full aspect-video overflow-hidden bg-slate-950/80 border-b border-slate-800/60">
        {!imageError ? (
          <Image
            src={imageUrl}
            alt={imageAlt}
            fill
            sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
            priority={priority}
            className={`object-cover object-center transform transition-transform duration-500 ease-out group-hover:scale-105 ${
              imageLoaded ? "opacity-100 blur-0" : "opacity-0 blur-sm"
            }`}
            onLoad={() => setImageLoaded(true)}
            onError={() => setImageError(true)}
          />
        ) : (
          <div className="w-full h-full flex flex-col items-center justify-center bg-slate-900 text-slate-500 text-xs font-mono">
            <span>{project.title}</span>
            <span className="text-[10px] text-slate-600 mt-1">Silver Tech Visual</span>
          </div>
        )}

        {/* Ambient Gradient Vignette */}
        <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/20 to-transparent opacity-60 group-hover:opacity-40 transition-opacity pointer-events-none" />

        {/* Category Pill Tag Overlay */}
        <div className="absolute top-3 left-3 z-10 flex items-center gap-2">
          <span className="px-2.5 py-1 rounded-full text-[10px] font-mono uppercase tracking-wider bg-slate-900/90 text-sky-300 border border-sky-400/30 backdrop-blur-md shadow-sm">
            {project.category}
          </span>
          {project.featured && (
            <span className="px-2 py-0.5 rounded-full text-[10px] font-mono bg-indigo-500/20 text-indigo-200 border border-indigo-400/30 flex items-center gap-1 backdrop-blur-md">
              <Sparkles className="w-2.5 h-2.5 text-indigo-300" /> Featured
            </span>
          )}
        </div>
      </div>

      {/* Content Area */}
      <div className="p-6 flex flex-col justify-between flex-grow space-y-4">
        <div className="space-y-2.5">
          <h3 className="text-xl font-bold text-slate-100 tracking-tight group-hover:text-sky-300 transition-colors">
            {project.title}
          </h3>

          <p className="text-xs font-mono text-slate-400 leading-relaxed line-clamp-1">
            {project.tagline}
          </p>

          <p className="text-sm text-slate-300/80 leading-relaxed line-clamp-2">
            {project.problem}
          </p>
        </div>

        {/* Metric Badges */}
        {project.metrics && project.metrics.length > 0 && (
          <div className="grid grid-cols-3 gap-2 py-2 px-3 rounded-xl bg-slate-950/60 border border-slate-800/80 text-center">
            {project.metrics.map((m, idx) => (
              <div key={idx} className="truncate">
                <div className="text-xs font-bold font-mono text-sky-300 truncate">
                  {m.value}
                </div>
                <div className="text-[10px] text-slate-400 truncate">
                  {m.label}
                </div>
              </div>
            ))}
          </div>
        )}

        {/* Tech Stack Chips */}
        <div className="flex flex-wrap gap-1.5 pt-1">
          {project.tags.slice(0, 5).map((tag, idx) => (
            <span
              key={idx}
              className="px-2 py-0.5 rounded bg-slate-950/80 text-[10px] font-mono text-slate-400 border border-slate-800/80 group-hover:border-slate-700 transition-colors"
            >
              {tag}
            </span>
          ))}
          {project.tags.length > 5 && (
            <span className="px-1.5 py-0.5 text-[10px] font-mono text-slate-500">
              +{project.tags.length - 5}
            </span>
          )}
        </div>

        {/* Action Row */}
        <div className="pt-4 mt-2 border-t border-slate-800/60 flex items-center justify-between">
          <span className="text-xs font-mono text-sky-400 group-hover:text-sky-300 flex items-center gap-1.5 transition-colors">
            <span>Explore Case Study</span>
            <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
          </span>

          <div className="flex items-center gap-2" onClick={(e) => e.stopPropagation()}>
            <a
              href={project.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`View ${project.title} on GitHub`}
              className="p-2 rounded-lg bg-slate-950 border border-slate-800 text-slate-400 hover:text-white hover:border-slate-600 transition-colors"
            >
              <Github className="w-3.5 h-3.5" />
            </a>

            {project.liveDemoUrl && (
              <a
                href={project.liveDemoUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`View live demo of ${project.title}`}
                className="p-2 rounded-lg bg-slate-950 border border-slate-800 text-sky-400 hover:text-white hover:border-sky-400 transition-colors"
              >
                <ExternalLink className="w-3.5 h-3.5" />
              </a>
            )}
          </div>
        </div>
      </div>
    </article>
  );
};
