"use client";

import React, { useState } from "react";
import { Briefcase, Award, Users, GraduationCap, MapPin, Calendar, CheckCircle2, Link2 } from "lucide-react";

export default function Experience() {
  const [activeSubTab, setActiveSubTab] = useState<"jobs" | "involvement">("jobs");

  const jobs = [
    {
      role: "Robotics Teaching Assistant (CMP 438)",
      company: "Lehman College",
      location: "Bronx, NY",
      period: "May 2024 - Present",
      bullets: [
        "Assist in delivering course support for CMP 438, covering robotics, automation, control systems, and foundational concepts.",
        "Provide hands-on troubleshooting support during lab sessions for hardware and software issues on robotics platforms.",
        "Collaborate with department faculty to improve course support structures and hold weekly office hours."
      ],
      icon: Briefcase,
    },
    {
      role: "College Assistant / Tutor",
      company: "Lehman College / CCNY Academic Services",
      location: "New York, NY",
      period: "September 2022 - Present",
      bullets: [
        "Provide academic support to undergraduate students by assisting with assignments and projects across computer science and statistics.",
        "Collaborate with faculty to connect students with academic resources and ensure their programmatic success.",
        "Organize and lead structured study sessions helping students manage deadlines and strengthen problem-solving skills."
      ],
      icon: Users,
    },
    {
      role: "GitHub And You Research Project",
      company: "Academic Research Project with Faculty",
      location: "New York, NY",
      period: "September 2023 - Present",
      bullets: [
        "Designed and distributed a student survey to assess the need for Git and GitHub support resources at the college.",
        "Compiled and analyzed responses to identify student needs and provide actionable insights for faculty decision-making.",
        "Presented research findings to faculty and collaborated on aligning the project with academic objectives and support goals."
      ],
      icon: GraduationCap,
    },
    {
      role: "Data Entry Clerk",
      company: "Administrative Services",
      location: "New York, NY",
      period: "May 2023 - October 2023",
      bullets: [
        "Handled administrative tasks and organized confidential documents showing high time management.",
        "Entered and verified information from paper and electronic sources into Excel using functions like VLOOKUP and pivot tables.",
        "Reviewed datasets for accuracy, identified discrepancies, and followed up with clients for completeness."
      ],
      icon: Briefcase,
    }
  ];

  const involvements = [
    {
      role: "Data Analytics Fellow",
      company: "COOP Careers",
      location: "New York, NY",
      period: "June 2025 Completion",
      bullets: [
        "Completed a selective 16-week fellowship focused on data cleaning, transformation, analysis, visualization, and client-based work.",
        "Gained 200 hours of instruction with hands-on practice in SQL, Python, Tableau, and presentation training.",
        "Participated in professional development, peer networking, and client-facing capstone projects."
      ],
      type: "Fellowship"
    },
    {
      role: "Eco-Footprint Tracker (Hackathon)",
      company: "NYC Tech Hackathon",
      location: "New York, NY",
      period: "September 2022",
      bullets: [
        "Collaborated with a team to develop a website that educates users about daily carbon footprint, offering eco-friendly tips.",
        "Created an interactive widget letting users compare footprints to promote friendly eco-awareness.",
        "Built under tight time constraints; deployed project: https://poll-esyw-hananie2019.vercel.app/"
      ],
      link: "https://poll-esyw-hananie2019.vercel.app/",
      type: "Hackathon"
    },
    {
      role: "Seeds Program (Programmer & Designer)",
      company: "Seeds Environmental Initiative",
      location: "New York, NY",
      period: "June 2020 - August 2020",
      bullets: [
        "Collaborated with students to develop an application focused on reducing pollution and encouraging recycling.",
        "Worked alongside mentors to refine features and ensure app logic met environmental objectives.",
        "Designed app layout and user interface wireframes in Figma for a user-friendly experience."
      ],
      type: "Program"
    },
    {
      role: "Nearest Recycling Locator (Hackathon)",
      company: "Environmental Hackathon",
      location: "New York, NY",
      period: "February 2020",
      bullets: [
        "Developed a mobile app interface that guides users to the nearest recycling collection points for bottles.",
        "Completed the functional prototype within the strict hackathon timeframe, collaborating in a team of 5."
      ],
      type: "Hackathon"
    },
    {
      role: "Pollution Awareness Game (Hackathon)",
      company: "STEM Hackathon",
      location: "New York, NY",
      period: "February 2019",
      bullets: [
        "Developed an app and website designed to support environmental awareness.",
        "Built an interactive game using Snap to demonstrate visually how individuals can reduce waste and contribute to a cleaner planet."
      ],
      type: "Hackathon"
    },
    {
      role: "Mentor Mentee Program (Mentor & Teacher)",
      company: "Community Math Program",
      location: "New York, NY",
      period: "February 2019 - June 2019",
      bullets: [
        "Mentored first through third-grade students in basic arithmetic concepts (addition, subtraction).",
        "Used physical blocks, visual tools, and simple examples to make learning interactive and fun."
      ],
      type: "Program"
    }
  ];

  const certifications = [
    "Google Analytics Professional Certificate (Coursera)",
    "JPMorgan Chase & Co. Software Engineering Lite Program (Forage)",
    "JPMorgan Chase & Co. Software Engineering Program (Forage)",
    "Wells Fargo Software Engineering Job Simulation (Forage)",
    "IBM: What is Data Science (Coursera)"
  ];

  return (
    <section id="experience" className="py-24 relative border-t border-zinc-900 bg-[#030303]">
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[400px] h-[400px] rounded-full glow-bg-cyan opacity-5 pointer-events-none" />

      <div className="max-w-6xl mx-auto px-6 md:px-8 relative z-10">
        {/* Section Header */}
        <div className="flex flex-col items-center text-center mb-16">
          <div className="flex items-center gap-2 text-violet-400 text-sm font-semibold uppercase tracking-wider mb-2">
            <Briefcase className="w-4 h-4" />
            <span>Professional Journey</span>
          </div>
          <h2 className="text-3xl md:text-4xl font-bold tracking-tight text-white">
            Experience &amp; Involvement
          </h2>
          <div className="w-12 h-1 bg-gradient-to-r from-violet-500 to-cyan-500 rounded mt-4" />
        </div>

        {/* Tab Selection */}
        <div className="flex justify-center border-b border-zinc-900 mb-12 max-w-md mx-auto">
          <button
            onClick={() => setActiveSubTab("jobs")}
            className={`flex-1 pb-4 text-sm font-bold border-b-2 transition-all ${
              activeSubTab === "jobs"
                ? "border-violet-500 text-white font-extrabold"
                : "border-transparent text-zinc-500 hover:text-zinc-300"
            }`}
            id="exp-tab-jobs"
          >
            Work &amp; Research
          </button>
          <button
            onClick={() => setActiveSubTab("involvement")}
            className={`flex-1 pb-4 text-sm font-bold border-b-2 transition-all ${
              activeSubTab === "involvement"
                ? "border-violet-500 text-white font-extrabold"
                : "border-transparent text-zinc-500 hover:text-zinc-300"
            }`}
            id="exp-tab-involvement"
          >
            Involvement &amp; Certs
          </button>
        </div>

        {/* Tab 1: Work & Research */}
        {activeSubTab === "jobs" && (
          <div className="space-y-6 max-w-4xl mx-auto">
            {jobs.map((job) => {
              const Icon = job.icon;
              return (
                <div
                  key={job.role}
                  className="glass-card rounded-2xl p-6 md:p-8 hover:border-zinc-800 transition-all duration-200"
                >
                  <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-4">
                    <div className="flex items-center gap-3">
                      <div className="p-2 rounded-lg bg-violet-500/5 border border-violet-500/10 text-violet-400 shrink-0">
                        <Icon className="w-5 h-5" />
                      </div>
                      <div>
                        <h3 className="text-lg font-bold text-white leading-tight">
                          {job.role}
                        </h3>
                        <p className="text-sm text-zinc-400">{job.company}</p>
                      </div>
                    </div>

                    <div className="flex flex-col md:items-end text-xs text-zinc-500 gap-1">
                      <div className="flex items-center gap-1.5">
                        <Calendar className="w-3.5 h-3.5" />
                        <span>{job.period}</span>
                      </div>
                      <div className="flex items-center gap-1">
                        <MapPin className="w-3.5 h-3.5" />
                        <span>{job.location}</span>
                      </div>
                    </div>
                  </div>

                  <ul className="space-y-2 text-sm text-zinc-400 pl-2">
                    {job.bullets.map((bullet, idx) => (
                      <li key={idx} className="flex items-start gap-2">
                        <span className="text-violet-500 font-extrabold mt-0.5">•</span>
                        <span className="leading-relaxed">{bullet}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              );
            })}
          </div>
        )}

        {/* Tab 2: Involvement & Certifications */}
        {activeSubTab === "involvement" && (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 max-w-5xl mx-auto">
            {/* Involvement & Hackathons */}
            <div className="lg:col-span-7 space-y-6">
              {involvements.map((inv) => (
                <div
                  key={inv.role}
                  className="glass-card rounded-2xl p-5 md:p-6 border-zinc-800 hover:border-zinc-700/80 transition-all duration-200"
                >
                  <div className="flex items-start justify-between gap-4 mb-3">
                    <div>
                      <span className="inline-block text-[10px] uppercase font-bold px-2 py-0.5 rounded bg-zinc-900 border border-zinc-800 text-cyan-400 mb-2">
                        {inv.type}
                      </span>
                      <h3 className="text-base font-bold text-white leading-snug">
                        {inv.role}
                      </h3>
                      <p className="text-xs text-zinc-400">{inv.company}</p>
                    </div>

                    <div className="flex items-center gap-1 text-[11px] text-zinc-500 shrink-0">
                      <Calendar className="w-3 h-3" />
                      <span>{inv.period}</span>
                    </div>
                  </div>

                  <ul className="space-y-1.5 text-xs text-zinc-400 mb-3">
                    {inv.bullets.map((bullet, idx) => (
                      <li key={idx} className="flex items-start gap-1.5">
                        <span className="text-cyan-500 font-extrabold">•</span>
                        <span>{bullet}</span>
                      </li>
                    ))}
                  </ul>

                  {inv.link && (
                    <a
                      href={inv.link}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 text-xs text-violet-400 hover:text-violet-300 font-semibold"
                    >
                      <Link2 className="w-3.5 h-3.5" />
                      <span>Deploy Link</span>
                    </a>
                  )}
                </div>
              ))}
            </div>

            {/* Certifications Card */}
            <div className="lg:col-span-5">
              <div className="glass-card rounded-2xl p-6 md:p-8 border-cyan-500/10 sticky top-24">
                <div className="flex items-center gap-2 mb-6 text-cyan-400 text-sm font-semibold uppercase tracking-wider">
                  <Award className="w-5 h-5" />
                  <span>Certifications &amp; Training</span>
                </div>

                <div className="space-y-4">
                  {certifications.map((cert) => (
                    <div
                      key={cert}
                      className="flex items-start gap-3 p-3.5 rounded-xl bg-zinc-900/30 border border-zinc-800/80 hover:border-zinc-700/60 transition-colors"
                    >
                      <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                      <span className="text-xs font-medium text-zinc-200 leading-snug">
                        {cert}
                      </span>
                    </div>
                  ))}
                </div>

                {/* Professional Development Summary */}
                <div className="mt-6 pt-6 border-t border-zinc-900 text-xs text-zinc-400 leading-relaxed">
                  Fellowships and job simulations representing over <strong className="text-white">200+ hours</strong> of hands-on practice in software engineering pipelines, data analytics, and cloud environments.
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
