"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { Terminal, Menu, X, FileText, Sparkles, ExternalLink } from "lucide-react";

export const Navbar: React.FC = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("hero");

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);

      const sections = ["hero", "about", "skills", "projects", "terminal", "experience", "education", "contact"];
      const current = sections.find((section) => {
        const el = document.getElementById(section);
        if (el) {
          const rect = el.getBoundingClientRect();
          return rect.top <= 150 && rect.bottom >= 150;
        }
        return false;
      });
      if (current) {
        setActiveSection(current);
      }
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navLinks = [
    { name: "About", href: "#about" },
    { name: "Skills", href: "#skills" },
    { name: "Projects", href: "#projects" },
    { name: "Terminal", href: "#terminal" },
    { name: "Experience", href: "#experience" },
    { name: "Contact", href: "#contact" }
  ];

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled
          ? "glass-nav py-3 shadow-lg shadow-black/40"
          : "bg-transparent py-5"
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between">
        {/* Brand Logo */}
        <Link
          href="#hero"
          className="flex items-center gap-3 group focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyber"
        >
          <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-electric via-neon to-cyber p-0.5 shadow-md shadow-electric/30 group-hover:scale-105 transition-transform">
            <div className="w-full h-full bg-midnight rounded-[10px] flex items-center justify-center">
              <span className="font-mono font-bold text-cyber text-lg group-hover:text-white transition-colors">SB</span>
            </div>
          </div>
          <div>
            <div className="flex items-center gap-1.5">
              <span className="font-bold text-white tracking-tight text-base sm:text-lg group-hover:text-cyber transition-colors">
                Sovan Barik
              </span>
              <span className="w-1.5 h-1.5 rounded-full bg-cyber animate-pulse"></span>
            </div>
            <p className="text-xs text-slate-muted font-mono hidden sm:block">AI/ML & Full-Stack</p>
          </div>
        </Link>

        {/* Desktop Navigation Links */}
        <nav className="hidden md:flex items-center gap-1 lg:gap-2">
          {navLinks.map((link) => {
            const isActive = activeSection === link.href.replace("#", "");
            return (
              <a
                key={link.name}
                href={link.href}
                className={`px-3.5 py-1.5 rounded-lg text-sm font-medium transition-all ${
                  isActive
                    ? "text-white bg-midnight-border/80 border border-electric/40 shadow-sm shadow-electric/20"
                    : "text-slate-subtle hover:text-white hover:bg-midnight-card/50"
                }`}
              >
                {link.name}
              </a>
            );
          })}
        </nav>

        {/* Desktop Actions */}
        <div className="hidden md:flex items-center gap-3">
          <div className="hidden lg:flex items-center gap-2 px-3 py-1 rounded-full bg-midnight-card border border-midnight-border text-xs text-slate-subtle">
            <span className="w-2 h-2 rounded-full bg-emerald-400 animate-ping"></span>
            <span className="w-2 h-2 rounded-full bg-emerald-500 -ml-3"></span>
            <span>Available for Hire</span>
          </div>

          <a
            href="#contact"
            className="px-4 py-2 rounded-xl text-sm font-semibold bg-gradient-to-r from-electric to-neon text-white shadow-md shadow-electric/25 hover:shadow-electric/40 hover:scale-[1.02] active:scale-[0.98] transition-all flex items-center gap-2"
          >
            <span>Let&apos;s Connect</span>
          </a>
        </div>

        {/* Mobile Hamburger Button */}
        <button
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          aria-label={mobileMenuOpen ? "Close menu" : "Open menu"}
          className="md:hidden p-2 rounded-xl bg-midnight-card border border-midnight-border text-slate-subtle hover:text-white focus:outline-none focus:ring-2 focus:ring-cyber"
        >
          {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </div>

      {/* Mobile Navigation Drawer */}
      {mobileMenuOpen && (
        <div className="md:hidden glass-nav border-b border-midnight-border px-6 pt-4 pb-6 mt-3 space-y-3 shadow-2xl animate-in slide-in-from-top-2">
          <div className="flex items-center gap-2 px-3 py-1.5 rounded-lg bg-midnight-card border border-midnight-border text-xs text-slate-subtle mb-3">
            <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></span>
            <span>Available for Full-time Roles & Contracts</span>
          </div>
          <div className="flex flex-col space-y-2">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                onClick={() => setMobileMenuOpen(false)}
                className="px-4 py-2.5 rounded-lg text-base font-medium text-slate-subtle hover:text-white hover:bg-midnight-card/80 transition-colors"
              >
                {link.name}
              </a>
            ))}
          </div>
          <div className="pt-3 border-t border-midnight-border flex gap-3">
            <a
              href="#contact"
              onClick={() => setMobileMenuOpen(false)}
              className="flex-1 text-center py-2.5 rounded-xl font-semibold bg-gradient-to-r from-electric to-neon text-white text-sm"
            >
              Get in Touch
            </a>
          </div>
        </div>
      )}
    </header>
  );
};
