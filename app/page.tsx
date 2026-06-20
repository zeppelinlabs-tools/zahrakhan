import React from "react";
import Image from "next/image";
import Link from "next/link";
import Hero from "@/components/Hero";
import { 
  GraduationCap, 
  Database, 
  Sliders, 
  Briefcase, 
  Mail, 
  Sparkles, 
  ArrowRight,
  TrendingUp
} from "lucide-react";

export default function Home() {
  const dashboardCards = [
    {
      title: "About & Expertise",
      desc: "MS in Data Science at CCNY, BS in Computer Science (Summa Cum Laude). Core skills in Python, R, and SQL.",
      icon: GraduationCap,
      href: "/about",
      actionText: "View Academic Timeline",
      color: "border-violet-500/20 hover:border-violet-500/50",
      accent: "text-violet-400 bg-violet-500/5"
    },
    {
      title: "Featured Projects",
      desc: "Outage prediction modeling (Random Forest), Synthetic Health Data privacy profiling, and MTA visualizations.",
      icon: Database,
      href: "/projects",
      actionText: "Explore Projects Catalog",
      color: "border-cyan-500/20 hover:border-cyan-500/50",
      accent: "text-cyan-400 bg-cyan-500/5"
    },
    {
      title: "Interactive ML Sandbox",
      desc: "Test flight departure delay estimations modeled after R-based statistics coursework in real time.",
      icon: Sliders,
      href: "/sandbox",
      actionText: "Launch Predictor Model",
      color: "border-amber-500/20 hover:border-amber-500/50",
      accent: "text-amber-400 bg-amber-500/5"
    },
    {
      title: "Professional Experience",
      desc: "Assistant lecturing in robotics, tutoring deadline management, and COOP Careers Data Analytics Fellowship.",
      icon: Briefcase,
      href: "/experience",
      actionText: "View Career History",
      color: "border-emerald-500/20 hover:border-emerald-500/50",
      accent: "text-emerald-400 bg-emerald-500/5"
    }
  ];

  return (
    <div className="flex-1 flex flex-col">
      {/* Hero Section */}
      <Hero />

      {/* Interactive Dashboard Portal */}
      <section className="py-20 relative bg-[#030303]">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] rounded-full glow-bg-violet opacity-10 pointer-events-none" />

        <div className="max-w-7xl mx-auto px-6 md:px-8 relative z-10">
          
          {/* Section title */}
          <div className="flex flex-col mb-16 items-center text-center">
            <div className="flex items-center gap-2 text-cyan-400 text-sm font-semibold uppercase tracking-wider mb-2">
              <TrendingUp className="w-4 h-4" />
              <span>Executive Center</span>
            </div>
            <h2 className="text-3xl md:text-5xl font-sans font-bold tracking-tight text-white">
              Portfolio Dashboard
            </h2>
            <div className="w-12 h-1 bg-gradient-to-r from-violet-500 to-cyan-500 rounded mt-4" />
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            {/* Left: Illustration Card */}
            <div className="lg:col-span-5 flex justify-center">
              <div className="glass-card rounded-3xl p-6 border-zinc-800/80 flex flex-col items-center relative group overflow-hidden max-w-md w-full">
                {/* Glow border background */}
                <div className="absolute inset-0 bg-gradient-to-tr from-violet-500/10 to-cyan-500/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none" />
                
                <div className="relative w-full h-80 rounded-2xl overflow-hidden border border-zinc-900 bg-zinc-950 flex items-center justify-center">
                  <Image
                    src="/images/hero_illustration.png"
                    alt="Data Science and Cyber Connectivity Network Illustration"
                    fill
                    sizes="(max-w-md) 100vw"
                    className="object-cover transition-transform duration-500 group-hover:scale-105"
                    priority
                  />
                </div>

                <div className="mt-6 text-center relative z-10">
                  <div className="inline-flex items-center gap-1 text-[11px] text-violet-400 font-bold uppercase tracking-widest mb-1.5">
                    <Sparkles className="w-3.5 h-3.5" />
                    <span>ML Pipeline Engineering</span>
                  </div>
                  <h3 className="text-lg font-bold text-white mb-2">Deriving Data-Driven Solutions</h3>
                  <p className="text-xs text-zinc-500 leading-relaxed">
                    Developing and deploying machine learning pipelines, regression models, and visualizations to solve domain tasks.
                  </p>
                </div>
              </div>
            </div>

            {/* Right: Dashboard Summary Grid */}
            <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-6">
              {dashboardCards.map((card) => {
                const IconComponent = card.icon;
                return (
                  <Link
                    key={card.title}
                    href={card.href}
                    className={`glass-card rounded-2xl p-6 border transition-all duration-300 flex flex-col justify-between group cursor-pointer ${card.color}`}
                  >
                    <div>
                      <div className="flex items-center justify-between mb-4">
                        <div className={`p-2.5 rounded-xl border border-zinc-800 ${card.accent}`}>
                          <IconComponent className="w-5 h-5" />
                        </div>
                        <ArrowRight className="w-4 h-4 text-zinc-600 group-hover:text-white transition-all duration-200 group-hover:translate-x-1" />
                      </div>
                      <h3 className="text-base font-bold text-white group-hover:text-violet-400 transition-colors mb-2">
                        {card.title}
                      </h3>
                      <p className="text-xs text-zinc-400 leading-relaxed mb-4">
                        {card.desc}
                      </p>
                    </div>

                    <div className="text-[11px] font-bold text-cyan-400 group-hover:text-cyan-300 transition-colors flex items-center gap-1 mt-2">
                      {card.actionText}
                    </div>
                  </Link>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* Call to action section */}
      <section className="py-16 bg-[#060608] border-t border-zinc-900/60 relative">
        <div className="max-w-4xl mx-auto px-6 text-center">
          <h2 className="text-2xl md:text-3xl font-bold text-white mb-4">
            Interested in collaboration or hiring?
          </h2>
          <p className="text-sm text-zinc-400 max-w-xl mx-auto mb-8 leading-relaxed">
            I am always open to discussing data analysis projects, machine learning infrastructure positions, and client-facing dashboards.
          </p>
          <Link
            href="/contact"
            className="inline-flex items-center justify-center gap-2 px-8 py-3.5 rounded-full font-bold bg-gradient-to-r from-violet-600 to-cyan-500 hover:from-violet-500 hover:to-cyan-400 text-white shadow-xl shadow-violet-500/10 hover:scale-[1.02] transition-all duration-200"
          >
            Open Connection Portal
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </section>
    </div>
  );
}
