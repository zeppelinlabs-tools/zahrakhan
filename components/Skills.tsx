"use client";

import React, { useState } from "react";
import { Terminal, Database, BarChart3, Wrench, Sparkles } from "lucide-react";

export default function Skills() {
  const [activeTab, setActiveTab] = useState<"programming" | "ml" | "analytics" | "tools">("programming");

  const skillCategories = [
    {
      id: "programming",
      label: "Programming",
      icon: Terminal,
      skills: [
        { name: "Python", level: 95 },
        { name: "SQL", level: 90 },
        { name: "R", level: 85 },
        { name: "Java", level: 75 },
        { name: "JavaScript", level: 80 },
        { name: "HTML & CSS", level: 90 },
      ],
    },
    {
      id: "ml",
      label: "Machine Learning & Data",
      icon: Database,
      skills: [
        { name: "Predictive Modeling", level: 90 },
        { name: "Supervised Learning", level: 92 },
        { name: "Classification & Regression", level: 92 },
        { name: "Model Training & Evaluation", level: 88 },
        { name: "Feature Engineering & Prep", level: 90 },
        { name: "SHAP Values & Interpretability", level: 80 },
      ],
    },
    {
      id: "analytics",
      label: "Analytics & Visualization",
      icon: BarChart3,
      skills: [
        { name: "Data Cleaning & Prep", level: 95 },
        { name: "Data Transformation", level: 90 },
        { name: "Tableau Dashboards", level: 88 },
        { name: "Excel (VLOOKUP, Pivots)", level: 90 },
        { name: "Audience Insights", level: 85 },
        { name: "Campaign KPIs (CPA/CPC)", level: 82 },
      ],
    },
    {
      id: "tools",
      label: "Tools & OS",
      icon: Wrench,
      skills: [
        { name: "Git / GitHub", level: 90 },
        { name: "Linux Systems", level: 80 },
        { name: "Figma (UI/UX)", level: 85 },
        { name: "Microsoft Word", level: 95 },
        { name: "Microsoft PowerPoint", level: 90 },
      ],
    },
  ];

  const currentCategory = skillCategories.find((cat) => cat.id === activeTab)!;

  return (
    <section id="skills" className="py-24 relative border-t border-zinc-900 bg-[#030303] overflow-hidden">
      {/* Background radial glow */}
      <div className="absolute bottom-10 left-10 w-[300px] h-[300px] rounded-full glow-bg-cyan opacity-20 pointer-events-none" />

      <div className="max-w-6xl mx-auto px-6 md:px-8 relative z-10">
        {/* Section Header */}
        <div className="flex flex-col items-center text-center mb-16">
          <div className="flex items-center gap-2 text-cyan-400 text-sm font-semibold uppercase tracking-wider mb-2">
            <Sparkles className="w-4 h-4" />
            <span>Expertise Matrix</span>
          </div>
          <h2 className="text-3xl md:text-4xl font-bold tracking-tight text-white">
            Technical Skills
          </h2>
          <div className="w-12 h-1 bg-gradient-to-r from-violet-500 to-cyan-500 rounded mt-4" />
        </div>

        {/* Tab Buttons */}
        <div className="flex flex-wrap justify-center gap-2.5 mb-12">
          {skillCategories.map((category) => {
            const Icon = category.icon;
            const isActive = activeTab === category.id;
            return (
              <button
                key={category.id}
                onClick={() => setActiveTab(category.id as "programming" | "ml" | "analytics" | "tools")}
                className={`flex items-center gap-2 px-5 py-3 rounded-full text-sm font-semibold border transition-all duration-300 ${
                  isActive
                    ? "bg-gradient-to-r from-violet-600 to-cyan-500 border-transparent text-white shadow-lg shadow-violet-500/10 scale-[1.02]"
                    : "bg-zinc-900/60 border-zinc-800/80 text-zinc-400 hover:text-white hover:border-zinc-700"
                }`}
                id={`skill-tab-${category.id}`}
              >
                <Icon className="w-4 h-4" />
                <span>{category.label}</span>
              </button>
            );
          })}
        </div>

        {/* Skill Details Cards Grid */}
        <div className="glass-card rounded-3xl p-8 md:p-10 border-zinc-800/80 max-w-4xl mx-auto">
          <div className="flex items-center gap-3 mb-8 pb-4 border-b border-zinc-800">
            <currentCategory.icon className="w-6 h-6 text-violet-400" />
            <h3 className="text-xl font-bold text-white">
              {currentCategory.label} Expertise
            </h3>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-x-12 gap-y-6">
            {currentCategory.skills.map((skill) => (
              <div key={skill.name} className="space-y-2">
                <div className="flex justify-between items-center text-sm font-medium">
                  <span className="text-zinc-200">{skill.name}</span>
                  <span className="text-cyan-400 font-semibold">{skill.level}%</span>
                </div>
                
                {/* Progress Bar Container */}
                <div className="h-2 w-full bg-zinc-900 rounded-full overflow-hidden border border-zinc-800/40">
                  <div
                    className="h-full rounded-full bg-gradient-to-r from-violet-600 to-cyan-500 transition-all duration-1000 ease-out"
                    style={{ width: `${skill.level}%` }}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Quick Tag Cloud Summary */}
        <div className="mt-16 flex flex-wrap justify-center items-center gap-2 max-w-3xl mx-auto">
          <span className="text-xs font-semibold text-zinc-500 uppercase tracking-widest mr-2">Quick Tags:</span>
          {skillCategories.flatMap(c => c.skills).map(s => (
            <span
              key={s.name}
              className="text-xs px-3 py-1.5 rounded-md bg-zinc-900/40 border border-zinc-800/60 text-zinc-400 hover:text-zinc-200 hover:border-zinc-700 transition-colors"
            >
              {s.name}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
