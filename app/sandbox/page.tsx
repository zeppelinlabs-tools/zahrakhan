import React from "react";
import Image from "next/image";
import PredictiveWidget from "@/components/PredictiveWidget";
import { Sliders } from "lucide-react";

export default function SandboxPage() {
  return (
    <div className="flex-1 pt-24">
      {/* Intro section with Illustration */}
      <section className="py-16 relative bg-[#030303] overflow-hidden">
        <div className="max-w-6xl mx-auto px-6 md:px-8 relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          {/* Text summary */}
          <div className="lg:col-span-7 text-left">
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full glass-card border border-zinc-800 text-violet-400 text-xs font-semibold uppercase tracking-wider mb-6">
              <Sliders className="w-3.5 h-3.5" />
              <span>Interactive Analytics</span>
            </div>
            <h1 className="text-3xl md:text-5xl font-sans font-bold tracking-tight text-white mb-6">
              Data Science Sandbox
            </h1>
            <p className="text-sm md:text-base text-zinc-300 leading-relaxed max-w-xl">
              This sandbox hosts an interactive simulator modeled after Zahra&apos;s <strong>Flight Delays Evolution Project</strong>. The simulator models log-odds coefficients based on historical factors (origin airport, carrier efficiency, seasonal travel surges, time of day, and weather elements) to calculate delay probabilities.
            </p>
          </div>

          {/* Graphic illustration */}
          <div className="lg:col-span-5 flex justify-center">
            <div className="relative w-full max-w-sm h-64 rounded-2xl overflow-hidden border border-zinc-800 bg-zinc-950/40 flex items-center justify-center p-4">
              <Image
                src="/images/sandbox_illustration.png"
                alt="Logistic Regression Curve and Flight Path Data Science Illustration"
                fill
                sizes="(max-w-sm) 100vw"
                className="object-cover opacity-70 hover:opacity-90 transition-opacity duration-300"
                priority
              />
            </div>
          </div>
        </div>
      </section>

      {/* Simulator Widget Module */}
      <PredictiveWidget />
    </div>
  );
}
