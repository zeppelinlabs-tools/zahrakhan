import React from "react";
import Image from "next/image";
import Contact from "@/components/Contact";
import { Mail } from "lucide-react";

export default function ContactPage() {
  return (
    <div className="flex-1 pt-24">
      {/* Intro section with Illustration */}
      <section className="py-16 relative bg-[#030303] overflow-hidden">
        <div className="max-w-6xl mx-auto px-6 md:px-8 relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          {/* Text summary */}
          <div className="lg:col-span-7 text-left">
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full glass-card border border-zinc-800 text-violet-400 text-xs font-semibold uppercase tracking-wider mb-6">
              <Mail className="w-3.5 h-3.5" />
              <span>Connection Portal</span>
            </div>
            <h1 className="text-3xl md:text-5xl font-sans font-bold tracking-tight text-white mb-6">
              Connect With Me
            </h1>
            <p className="text-sm md:text-base text-zinc-300 leading-relaxed max-w-xl">
              I am open to discussing data analytics projects, machine learning pipeline positions, and teaching assistant opportunities. Please use the connection form below or copy my coordinates to get in touch.
            </p>
          </div>

          {/* Graphic illustration */}
          <div className="lg:col-span-5 flex justify-center">
            <div className="relative w-full max-w-sm h-64 rounded-2xl overflow-hidden border border-zinc-800 bg-zinc-950/40 flex items-center justify-center p-4">
              <Image
                src="/images/contact_illustration.png"
                alt="Digital Messages and Connectivity Vector Illustration"
                fill
                sizes="(max-w-sm) 100vw"
                className="object-cover opacity-70 hover:opacity-90 transition-opacity duration-300"
                priority
              />
            </div>
          </div>
        </div>
      </section>

      {/* Contact Portal Module */}
      <Contact />
    </div>
  );
}
