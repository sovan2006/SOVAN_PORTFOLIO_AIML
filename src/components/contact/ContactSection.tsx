"use client";

import React, { useState } from "react";
import { Mail, Send, CheckCircle2, AlertCircle, Copy, Check, MapPin, Clock, Github, Linkedin, Sparkles } from "lucide-react";

export const ContactSection: React.FC = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
    honeypot: ""
  });

  const [status, setStatus] = useState<"idle" | "submitting" | "success" | "error">("idle");
  const [feedbackMsg, setFeedbackMsg] = useState("");
  const [copiedEmail, setCopiedEmail] = useState(false);

  const handleCopyEmail = () => {
    navigator.clipboard.writeText("sovanbarik07@gmail.com");
    setCopiedEmail(true);
    setTimeout(() => setCopiedEmail(false), 2000);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus("submitting");
    setFeedbackMsg("");

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData)
      });

      const data = await res.json();

      if (res.ok && data.success) {
        setStatus("success");
        setFeedbackMsg(data.message || "Your message has been sent successfully!");
        setFormData({ name: "", email: "", subject: "", message: "", honeypot: "" });
      } else {
        setStatus("error");
        setFeedbackMsg(data.error || "Failed to submit message. Please try again or email directly.");
      }
    } catch (err) {
      setStatus("error");
      setFeedbackMsg("Network error. Please reach out to sovanbarik07@gmail.com directly.");
    }
  };

  return (
    <section id="contact" className="py-24 relative overflow-hidden bg-midnight">
      {/* Background ambient lighting */}
      <div className="absolute top-1/3 left-1/3 w-[500px] h-[500px] bg-electric/15 blur-[160px] pointer-events-none rounded-full" />
      <div className="absolute bottom-1/4 right-1/4 w-[450px] h-[450px] bg-neon/15 blur-[160px] pointer-events-none rounded-full" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto space-y-4 mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-midnight-card border border-midnight-border text-xs font-mono text-cyber">
            <Mail className="w-3.5 h-3.5" />
            <span>START A CONVERSATION</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
            Let&apos;s Build Something <span className="text-gradient-electric">Exceptional</span>
          </h2>
          <p className="text-slate-subtle text-base sm:text-lg leading-relaxed">
            Whether you have an AI/ML engineering role, a RAG system challenge, or a contract project, my inbox is open.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left Column: Direct Info Cards (5 Cols) */}
          <div className="lg:col-span-5 space-y-6">
            {/* Quick Email Card */}
            <div className="glass-card rounded-2xl p-6 border border-midnight-border space-y-4">
              <div className="flex items-center justify-between">
                <span className="text-xs font-mono uppercase tracking-wider text-slate-muted">Direct Email</span>
                <span className="flex h-2 w-2 relative">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
                </span>
              </div>
              <div className="flex items-center justify-between p-3.5 rounded-xl bg-midnight border border-midnight-border">
                <span className="font-mono text-sm text-white select-all">sovanbarik07@gmail.com</span>
                <button
                  onClick={handleCopyEmail}
                  aria-label="Copy email address"
                  className="p-2 rounded-lg bg-midnight-card hover:bg-midnight-border text-slate-muted hover:text-white transition-colors"
                >
                  {copiedEmail ? <Check className="w-4 h-4 text-emerald-400" /> : <Copy className="w-4 h-4" />}
                </button>
              </div>
              <p className="text-xs text-slate-muted">
                Typical reply turnaround is under 24 hours.
              </p>
            </div>

            {/* Availability & Location */}
            <div className="glass-card rounded-2xl p-6 border border-midnight-border space-y-4">
              <h4 className="text-sm font-semibold text-white font-mono uppercase tracking-wider">
                Availability &amp; Location
              </h4>
              <div className="space-y-3 text-sm text-slate-subtle">
                <div className="flex items-center gap-3">
                  <MapPin className="w-4 h-4 text-cyber shrink-0" />
                  <span>India (IST, UTC+5:30) • Open to Global Remote</span>
                </div>
                <div className="flex items-center gap-3">
                  <Clock className="w-4 h-4 text-electric-light shrink-0" />
                  <span>Available for Full-Time Roles, Contracts &amp; Advisory</span>
                </div>
                <div className="flex items-center gap-3">
                  <Sparkles className="w-4 h-4 text-neon-light shrink-0" />
                  <span>Specialties: AI/ML, LLM/RAG, Edge Vision, Next.js</span>
                </div>
              </div>
            </div>

            {/* Social Links Card */}
            <div className="glass-card rounded-2xl p-6 border border-midnight-border space-y-4">
              <h4 className="text-sm font-semibold text-white font-mono uppercase tracking-wider">
                Professional Networks
              </h4>
              <div className="grid grid-cols-2 gap-3">
                <a
                  href="https://github.com/sovan2006"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-3 rounded-xl bg-midnight border border-midnight-border flex items-center gap-2.5 text-slate-subtle hover:text-white hover:border-slate-subtle transition-all text-sm font-mono"
                >
                  <Github className="w-4 h-4 text-slate-muted" />
                  <span>GitHub</span>
                </a>
                <a
                  href="https://linkedin.com/in/sovan-barik-711bba326"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-3 rounded-xl bg-midnight border border-midnight-border flex items-center gap-2.5 text-slate-subtle hover:text-white hover:border-electric transition-all text-sm font-mono"
                >
                  <Linkedin className="w-4 h-4 text-electric-light" />
                  <span>LinkedIn</span>
                </a>
              </div>
            </div>
          </div>

          {/* Right Column: Interactive Form (7 Cols) */}
          <div className="lg:col-span-7 glass-card rounded-2xl p-6 sm:p-8 border border-midnight-border shadow-2xl relative">
            <h3 className="text-xl font-bold text-white tracking-tight mb-2">
              Send a Message
            </h3>
            <p className="text-xs text-slate-muted mb-6 font-mono">
              All messages are sanitized and delivered securely.
            </p>

            {/* Form */}
            <form onSubmit={handleSubmit} className="space-y-4">
              {/* Spam honeypot hidden field */}
              <input
                type="text"
                name="honeypot"
                value={formData.honeypot}
                onChange={(e) => setFormData({ ...formData, honeypot: e.target.value })}
                className="hidden"
                tabIndex={-1}
                autoComplete="off"
              />

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {/* Name */}
                <div className="space-y-1.5">
                  <label className="text-xs font-mono text-slate-subtle">
                    Your Name <span className="text-electric-light">*</span>
                  </label>
                  <input
                    type="text"
                    required
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    placeholder="e.g. Alex Chen"
                    className="w-full px-4 py-2.5 rounded-xl bg-midnight border border-midnight-border text-white text-sm placeholder-slate-600 focus:outline-none focus:border-cyber/60 focus:ring-1 focus:ring-cyber transition-all font-mono"
                  />
                </div>

                {/* Email */}
                <div className="space-y-1.5">
                  <label className="text-xs font-mono text-slate-subtle">
                    Email Address <span className="text-electric-light">*</span>
                  </label>
                  <input
                    type="email"
                    required
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    placeholder="e.g. alex@company.com"
                    className="w-full px-4 py-2.5 rounded-xl bg-midnight border border-midnight-border text-white text-sm placeholder-slate-600 focus:outline-none focus:border-cyber/60 focus:ring-1 focus:ring-cyber transition-all font-mono"
                  />
                </div>
              </div>

              {/* Subject */}
              <div className="space-y-1.5">
                <label className="text-xs font-mono text-slate-subtle">
                  Subject <span className="text-electric-light">*</span>
                </label>
                <input
                  type="text"
                  required
                  value={formData.subject}
                  onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                  placeholder="e.g. AI/ML Engineering Collaboration"
                  className="w-full px-4 py-2.5 rounded-xl bg-midnight border border-midnight-border text-white text-sm placeholder-slate-600 focus:outline-none focus:border-cyber/60 focus:ring-1 focus:ring-cyber transition-all font-mono"
                />
              </div>

              {/* Message Body */}
              <div className="space-y-1.5">
                <label className="text-xs font-mono text-slate-subtle">
                  Message <span className="text-electric-light">*</span>
                </label>
                <textarea
                  required
                  rows={5}
                  value={formData.message}
                  onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                  placeholder="Describe your project, role, or technical inquiry..."
                  className="w-full px-4 py-2.5 rounded-xl bg-midnight border border-midnight-border text-white text-sm placeholder-slate-600 focus:outline-none focus:border-cyber/60 focus:ring-1 focus:ring-cyber transition-all font-mono resize-none"
                />
              </div>

              {/* Status alerts */}
              {status === "success" && (
                <div className="p-3.5 rounded-xl bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 text-xs flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 shrink-0" />
                  <span>{feedbackMsg}</span>
                </div>
              )}

              {status === "error" && (
                <div className="p-3.5 rounded-xl bg-rose-500/10 border border-rose-500/30 text-rose-400 text-xs flex items-center gap-2">
                  <AlertCircle className="w-4 h-4 shrink-0" />
                  <span>{feedbackMsg}</span>
                </div>
              )}

              {/* Submit button */}
              <button
                type="submit"
                disabled={status === "submitting"}
                className="w-full py-3.5 rounded-xl font-semibold bg-gradient-to-r from-electric to-neon text-white shadow-lg shadow-electric/25 hover:shadow-electric/40 hover:scale-[1.01] active:scale-[0.99] transition-all flex items-center justify-center gap-2 text-sm disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {status === "submitting" ? (
                  <>
                    <span className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin"></span>
                    <span>Transmitting Message...</span>
                  </>
                ) : (
                  <>
                    <Send className="w-4 h-4" />
                    <span>Send Message</span>
                  </>
                )}
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
};
