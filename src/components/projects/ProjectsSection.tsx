"use client";

import React, { useState, useMemo } from "react";
import { projectsData } from "@/data/projectsData";
import { Project, ProjectCategory } from "@/types/portfolio";
import { ProjectCard } from "./ProjectCard";
import { ProjectModal } from "./ProjectModal";
import { Search, FolderGit2, Sparkles, Filter, Code2 } from "lucide-react";

export const ProjectsSection: React.FC = () => {
  const [selectedCategory, setSelectedCategory] = useState<string>("all");
  const [searchQuery, setSearchQuery] = useState<string>("");
  const [activeModalProject, setActiveModalProject] = useState<Project | null>(null);

  const categories = [
    { id: "all", label: "All Projects" },
    { id: "nlp-rag", label: "Generative AI & RAG" },
    { id: "computer-vision", label: "Computer Vision" },
    { id: "ai-ml", label: "Machine Learning & Anomaly" }
  ];

  const filteredProjects = useMemo(() => {
    return projectsData.filter((project) => {
      // Category filter
      if (selectedCategory !== "all" && project.category !== selectedCategory) {
        return false;
      }
      // Search query
      if (searchQuery.trim()) {
        const q = searchQuery.toLowerCase();
        const matchesTitle = project.title.toLowerCase().includes(q);
        const matchesDesc = project.description.toLowerCase().includes(q);
        const matchesTag = project.tags.some((t) => t.toLowerCase().includes(q));
        if (!matchesTitle && !matchesDesc && !matchesTag) {
          return false;
        }
      }
      return true;
    });
  }, [selectedCategory, searchQuery]);

  return (
    <section id="projects" className="py-24 relative overflow-hidden bg-midnight">
      {/* Background radial glow */}
      <div className="absolute top-1/4 left-1/3 w-[500px] h-[500px] bg-electric/10 blur-[170px] pointer-events-none rounded-full" />
      <div className="absolute bottom-1/3 right-1/4 w-[450px] h-[450px] bg-neon/10 blur-[160px] pointer-events-none rounded-full" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto space-y-4 mb-12">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-midnight-card border border-midnight-border text-xs font-mono text-cyber">
            <FolderGit2 className="w-3.5 h-3.5" />
            <span>PORTFOLIO SHOWCASE</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
            Featured <span className="text-gradient-electric">AI &amp; Engineering</span> Systems
          </h2>
          <p className="text-slate-subtle text-base sm:text-lg leading-relaxed">
            Production-grade implementations addressing complex challenges in autonomous interviews, enterprise RAG, multilingual Indic NLP, real-time edge vision, and fraud anomaly detection.
          </p>
        </div>

        {/* Filter Tabs & Search */}
        <div className="flex flex-col md:flex-row items-center justify-between gap-4 mb-10">
          {/* Tabs */}
          <div className="flex flex-wrap items-center justify-center gap-2">
            {categories.map((cat) => (
              <button
                key={cat.id}
                onClick={() => setSelectedCategory(cat.id)}
                className={`px-4 py-2 rounded-xl text-xs font-medium transition-all ${
                  selectedCategory === cat.id
                    ? "bg-electric text-white shadow-md shadow-electric/30 border border-electric-light"
                    : "bg-midnight-card text-slate-subtle border border-midnight-border hover:text-white hover:border-slate-subtle"
                }`}
              >
                {cat.label}
              </button>
            ))}
          </div>

          {/* Search Input */}
          <div className="relative w-full md:w-72">
            <Search className="w-4 h-4 text-slate-muted absolute left-3 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              placeholder="Search by tech or title..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-9 pr-4 py-2 text-xs rounded-xl bg-midnight-card border border-midnight-border text-white placeholder-slate-muted focus:outline-none focus:border-cyber/60 focus:ring-1 focus:ring-cyber transition-all font-mono"
            />
          </div>
        </div>

        {/* Projects Grid */}
        {filteredProjects.length === 0 ? (
          <div className="glass-card rounded-2xl p-12 text-center border border-midnight-border space-y-3">
            <Filter className="w-8 h-8 text-slate-muted mx-auto" />
            <h3 className="text-lg font-bold text-white">No matching projects found</h3>
            <p className="text-sm text-slate-muted">
              Try adjusting your search criteria or switch back to &quot;All Projects&quot;.
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredProjects.map((project) => (
              <ProjectCard
                key={project.id}
                project={project}
                onOpenModal={(p) => setActiveModalProject(p)}
              />
            ))}
          </div>
        )}

        {/* Deep Dive Modal */}
        <ProjectModal
          project={activeModalProject}
          onClose={() => setActiveModalProject(null)}
        />
      </div>
    </section>
  );
};
