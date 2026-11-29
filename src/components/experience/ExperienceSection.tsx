"use client";

import React from "react";
import { experienceData } from "@/data/experienceData";
import { Briefcase, Calendar, MapPin, CheckCircle2 } from "lucide-react";

export const ExperienceSection: React.FC = () => {
  return (
    <section id="experience" className="py-24 relative overflow-hidden bg-midnight">
      {/* Background glow */}
      <div className="absolute top-1/2 right-1/4 w-[400px] h-[400px] bg-electric/10 blur-[150px] pointer-events-none rounded-full" />

      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto space-y-4 mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-midnight-card border border-midnight-border text-xs font-mono text-electric-light">
            <Briefcase className="w-3.5 h-3.5" />
            <span>CAREER PROGRESSION</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
            Work Experience &amp; <span className="text-gradient-electric">Engineering Roles</span>
          </h2>
          <p className="text-slate-subtle text-base sm:text-lg leading-relaxed">
            A track record of engineering intelligent systems, machine learning pipelines, and modern web platforms.
          </p>
        </div>

        {/* Timeline */}
        <div className="space-y-8 relative before:absolute before:inset-0 before:left-5 sm:before:left-8 before:w-0.5 before:bg-midnight-border">
          {experienceData.map((item, idx) => (
            <div key={item.id} className="relative flex items-start gap-6 sm:gap-10 group">
              {/* Timeline marker */}
              <div className="w-10 sm:w-16 flex items-center justify-center shrink-0">
                <div className="w-10 h-10 rounded-full bg-midnight-card border-2 border-electric flex items-center justify-center text-electric-light group-hover:border-cyber group-hover:scale-110 transition-all shadow-md shadow-electric/20 z-10">
                  <Briefcase className="w-4 h-4" />
                </div>
              </div>

              {/* Card */}
              <div className="flex-1 glass-card rounded-2xl p-6 sm:p-8 border border-midnight-border glass-card-hover space-y-4">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-midnight-border pb-4">
                  <div>
                    <h3 className="text-xl font-bold text-white tracking-tight">
                      {item.role}
                    </h3>
                    <p className="text-sm font-semibold text-cyber font-mono mt-0.5">
                      {item.company}
                    </p>
                  </div>
                  <div className="flex flex-wrap items-center gap-3 text-xs font-mono text-slate-muted">
                    <span className="flex items-center gap-1">
                      <Calendar className="w-3.5 h-3.5 text-slate-subtle" />
                      {item.period}
                    </span>
                    <span className="flex items-center gap-1">
                      <MapPin className="w-3.5 h-3.5 text-slate-subtle" />
                      {item.location}
                    </span>
                    <span className="px-2 py-0.5 rounded bg-electric/15 text-electric-light border border-electric/30">
                      {item.type}
                    </span>
                  </div>
                </div>

                {/* Bullets */}
                <ul className="space-y-2 text-sm text-slate-subtle leading-relaxed">
                  {item.description.map((point, pIdx) => (
                    <li key={pIdx} className="flex items-start gap-2.5">
                      <CheckCircle2 className="w-4 h-4 text-cyber shrink-0 mt-0.5" />
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>

                {/* Tech Chips */}
                <div className="pt-2 flex flex-wrap gap-1.5">
                  {item.technologies.map((tech, tIdx) => (
                    <span
                      key={tIdx}
                      className="px-2.5 py-1 rounded-md bg-midnight text-xs font-mono text-slate-muted border border-midnight-border"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
