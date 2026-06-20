"use client";

import React from "react";
// No imports needed from lucide-react

const Github = ({ className }: { className?: string }) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width="18"
    height="18"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    className={className}
  >
    <path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4" />
    <path d="M9 18c-4.51 2-5-2-7-2" />
  </svg>
);

const Linkedin = ({ className }: { className?: string }) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width="18"
    height="18"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    className={className}
  >
    <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
    <rect width="4" height="12" x="2" y="9" />
    <circle cx="4" cy="4" r="2" />
  </svg>
);

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-[#060608] border-t border-zinc-900/60 py-12 relative overflow-hidden">
      <div className="max-w-6xl mx-auto px-6 md:px-8 relative z-10 flex flex-col md:flex-row items-center justify-between gap-6">
        {/* Brand logo & tagline */}
        <div className="flex flex-col items-center md:items-start text-center md:text-left">
          <div className="flex items-center gap-2 font-sans font-bold text-base tracking-tight text-white mb-2">
            <div className="w-6 h-6 rounded-md bg-gradient-to-tr from-violet-600 to-cyan-500 flex items-center justify-center text-white font-mono text-xs">
              ZK
            </div>
            <span>Zahra Khan</span>
          </div>
          <p className="text-xs text-zinc-500 max-w-xs leading-relaxed">
            Data Science &amp; Computer Science portfolio. Building intelligent pipelines to derive valuable insights.
          </p>
        </div>

        {/* Links shortcut */}
        <div className="flex flex-wrap justify-center gap-x-6 gap-y-2 text-xs font-semibold text-zinc-500">
          <a href="#about" className="hover:text-zinc-300 transition-colors">About</a>
          <a href="#education" className="hover:text-zinc-300 transition-colors">Education</a>
          <a href="#skills" className="hover:text-zinc-300 transition-colors">Skills</a>
          <a href="#projects" className="hover:text-zinc-300 transition-colors">Projects</a>
          <a href="#sandbox" className="hover:text-zinc-300 transition-colors">ML Sandbox</a>
          <a href="#contact" className="hover:text-zinc-300 transition-colors">Contact</a>
        </div>

        {/* Socials & Copyright */}
        <div className="flex flex-col items-center md:items-end gap-3 text-center md:text-right">
          <div className="flex gap-4">
            <a
              href="https://github.com/ZahraKhan1812"
              target="_blank"
              rel="noopener noreferrer"
              className="text-zinc-500 hover:text-white transition-colors"
              aria-label="GitHub Link"
            >
              <Github className="w-4.5 h-4.5" />
            </a>
            <a
              href="https://linkedin.com/in/khan-zahra"
              target="_blank"
              rel="noopener noreferrer"
              className="text-zinc-500 hover:text-white transition-colors"
              aria-label="LinkedIn Link"
            >
              <Linkedin className="w-4.5 h-4.5" />
            </a>
          </div>
          <div className="text-[10px] text-zinc-600">
            &copy; {currentYear} Zahra Khan. All rights reserved.
          </div>
        </div>
      </div>
    </footer>
  );
}
