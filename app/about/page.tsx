import React from "react";
import Education from "@/components/Education";
import Skills from "@/components/Skills";
import { Compass, Sparkles } from "lucide-react";

export default function AboutPage() {
  return (
    <div className="flex-1 pt-24">
      {/* Intro section */}
      <section className="py-16 relative bg-[#030303]">
        <div className="max-w-4xl mx-auto px-6 text-center">
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full glass-card border border-zinc-800 text-violet-400 text-xs font-semibold uppercase tracking-wider mb-6">
            <Compass className="w-3.5 h-3.5" />
            <span>Profile Overview</span>
          </div>
          <h1 className="text-3xl md:text-5xl font-sans font-bold tracking-tight text-white mb-6">
            About Zahra Khan
          </h1>
          <p className="text-sm md:text-base text-zinc-300 leading-relaxed max-w-2xl mx-auto">
            I am a Master of Science in Data Science and Engineering candidate at the City College of New York (CCNY) with a strong foundation in Computer Science (B.S. from Lehman College, Summa Cum Laude). I specialize in training machine learning pipelines, developing statistical regression models, and extracting actionable audience insights using advanced data visualizations.
          </p>
          <div className="w-12 h-1 bg-gradient-to-r from-violet-500 to-cyan-500 rounded mt-6 mx-auto" />
        </div>
      </section>

      {/* Education & Skills Modules */}
      <Education />
      <Skills />
    </div>
  );
}
