"use client";

import React from "react";
import Image from "next/image";
import { ArrowRight, Mail, Phone, MapPin, Sparkles, FileText } from "lucide-react";

const Github = ({ className }: { className?: string }) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width="20"
    height="20"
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
    width="20"
    height="20"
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

export default function Hero() {
  return (
    <section
      id="about"
      className="relative min-h-screen flex items-center justify-center pt-24 pb-16 overflow-hidden bg-grid-pattern"
    >
      {/* Background Glows */}
      <div className="absolute top-1/4 left-1/4 -translate-x-1/2 -translate-y-1/2 w-[400px] h-[400px] rounded-full glow-bg-violet animate-pulse-slow" />
      <div className="absolute bottom-1/4 right-1/4 translate-x-1/2 translate-y-1/2 w-[450px] h-[450px] rounded-full glow-bg-cyan animate-pulse-slow" style={{ animationDelay: "2s" }} />

      <div className="max-w-5xl mx-auto px-6 md:px-8 relative z-10 flex flex-col items-center text-center">
        {/* Avatar Image */}
        <div className="relative w-36 h-36 md:w-44 md:h-44 rounded-full overflow-hidden border-2 border-violet-500/30 shadow-2xl shadow-violet-500/20 mb-8 hover:border-violet-400 hover:scale-105 transition-all duration-300">
          <Image
            src="/images/avatar.png"
            alt="Zahra Khan Portrait Avatar"
            fill
            sizes="(max-width: 768px) 144px, 176px"
            className="object-cover"
            priority
          />
        </div>

        {/* Badge */}
        <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass-card border border-zinc-800 text-violet-400 text-sm font-semibold uppercase tracking-wider mb-8 animate-fade-in">
          <Sparkles className="w-4 h-4" />
          MS Data Science & Engineering Student
        </div>

        {/* Heading */}
        <h1 className="text-5xl sm:text-7xl md:text-8xl font-sans font-extrabold tracking-tight text-white mb-6">
          Hi, I&apos;m{" "}
          <span className="shimmer-text">
            Zahra Khan
          </span>
        </h1>

        {/* Subheading */}
        <p className="text-xl sm:text-2xl md:text-3xl font-medium text-zinc-200 max-w-4xl mb-8 leading-relaxed">
          A passionate <span className="text-violet-400 font-semibold">Data Scientist</span> &{" "}
          <span className="text-cyan-400 font-semibold">Machine Learning Engineer</span> building predictive models, statistical analytics pipelines, and secure data infrastructure.
        </p>

        {/* Quick Contact Badges */}
        <div className="flex flex-wrap items-center justify-center gap-4 text-base text-zinc-300 mb-10 max-w-2xl">
          <div className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-zinc-900/50 border border-zinc-800/60">
            <MapPin className="w-4 h-4 text-red-400" />
            <span>Bronx, NY</span>
          </div>
          <a
            href="mailto:zahra.khan2241@gmail.com"
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-zinc-900/50 border border-zinc-800/60 hover:text-white hover:border-zinc-700 transition-colors"
          >
            <Mail className="w-4 h-4 text-violet-400" />
            <span>zahra.khan2241@gmail.com</span>
          </a>
          <a
            href="tel:+13478794393"
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-zinc-900/50 border border-zinc-800/60 hover:text-white hover:border-zinc-700 transition-colors"
          >
            <Phone className="w-4 h-4 text-cyan-400" />
            <span>(347) 879-4393</span>
          </a>
        </div>

        {/* Action Buttons */}
        <div className="flex flex-col sm:flex-row items-center gap-4 w-full sm:w-auto mb-16">
          <a
            href="/projects"
            className="flex w-full sm:w-auto items-center justify-center gap-2 px-8 py-4 rounded-full font-semibold bg-gradient-to-r from-violet-600 to-cyan-500 hover:from-violet-500 hover:to-cyan-400 text-white shadow-xl shadow-violet-500/10 hover:shadow-violet-500/20 hover:scale-[1.03] transition-all duration-200"
          >
            Explore Projects
            <ArrowRight className="w-4 h-4" />
          </a>
          <a
            href="/contact"
            className="flex w-full sm:w-auto items-center justify-center gap-2 px-8 py-4 rounded-full font-semibold glass-card text-zinc-300 hover:text-white hover:bg-zinc-900/80 hover:border-zinc-700 transition-all duration-200"
          >
            Get In Touch
          </a>
          <a
            href="/contact" // We can also point to a direct printable view or scroll to contact
            className="flex w-full sm:w-auto items-center justify-center gap-2 px-6 py-4 rounded-full font-medium text-sm text-zinc-400 hover:text-zinc-200 transition-colors"
          >
            <FileText className="w-4 h-4 text-violet-400" />
            <span>Resume Info Below</span>
          </a>
        </div>

        {/* Social Links */}
        <div className="flex items-center gap-6">
          <a
            href="https://github.com/ZahraKhan1812"
            target="_blank"
            rel="noopener noreferrer"
            className="p-3 rounded-full bg-zinc-900/85 hover:bg-zinc-800 border border-zinc-800 text-zinc-400 hover:text-white transition-all duration-200 hover:scale-110"
            aria-label="GitHub"
            id="hero-github-link"
          >
            <Github className="w-5 h-5" />
          </a>
          <a
            href="https://linkedin.com/in/khan-zahra"
            target="_blank"
            rel="noopener noreferrer"
            className="p-3 rounded-full bg-zinc-900/85 hover:bg-zinc-800 border border-zinc-800 text-zinc-400 hover:text-white transition-all duration-200 hover:scale-110"
            aria-label="LinkedIn"
            id="hero-linkedin-link"
          >
            <Linkedin className="w-5 h-5" />
          </a>
        </div>
      </div>

      {/* Decorative Wave Separator */}
      <div className="absolute bottom-0 left-0 right-0 h-24 bg-gradient-to-t from-[#030303] to-transparent pointer-events-none" />
    </section>
  );
}
