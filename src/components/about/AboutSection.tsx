"use client";

import React from "react";
import { Brain, Sparkles, Layers, ShieldCheck, Cpu, Code2, Rocket, Award } from "lucide-react";

export const AboutSection: React.FC = () => {
  const pillars = [
    {
      icon: <Brain className="w-6 h-6 text-electric-light" />,
      title: "AI/ML & Deep Learning",
      description:
        "Trained in state-of-the-art machine learning algorithms, convolutional neural networks, and computer vision pipelines using PyTorch, OpenCV, and Scikit-Learn. Passionate about turning raw datasets into high-accuracy diagnostic models."
    },
    {
      icon: <Sparkles className="w-6 h-6 text-neon-light" />,
      title: "Generative AI & RAG",
      description:
        "Specialized in architecting Retrieval-Augmented Generation (RAG) platforms with vector databases (ChromaDB, FAISS), LangChain workflows, and hallucination reduction techniques for high-stakes enterprise knowledge."
    },
    {
      icon: <Code2 className="w-6 h-6 text-cyber" />,
      title: "Scalable Full-Stack Systems",
      description:
        "Crafting end-to-end web products using Next.js App Router, React 19, TypeScript, and FastAPI. Focused on sub-second rendering, type-safe API contracts, and intuitive interactive user experiences."
    },
    {
      icon: <ShieldCheck className="w-6 h-6 text-emerald-400" />,
      title: "Rigorous Verification & Engineering",
      description:
        "Following strict engineering principles: model evaluation across imbalanced datasets, automated testing with Vitest, clean architecture separation, and zero-compromise code maintainability."
    }
  ];

  return (
    <section id="about" className="py-24 relative overflow-hidden bg-midnight">
      {/* Background glow */}
      <div className="absolute top-1/2 left-0 w-[400px] h-[400px] bg-electric/10 blur-[150px] pointer-events-none rounded-full" />
      <div className="absolute bottom-0 right-0 w-[350px] h-[350px] bg-neon/10 blur-[130px] pointer-events-none rounded-full" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto space-y-4 mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-midnight-card border border-midnight-border text-xs font-mono text-cyber">
            <Layers className="w-3.5 h-3.5" />
            <span>DISCOVER THE DEVELOPER</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
            Bridging AI Research &amp; <span className="text-gradient-electric">Production Engineering</span>
          </h2>
          <p className="text-slate-subtle text-base sm:text-lg leading-relaxed">
            I am Sovan Barik, an AI/ML Engineer and Full-Stack Developer dedicated to transforming algorithmic models into responsive, intelligent software experiences that solve real-world problems.
          </p>
        </div>

        {/* Narrative & Philosophy */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center mb-16">
          <div className="lg:col-span-7 glass-card rounded-2xl p-6 sm:p-8 space-y-5 border border-midnight-border">
            <h3 className="text-xl font-bold text-white flex items-center gap-2">
              <Rocket className="w-5 h-5 text-electric-light" />
              <span>Engineering Journey &amp; Philosophy</span>
            </h3>
            <p className="text-slate-subtle leading-relaxed text-sm sm:text-base">
              My engineering background spans the full cycle of modern intelligent systems — from curating and standardizing imbalanced training datasets to designing fine-tuned transformer pipelines and wrapping them in elegant, reactive web interfaces.
            </p>
            <p className="text-slate-subtle leading-relaxed text-sm sm:text-base">
              I believe great AI software isn&apos;t just about high validation accuracy; it&apos;s about latency, explainability, graceful failure recovery, and intuitive user ergonomics. Whether optimizing a real-time YOLO safety detection model running on edge hardware or building a document Q&amp;A platform with grounded page citations, my priority is delivering dependable, production-grade solutions.
            </p>
            <div className="pt-2 border-t border-midnight-border flex flex-wrap gap-4 text-xs font-mono text-slate-muted">
              <span className="flex items-center gap-1.5 text-cyber">
                <span className="w-1.5 h-1.5 rounded-full bg-cyber"></span>
                <span>Type Safety First</span>
              </span>
              <span className="flex items-center gap-1.5 text-electric-light">
                <span className="w-1.5 h-1.5 rounded-full bg-electric-light"></span>
                <span>Explainable AI (SHAP)</span>
              </span>
              <span className="flex items-center gap-1.5 text-neon-light">
                <span className="w-1.5 h-1.5 rounded-full bg-neon-light"></span>
                <span>Grounded Citations</span>
              </span>
            </div>
          </div>

          <div className="lg:col-span-5 grid grid-cols-2 gap-4">
            <div className="glass-card rounded-2xl p-5 border border-midnight-border text-center space-y-2">
              <div className="w-10 h-10 mx-auto rounded-xl bg-electric/15 border border-electric/30 flex items-center justify-center text-electric-light">
                <Cpu className="w-5 h-5" />
              </div>
              <div className="text-2xl font-bold font-mono text-white">9+</div>
              <div className="text-xs text-slate-muted">Published AI/ML &amp; Web Repositories</div>
            </div>

            <div className="glass-card rounded-2xl p-5 border border-midnight-border text-center space-y-2">
              <div className="w-10 h-10 mx-auto rounded-xl bg-neon/15 border border-neon/30 flex items-center justify-center text-neon-light">
                <Brain className="w-5 h-5" />
              </div>
              <div className="text-2xl font-bold font-mono text-white">12+</div>
              <div className="text-xs text-slate-muted">Indic Languages Processed</div>
            </div>

            <div className="glass-card rounded-2xl p-5 border border-midnight-border text-center space-y-2">
              <div className="w-10 h-10 mx-auto rounded-xl bg-cyber/15 border border-cyber/30 flex items-center justify-center text-cyber">
                <Sparkles className="w-5 h-5" />
              </div>
              <div className="text-2xl font-bold font-mono text-white">50+ FPS</div>
              <div className="text-xs text-slate-muted">Edge Computer Vision Inference</div>
            </div>

            <div className="glass-card rounded-2xl p-5 border border-midnight-border text-center space-y-2">
              <div className="w-10 h-10 mx-auto rounded-xl bg-emerald-500/15 border border-emerald-500/30 flex items-center justify-center text-emerald-400">
                <Award className="w-5 h-5" />
              </div>
              <div className="text-2xl font-bold font-mono text-white">4+</div>
              <div className="text-xs text-slate-muted">Industry-Standard Certifications</div>
            </div>
          </div>
        </div>

        {/* 4 Core Pillars Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {pillars.map((pillar, idx) => (
            <div
              key={idx}
              className="glass-card rounded-2xl p-6 border border-midnight-border glass-card-hover space-y-3 flex flex-col justify-between"
            >
              <div className="space-y-3">
                <div className="w-12 h-12 rounded-xl bg-midnight border border-midnight-border flex items-center justify-center shadow-inner">
                  {pillar.icon}
                </div>
                <h4 className="text-lg font-bold text-white tracking-tight">{pillar.title}</h4>
                <p className="text-sm text-slate-subtle leading-relaxed">{pillar.description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
