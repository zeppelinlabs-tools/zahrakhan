import React from "react";
import Experience from "@/components/Experience";
import { Briefcase } from "lucide-react";

export default function ExperiencePage() {
  return (
    <div className="flex-1 pt-24">
      {/* Intro section */}
      <section className="py-16 relative bg-[#030303]">
        <div className="max-w-4xl mx-auto px-6 text-center">
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full glass-card border border-zinc-800 text-violet-400 text-xs font-semibold uppercase tracking-wider mb-6">
            <Briefcase className="w-3.5 h-3.5" />
            <span>Professional Pathway</span>
          </div>
          <h1 className="text-3xl md:text-5xl font-sans font-bold tracking-tight text-white mb-6">
            Experience &amp; Involvement
          </h1>
          <p className="text-sm md:text-base text-zinc-300 leading-relaxed max-w-2xl mx-auto">
            A comprehensive overview of my work in academic student instruction, department teaching support, peer-reviewed study surveys, and tech development fellowships.
          </p>
          <div className="w-12 h-1 bg-gradient-to-r from-violet-500 to-cyan-500 rounded mt-6 mx-auto" />
        </div>
      </section>

      {/* Experience Timeline Module */}
      <Experience />
    </div>
  );
}
