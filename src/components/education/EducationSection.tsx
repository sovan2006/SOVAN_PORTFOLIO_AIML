"use client";

import React from "react";
import { educationData, certificationsData } from "@/data/certificationsData";
import { GraduationCap, Award, Calendar, MapPin, CheckCircle2, Sparkles, ExternalLink } from "lucide-react";

export const EducationSection: React.FC = () => {
  return (
    <section id="education" className="py-24 relative overflow-hidden bg-midnight/90">
      {/* Ambient background glow */}
      <div className="absolute top-1/3 left-1/4 w-[400px] h-[400px] bg-neon/10 blur-[150px] pointer-events-none rounded-full" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto space-y-4 mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-midnight-card border border-midnight-border text-xs font-mono text-cyber">
            <GraduationCap className="w-3.5 h-3.5" />
            <span>ACADEMIC &amp; CREDENTIALS</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
            Education &amp; <span className="text-gradient-electric">Certifications</span>
          </h2>
          <p className="text-slate-subtle text-base sm:text-lg leading-relaxed">
            Formal foundations in Computer Science augmented by continuous industry certifications in Deep Learning, RAG, and Web Engineering.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          {/* Left: Formal Education (5 Cols) */}
          <div className="lg:col-span-5 space-y-6">
            <h3 className="text-lg font-bold text-white flex items-center gap-2 font-mono">
              <GraduationCap className="w-5 h-5 text-electric-light" />
              <span>Academic Degree</span>
            </h3>

            {educationData.map((edu) => (
              <div
                key={edu.id}
                className="glass-card rounded-2xl p-6 border border-midnight-border glass-card-hover space-y-4"
              >
                <div>
                  <h4 className="text-lg font-bold text-white tracking-tight">
                    {edu.degree}
                  </h4>
                  <p className="text-sm font-semibold text-cyber font-mono mt-0.5">
                    {edu.institution}
                  </p>
                  <div className="flex items-center gap-3 text-xs font-mono text-slate-muted mt-2">
                    <span className="flex items-center gap-1">
                      <Calendar className="w-3.5 h-3.5" />
                      {edu.period}
                    </span>
                    <span>•</span>
                    <span className="flex items-center gap-1">
                      <MapPin className="w-3.5 h-3.5" />
                      {edu.location}
                    </span>
                  </div>
                </div>

                <ul className="space-y-2 text-xs sm:text-sm text-slate-subtle leading-relaxed border-t border-midnight-border pt-4">
                  {edu.highlights.map((h, idx) => (
                    <li key={idx} className="flex items-start gap-2">
                      <CheckCircle2 className="w-3.5 h-3.5 text-cyber shrink-0 mt-0.5" />
                      <span>{h}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

          {/* Right: Certifications Grid (7 Cols) */}
          <div className="lg:col-span-7 space-y-6">
            <h3 className="text-lg font-bold text-white flex items-center gap-2 font-mono">
              <Award className="w-5 h-5 text-neon-light" />
              <span>Industry Certifications</span>
            </h3>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {certificationsData.map((cert) => (
                <div
                  key={cert.id}
                  className="glass-card rounded-xl p-5 border border-midnight-border glass-card-hover flex flex-col justify-between"
                >
                  <div className="space-y-2">
                    <div className="flex items-center justify-between text-xs font-mono text-slate-muted">
                      <span className="text-cyber">{cert.issuer}</span>
                      <span>{cert.issueDate}</span>
                    </div>
                    <h4 className="text-base font-bold text-white tracking-tight">
                      {cert.title}
                    </h4>
                  </div>

                  <div className="pt-3 mt-3 border-t border-midnight-border/60">
                    <div className="flex flex-wrap gap-1">
                      {cert.skillsCovered.map((s, idx) => (
                        <span
                          key={idx}
                          className="px-2 py-0.5 rounded bg-midnight text-[10px] font-mono text-slate-subtle border border-midnight-border"
                        >
                          {s}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
