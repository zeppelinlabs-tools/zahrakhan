"use client";

import React from "react";
import { GraduationCap, Award, BookOpen, Calendar, MapPin } from "lucide-react";

export default function Education() {
  const educations = [
    {
      institution: "City College of New York",
      location: "New York, NY",
      period: "August 2025 - Present",
      degree: "Master of Science in Data Science and Engineering",
      details: "Expected May 2027",
      type: "Graduate",
      highlights: [
        "Advanced training in statistical modeling, machine learning pipelines, and cloud data architecture.",
        "Applied practical data science concepts to domain problems including power grid anomalies and municipal datasets."
      ]
    },
    {
      institution: "Lehman College",
      location: "Bronx, NY",
      period: "May 2023 Graduation",
      degree: "Bachelor of Science in Computer Science",
      details: "GPA: 3.9 / 4.0",
      type: "Undergraduate",
      highlights: [
        "Academic Honors: Summa Cum Laude Graduate 2023",
        "Dean's List Honoree (All semesters 2019 - 2023)",
        "Presidential Scholar & National Honor Society Member"
      ]
    }
  ];

  const courses = [
    {
      code: "DSE I2100",
      name: "Applied Machine Learning and Data Mining",
      desc: "Supervised learning, predictive modeling, model training and evaluation, feature preparation, and performance metrics."
    },
    {
      code: "DSE I1030",
      name: "Applied Statistics",
      desc: "Statistical modeling, hypothesis testing, model assumptions, regression analytics, and interpreting mathematical results."
    },
    {
      code: "DSE I1020",
      name: "Introduction to Data Science",
      desc: "Foundational data analysis, data extraction, computation, visualization, and core data science tools (Python, SQL)."
    }
  ];

  return (
    <section id="education" className="py-24 relative border-t border-zinc-900 bg-[#060608]">
      <div className="absolute top-1/3 right-10 w-[300px] h-[300px] rounded-full glow-bg-violet opacity-30 pointer-events-none" />
      
      <div className="max-w-6xl mx-auto px-6 md:px-8 relative z-10">
        {/* Section Header */}
        <div className="flex flex-col mb-16">
          <div className="flex items-center gap-2 text-violet-400 text-sm font-semibold uppercase tracking-wider mb-2">
            <GraduationCap className="w-4 h-4" />
            <span>Academic Background</span>
          </div>
          <h2 className="text-3xl md:text-4xl font-bold tracking-tight text-white">
            Education &amp; Coursework
          </h2>
          <div className="w-12 h-1 bg-gradient-to-r from-violet-500 to-cyan-500 rounded mt-4" />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
          {/* Degrees Timeline */}
          <div className="lg:col-span-7 space-y-8 relative before:absolute before:left-6 before:top-2 before:bottom-2 before:w-[2px] before:bg-zinc-800">
            {educations.map((edu) => (
              <div
                key={edu.institution}
                className="relative pl-14 transition-all duration-300 group"
              >
                {/* Timeline Node */}
                <div className="absolute left-3 top-1.5 -translate-x-1/2 w-8 h-8 rounded-full bg-zinc-950 border-2 border-zinc-800 group-hover:border-violet-500 flex items-center justify-center transition-colors duration-300 z-10">
                  <GraduationCap className="w-4 h-4 text-zinc-500 group-hover:text-violet-400 transition-colors" />
                </div>

                {/* Content Card */}
                <div className="glass-card rounded-2xl p-6 md:p-8 hover:border-zinc-700/80 transition-all duration-300">
                  <div className="flex flex-wrap items-start justify-between gap-2 mb-3">
                    <span className="text-xs font-semibold px-2.5 py-1 rounded bg-zinc-900 border border-zinc-800 text-cyan-400">
                      {edu.type}
                    </span>
                    <div className="flex items-center gap-1.5 text-xs text-zinc-400">
                      <Calendar className="w-3.5 h-3.5" />
                      <span>{edu.period}</span>
                    </div>
                  </div>

                  <h3 className="text-xl md:text-2xl font-bold text-white group-hover:text-violet-400 transition-colors duration-200">
                    {edu.degree}
                  </h3>
                  
                  <div className="text-md text-zinc-300 font-semibold mt-1">
                    {edu.institution}
                  </div>

                  <div className="flex items-center gap-1 text-sm text-zinc-400 mt-2 mb-4">
                    <MapPin className="w-3.5 h-3.5 text-zinc-500" />
                    <span>{edu.location}</span>
                    {edu.details && (
                      <>
                        <span className="mx-2">•</span>
                        <span className="text-violet-400 font-medium">{edu.details}</span>
                      </>
                    )}
                  </div>

                  <ul className="space-y-2.5 text-sm text-zinc-400">
                    {edu.highlights.map((highlight, hIdx) => (
                      <li key={hIdx} className="flex items-start gap-2">
                        <Award className="w-4 h-4 text-cyan-500 shrink-0 mt-0.5" />
                        <span>{highlight}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            ))}
          </div>

          {/* Relevant Coursework */}
          <div className="lg:col-span-5 flex flex-col justify-start">
            <div className="glass-card rounded-2xl p-6 md:p-8 border-violet-500/10">
              <div className="flex items-center gap-2 mb-6 text-cyan-400 text-sm font-semibold uppercase tracking-wider">
                <BookOpen className="w-4 h-4" />
                <span>Specialized Graduate Coursework</span>
              </div>

              <div className="space-y-6">
                {courses.map((course) => (
                  <div
                    key={course.code}
                    className="p-4 rounded-xl bg-zinc-900/40 border border-zinc-800 hover:border-zinc-700/50 hover:bg-zinc-900/60 transition-all duration-200"
                  >
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-xs font-mono font-bold text-violet-400">
                        {course.code}
                      </span>
                    </div>
                    <h4 className="text-sm font-bold text-white mb-1">
                      {course.name}
                    </h4>
                    <p className="text-xs text-zinc-400 leading-relaxed">
                      {course.desc}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
