"use client";

import React, { useState, useMemo } from "react";
import { skillsData } from "@/data/skillsData";
import { SkillCategory } from "@/types/portfolio";
import { Search, Code2, Cpu, Database, Cloud, Terminal, Sparkles, Filter } from "lucide-react";

export const SkillsSection: React.FC = () => {
  const [selectedCategory, setSelectedCategory] = useState<string>("all");
  const [searchQuery, setSearchQuery] = useState<string>("");

  const categories = [
    { id: "all", label: "All Skills" },
    { id: "ai-ml", label: "AI & ML" },
    { id: "deep-learning-vision", label: "Deep Learning & Vision" },
    { id: "nlp-rag", label: "GenAI & RAG" },
    { id: "fullstack-backend", label: "Full-Stack & Backend" },
    { id: "databases", label: "Databases & Vector" },
    { id: "devops-tools", label: "DevOps & Cloud" }
  ];

  const filteredGroups = useMemo(() => {
    return skillsData
      .filter((group) => {
        if (selectedCategory !== "all" && group.id !== selectedCategory) {
          return false;
        }
        return true;
      })
      .map((group) => {
        if (!searchQuery.trim()) return group;
        const q = searchQuery.toLowerCase();
        const matchingSkills = group.skills.filter((skill) =>
          skill.name.toLowerCase().includes(q)
        );
        return {
          ...group,
          skills: matchingSkills
        };
      })
      .filter((group) => group.skills.length > 0);
  }, [selectedCategory, searchQuery]);

  const totalFilteredSkills = useMemo(() => {
    return filteredGroups.reduce((acc, g) => acc + g.skills.length, 0);
  }, [filteredGroups]);

  return (
    <section id="skills" className="py-24 relative overflow-hidden bg-midnight/90">
      {/* Background ambient lighting */}
      <div className="absolute top-1/3 right-1/4 w-[400px] h-[400px] bg-electric/10 blur-[150px] pointer-events-none rounded-full" />
      <div className="absolute bottom-1/4 left-1/4 w-[400px] h-[400px] bg-cyber/10 blur-[150px] pointer-events-none rounded-full" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto space-y-4 mb-12">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-midnight-card border border-midnight-border text-xs font-mono text-electric-light">
            <Cpu className="w-3.5 h-3.5" />
            <span>TECHNICAL PROFICIENCY</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
            Tools, Frameworks &amp; <span className="text-gradient-electric">Core Technologies</span>
          </h2>
          <p className="text-slate-subtle text-base sm:text-lg leading-relaxed">
            A comprehensive, verified inventory of programming languages, machine learning frameworks, data architectures, and developer tooling.
          </p>
        </div>

        {/* Filter Tabs & Search Bar */}
        <div className="flex flex-col md:flex-row items-center justify-between gap-4 mb-10">
          {/* Category Tabs */}
          <div className="flex flex-wrap items-center justify-center gap-2">
            {categories.map((cat) => (
              <button
                key={cat.id}
                onClick={() => setSelectedCategory(cat.id)}
                className={`px-3.5 py-1.5 rounded-lg text-xs font-medium transition-all ${
                  selectedCategory === cat.id
                    ? "bg-electric text-white shadow-md shadow-electric/30 border border-electric-light"
                    : "bg-midnight-card/80 text-slate-subtle border border-midnight-border hover:text-white hover:border-slate-subtle"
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
              placeholder="Search skill (e.g. PyTorch)..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-9 pr-4 py-2 text-xs rounded-xl bg-midnight-card border border-midnight-border text-white placeholder-slate-muted focus:outline-none focus:border-cyber/60 focus:ring-1 focus:ring-cyber transition-all font-mono"
            />
          </div>
        </div>

        {/* Skills Groups Display */}
        {filteredGroups.length === 0 ? (
          <div className="glass-card rounded-2xl p-12 text-center border border-midnight-border space-y-3">
            <Filter className="w-8 h-8 text-slate-muted mx-auto" />
            <h3 className="text-lg font-bold text-white">No matching skills found</h3>
            <p className="text-sm text-slate-muted">
              Try searching for a different keyword or select &quot;All Skills&quot;.
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredGroups.map((group) => (
              <div
                key={group.id}
                className="glass-card rounded-2xl p-6 border border-midnight-border glass-card-hover flex flex-col justify-between"
              >
                <div className="space-y-4">
                  <div>
                    <h3 className="text-lg font-bold text-white tracking-tight flex items-center justify-between">
                      <span>{group.title}</span>
                      <span className="text-xs font-mono text-slate-muted">
                        {group.skills.length} skills
                      </span>
                    </h3>
                    <p className="text-xs text-slate-muted mt-1 leading-relaxed">
                      {group.description}
                    </p>
                  </div>

                  {/* Skill Badges */}
                  <div className="flex flex-wrap gap-2 pt-2">
                    {group.skills.map((skill, sIdx) => {
                      const isAdvanced = skill.level === "Advanced";
                      return (
                        <div
                          key={sIdx}
                          className={`px-3 py-1.5 rounded-lg text-xs font-mono flex items-center gap-1.5 transition-all ${
                            skill.highlight
                              ? "bg-midnight-border/70 border border-cyber/50 text-white shadow-sm shadow-cyber/20"
                              : "bg-midnight/70 border border-midnight-border text-slate-subtle hover:text-white"
                          }`}
                        >
                          {skill.highlight && (
                            <span className="w-1.5 h-1.5 rounded-full bg-cyber animate-pulse"></span>
                          )}
                          <span>{skill.name}</span>
                          <span
                            className={`text-[10px] ml-1 px-1.5 py-0.2 rounded ${
                              isAdvanced
                                ? "bg-electric/20 text-electric-light"
                                : "bg-midnight-card text-slate-muted"
                            }`}
                          >
                            {skill.level}
                          </span>
                        </div>
                      );
                    })}
                  </div>
                </div>

                <div className="pt-4 mt-4 border-t border-midnight-border/60 flex items-center justify-between text-[11px] font-mono text-slate-muted">
                  <span className="text-slate-muted">Proficiency Standard</span>
                  <span className="text-emerald-400">Production Verified</span>
                </div>
              </div>
            ))}
          </div>
        )}

        {/* Bottom Banner */}
        <div className="mt-12 p-4 rounded-xl bg-midnight-card/50 border border-midnight-border text-center text-xs font-mono text-slate-subtle">
          Showing <span className="text-cyber font-bold">{totalFilteredSkills}</span> technical competencies across modern AI engineering, deep learning, and full-stack software development.
        </div>
      </div>
    </section>
  );
};
