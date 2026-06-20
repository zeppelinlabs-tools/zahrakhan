"use client";

import React, { useState } from "react";
import { FolderGit2, Calendar, ShieldCheck, Zap, Plane, BarChart3, Subtitles } from "lucide-react";

export default function Projects() {
  const [filter, setFilter] = useState<"all" | "ml" | "analytics" | "web">("all");

  const projects = [
    {
      title: "Power Outage Severity & Restoration Prediction",
      subtitle: "Graduate Coursework | DSE I2100 Applied Machine Learning",
      period: "Feb 2026 - May 2026",
      category: "ml",
      description: "Built supervised machine learning models to predict outage severity and restoration time during major disturbance events using county-level outage data from 2014-2023.",
      bullets: [
        "Prepared and engineered outage, storm, disturbance, and geographic features while addressing missing values, class imbalance, and leakage.",
        "Compared Random Forest, Gradient Boosting, SVM classification, and regularized regression using RMSE, MAE, R-squared, ROC-AUC, and confusion matrices.",
        "Applied SHAP values and feature importance scores to explain model decisions and validate safety-critical features."
      ],
      tags: ["Python", "Machine Learning", "Random Forest", "Gradient Boosting", "SHAP Values", "Feature Engineering"],
      icon: Zap,
      color: "text-amber-400 border-amber-500/20 bg-amber-500/5",
    },
    {
      title: "Synthetic Health Data & Scalable ML Privacy Research",
      subtitle: "Data/ML Researcher | Privacy Engineering Project",
      period: "May 2026",
      category: "ml",
      description: "Analyzed synthetic wearable health data modeled after Apple Watch and Fitbit style signals to study how scalable machine learning pipelines support model training while reducing direct exposure to sensitive information.",
      bullets: [
        "Mapped privacy risks across the ML pipeline, including data ingestion, feature engineering, TensorFlow model training, Kubernetes orchestration, and API delivery.",
        "Evaluated risks such as re-identification, correlation leakage, membership inference, model inversion, and infrastructure misconfigurations.",
        "Recommended privacy-aware design practices and data-minimization techniques for clinical and healthcare datasets."
      ],
      tags: ["Python", "TensorFlow", "Kubernetes", "Privacy Engineering", "Risk Profiling", "Scalable ML"],
      icon: ShieldCheck,
      color: "text-emerald-400 border-emerald-500/20 bg-emerald-500/5",
    },
    {
      title: "Flight Delays Evolution Project",
      subtitle: "Data Analyst | Applied Statistics Master's Project",
      period: "December 2025",
      category: "analytics",
      description: "Analyzed New York flight delay patterns using statistical methods and regression modeling across 2024 seasonal data and July 2025 validation data.",
      bullets: [
        "Applied statistical methods including t-tests, ANOVA, chi-square testing, correlation analysis, and conditional probability to identify trends by airport, airline, and time.",
        "Built and evaluated a logistic regression model to predict flight delays using airport, airline, and season features.",
        "Achieved approximately 70% classification accuracy on July 2025 validation dataset."
      ],
      tags: ["R", "tidyverse", "ggplot2", "Statistical Modeling", "Logistic Regression", "ANOVA"],
      icon: Plane,
      color: "text-cyan-400 border-cyan-500/20 bg-cyan-500/5",
    },
    {
      title: "Marketing Analytics Capstone Project",
      subtitle: "Audience Insights Analyst | COOP Careers",
      period: "May 2025",
      category: "analytics",
      description: "Analyzed audience demographics and campaign performance to identify high-performing, cost-effective segments.",
      bullets: [
        "Evaluated key performance indicators (KPIs) including Cost Per Acquisition (CPA) and Cost Per Click (CPC) to optimize spending.",
        "Delivered actionable insights to improve targeting strategies and future media planning efficiency.",
        "Collaborated with cross-functional teams to build data-driven dashboards and stakeholder-facing presentations."
      ],
      tags: ["Marketing Analytics", "Tableau", "CPA/CPC Analysis", "Audience Demographics", "Dashboards"],
      icon: BarChart3,
      color: "text-violet-400 border-violet-500/20 bg-violet-500/5",
    },
    {
      title: "MTA Fare Evasion & Income Data Visualization",
      subtitle: "Project Member | COOP Careers Collaboration",
      period: "Apr 2025 - May 2025",
      category: "analytics",
      description: "Collaborated with a team of 3 to analyze and visualize relationships between MTA fare evasion and low-income communities in New York City.",
      bullets: [
        "Merged transit and socioeconomic datasets to uncover patterns proving punitive measures (like summons) are ineffective.",
        "Used Tableau and Excel to visualize transit trends and income inequality overlays.",
        "Presented findings and suggested affordability-focused, community-based fare programs to COOP fellows."
      ],
      tags: ["Tableau", "Excel", "Data Transformation", "Socioeconomic Mapping", "Public Data"],
      icon: Subtitles,
      color: "text-pink-400 border-pink-500/20 bg-pink-500/5",
    },
    {
      title: "Responsive Website Creation & Design Project",
      subtitle: "Programmer & Lead Designer",
      period: "Sep 2023 - Dec 2023",
      category: "web",
      description: "Developed and maintained responsive websites supporting cross-browser compatibility and device fluid layout.",
      bullets: [
        "Collaborated with a developers team using Git/GitHub to manage code changes, review pull requests, and organize releases.",
        "Designed wireframes, design components, and visual layouts in Figma to elevate standard user experience guidelines.",
        "Ensured responsive layouts using modern CSS Flexbox and Grid methods."
      ],
      tags: ["HTML", "CSS", "JavaScript", "Git", "GitHub", "Figma"],
      icon: FolderGit2,
      color: "text-blue-400 border-blue-500/20 bg-blue-500/5",
    }
  ];

  const filteredProjects = filter === "all" ? projects : projects.filter(p => p.category === filter);

  return (
    <section id="projects" className="py-24 relative border-t border-zinc-900 bg-[#060608]">
      <div className="absolute top-1/4 left-10 w-[400px] h-[400px] rounded-full glow-bg-violet opacity-10 pointer-events-none" />
      <div className="absolute bottom-1/4 right-10 w-[400px] h-[400px] rounded-full glow-bg-cyan opacity-10 pointer-events-none" />

      <div className="max-w-6xl mx-auto px-6 md:px-8 relative z-10">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6">
          <div>
            <div className="flex items-center gap-2 text-violet-400 text-sm font-semibold uppercase tracking-wider mb-2">
              <FolderGit2 className="w-4 h-4" />
              <span>Selected Portfolio</span>
            </div>
            <h2 className="text-3xl md:text-4xl font-bold tracking-tight text-white">
              Featured Projects
            </h2>
            <div className="w-12 h-1 bg-gradient-to-r from-violet-500 to-cyan-500 rounded mt-4" />
          </div>

          {/* Filters */}
          <div className="flex flex-wrap gap-2">
            {[
              { id: "all", label: "All Work" },
              { id: "ml", label: "ML & Research" },
              { id: "analytics", label: "Data Analytics" },
              { id: "web", label: "Web Development" }
            ].map((tab) => (
              <button
                key={tab.id}
                onClick={() => setFilter(tab.id as "all" | "ml" | "analytics" | "web")}
                className={`px-4 py-2 rounded-lg text-xs font-semibold border transition-all duration-200 ${
                  filter === tab.id
                    ? "bg-zinc-800 border-zinc-700 text-white"
                    : "bg-transparent border-zinc-900 text-zinc-400 hover:text-zinc-200 hover:border-zinc-800"
                }`}
                id={`project-filter-${tab.id}`}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>

        {/* Projects Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {filteredProjects.map((project) => {
            const IconComponent = project.icon;
            return (
              <div
                key={project.title}
                className="glass-card rounded-2xl p-6 md:p-8 flex flex-col justify-between border-zinc-800 hover:border-zinc-700 transition-all duration-300 group"
              >
                <div>
                  {/* Header */}
                  <div className="flex items-start justify-between gap-4 mb-4">
                    <div className={`p-3 rounded-xl border ${project.color}`}>
                      <IconComponent className="w-6 h-6" />
                    </div>
                    <div className="flex items-center gap-1 text-xs text-zinc-500">
                      <Calendar className="w-3.5 h-3.5" />
                      <span>{project.period}</span>
                    </div>
                  </div>

                  {/* Title & Subtitle */}
                  <h3 className="text-xl font-bold text-white group-hover:text-violet-400 transition-colors duration-200 mb-1">
                    {project.title}
                  </h3>
                  <p className="text-xs font-semibold text-zinc-400 mb-4">
                    {project.subtitle}
                  </p>

                  {/* Description */}
                  <p className="text-sm text-zinc-300 mb-5 leading-relaxed">
                    {project.description}
                  </p>

                  {/* Bullets */}
                  <ul className="space-y-2 mb-6">
                    {project.bullets.map((bullet, bIdx) => (
                      <li key={bIdx} className="text-xs text-zinc-400 flex items-start gap-2">
                        <span className="text-violet-500 mt-1 shrink-0">•</span>
                        <span className="leading-relaxed">{bullet}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Footer tags */}
                <div className="pt-4 border-t border-zinc-900/60 flex flex-wrap gap-1.5">
                  {project.tags.map((tag) => (
                    <span
                      key={tag}
                      className="text-[10px] font-mono px-2.5 py-1 rounded bg-zinc-900 border border-zinc-800 text-zinc-300"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
