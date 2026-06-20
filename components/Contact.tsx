"use client";

import React, { useState } from "react";
import { Mail, Phone, MapPin, Copy, Check, Send, Sparkles } from "lucide-react";

const Github = ({ className }: { className?: string }) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width="16"
    height="16"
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
    width="16"
    height="16"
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

export default function Contact() {
  const [copiedText, setCopiedText] = useState<string | null>(null);
  const [formData, setFormData] = useState({ name: "", email: "", subject: "", message: "" });
  const [status, setStatus] = useState<"idle" | "sending" | "success" | "error">("idle");

  const copyToClipboard = (text: string, label: string) => {
    navigator.clipboard.writeText(text);
    setCopiedText(label);
    setTimeout(() => setCopiedText(null), 2000);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name || !formData.email || !formData.message) {
      setStatus("error");
      return;
    }
    setStatus("sending");
    
    // Simulate submission delay
    setTimeout(() => {
      setStatus("success");
      setFormData({ name: "", email: "", subject: "", message: "" });
      setTimeout(() => setStatus("idle"), 5000);
    }, 1500);
  };

  return (
    <section id="contact" className="py-24 relative border-t border-zinc-900 bg-[#030303]">
      <div className="absolute top-1/2 left-10 w-[300px] h-[300px] rounded-full glow-bg-cyan opacity-10 pointer-events-none" />

      <div className="max-w-6xl mx-auto px-6 md:px-8 relative z-10">
        {/* Section Header */}
        <div className="flex flex-col items-center text-center mb-16">
          <div className="flex items-center gap-2 text-violet-400 text-sm font-semibold uppercase tracking-wider mb-2">
            <Mail className="w-4 h-4" />
            <span>Connection Portal</span>
          </div>
          <h2 className="text-3xl md:text-4xl font-bold tracking-tight text-white">
            Get In Touch
          </h2>
          <div className="w-12 h-1 bg-gradient-to-r from-violet-500 to-cyan-500 rounded mt-4" />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 max-w-5xl mx-auto items-stretch">
          {/* Contact Details Card */}
          <div className="lg:col-span-5 glass-card rounded-3xl p-6 md:p-8 flex flex-col justify-between border-zinc-800">
            <div>
              <h3 className="text-lg font-bold text-white mb-2">Contact Details</h3>
              <p className="text-xs text-zinc-400 mb-8 leading-relaxed">
                Reach out directly via email or phone, or connect through LinkedIn and GitHub.
              </p>

              <div className="space-y-4">
                {/* Primary Email */}
                <div className="p-4 rounded-2xl bg-zinc-900/40 border border-zinc-800/80 hover:border-zinc-700/85 transition-all flex items-center justify-between group">
                  <div className="flex items-center gap-3">
                    <div className="p-2.5 rounded-xl bg-violet-500/5 text-violet-400">
                      <Mail className="w-4 h-4" />
                    </div>
                    <div>
                      <div className="text-[10px] font-bold text-zinc-500 uppercase">Primary Email</div>
                      <div className="text-xs font-medium text-zinc-200 mt-0.5">zahra.khan2241@gmail.com</div>
                    </div>
                  </div>
                  <button
                    onClick={() => copyToClipboard("zahra.khan2241@gmail.com", "primary-email")}
                    className="p-2 rounded-lg text-zinc-500 hover:text-white hover:bg-zinc-800 transition-colors"
                    aria-label="Copy primary email"
                  >
                    {copiedText === "primary-email" ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
                  </button>
                </div>

                {/* Academic Email */}
                <div className="p-4 rounded-2xl bg-zinc-900/40 border border-zinc-800/80 hover:border-zinc-700/85 transition-all flex items-center justify-between group">
                  <div className="flex items-center gap-3">
                    <div className="p-2.5 rounded-xl bg-violet-500/5 text-violet-400">
                      <Mail className="w-4 h-4" />
                    </div>
                    <div>
                      <div className="text-[10px] font-bold text-zinc-500 uppercase">Academic Email</div>
                      <div className="text-xs font-medium text-zinc-200 mt-0.5">zahra.khan1@lc.cuny.edu</div>
                    </div>
                  </div>
                  <button
                    onClick={() => copyToClipboard("zahra.khan1@lc.cuny.edu", "cuny-email")}
                    className="p-2 rounded-lg text-zinc-500 hover:text-white hover:bg-zinc-800 transition-colors"
                    aria-label="Copy academic email"
                  >
                    {copiedText === "cuny-email" ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
                  </button>
                </div>

                {/* Phone */}
                <div className="p-4 rounded-2xl bg-zinc-900/40 border border-zinc-800/80 hover:border-zinc-700/85 transition-all flex items-center justify-between group">
                  <div className="flex items-center gap-3">
                    <div className="p-2.5 rounded-xl bg-cyan-500/5 text-cyan-400">
                      <Phone className="w-4 h-4" />
                    </div>
                    <div>
                      <div className="text-[10px] font-bold text-zinc-500 uppercase">Direct Line</div>
                      <div className="text-xs font-medium text-zinc-200 mt-0.5">347-879-4393</div>
                    </div>
                  </div>
                  <button
                    onClick={() => copyToClipboard("347-879-4393", "phone")}
                    className="p-2 rounded-lg text-zinc-500 hover:text-white hover:bg-zinc-800 transition-colors"
                    aria-label="Copy phone number"
                  >
                    {copiedText === "phone" ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
                  </button>
                </div>

                {/* Location */}
                <div className="p-4 rounded-2xl bg-zinc-900/40 border border-zinc-800/80 flex items-center gap-3">
                  <div className="p-2.5 rounded-xl bg-zinc-800 text-zinc-400">
                    <MapPin className="w-4 h-4" />
                  </div>
                  <div>
                    <div className="text-[10px] font-bold text-zinc-500 uppercase">Base Location</div>
                    <div className="text-xs font-medium text-zinc-200 mt-0.5">Bronx, NY</div>
                  </div>
                </div>
              </div>
            </div>

            {/* Social footer */}
            <div className="pt-8 border-t border-zinc-900/60 mt-8 flex justify-center gap-4">
              <a
                href="https://github.com/ZahraKhan1812"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 px-4 py-2 rounded-lg bg-zinc-900 border border-zinc-800 text-xs font-bold text-zinc-400 hover:text-white hover:border-zinc-700 transition-all"
                id="contact-github-link"
              >
                <Github className="w-4 h-4" />
                <span>GitHub</span>
              </a>
              <a
                href="https://linkedin.com/in/khan-zahra"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 px-4 py-2 rounded-lg bg-zinc-900 border border-zinc-800 text-xs font-bold text-zinc-400 hover:text-white hover:border-zinc-700 transition-all"
                id="contact-linkedin-link"
              >
                <Linkedin className="w-4 h-4" />
                <span>LinkedIn</span>
              </a>
            </div>
          </div>

          {/* Form Card */}
          <div className="lg:col-span-7 glass-card rounded-3xl p-6 md:p-8 border-zinc-800">
            <h3 className="text-lg font-bold text-white mb-6">Drop a Message</h3>

            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-1.5">
                  <label htmlFor="form-name" className="text-[10px] font-bold text-zinc-500 uppercase">Your Name</label>
                  <input
                    id="form-name"
                    type="text"
                    required
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    className="w-full bg-zinc-900 border border-zinc-800 rounded-xl px-4 py-2.5 text-xs text-zinc-200 focus:outline-none focus:border-violet-500 transition-colors"
                    placeholder="John Doe"
                  />
                </div>
                <div className="space-y-1.5">
                  <label htmlFor="form-email" className="text-[10px] font-bold text-zinc-500 uppercase">Email Address</label>
                  <input
                    id="form-email"
                    type="email"
                    required
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    className="w-full bg-zinc-900 border border-zinc-800 rounded-xl px-4 py-2.5 text-xs text-zinc-200 focus:outline-none focus:border-violet-500 transition-colors"
                    placeholder="john@example.com"
                  />
                </div>
              </div>

              <div className="space-y-1.5">
                <label htmlFor="form-subject" className="text-[10px] font-bold text-zinc-500 uppercase">Subject</label>
                <input
                  id="form-subject"
                  type="text"
                  value={formData.subject}
                  onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                  className="w-full bg-zinc-900 border border-zinc-800 rounded-xl px-4 py-2.5 text-xs text-zinc-200 focus:outline-none focus:border-violet-500 transition-colors"
                  placeholder="Opportunity description"
                />
              </div>

              <div className="space-y-1.5">
                <label htmlFor="form-message" className="text-[10px] font-bold text-zinc-500 uppercase">Message</label>
                <textarea
                  id="form-message"
                  required
                  rows={4}
                  value={formData.message}
                  onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                  className="w-full bg-zinc-900 border border-zinc-800 rounded-xl px-4 py-2.5 text-xs text-zinc-200 focus:outline-none focus:border-violet-500 transition-colors resize-none"
                  placeholder="Hello Zahra, I'd like to discuss a project with you..."
                />
              </div>

              <button
                type="submit"
                disabled={status === "sending"}
                className="w-full flex items-center justify-center gap-2 py-3 rounded-xl bg-gradient-to-r from-violet-600 to-cyan-500 hover:from-violet-500 hover:to-cyan-400 text-white font-bold text-xs hover:scale-[1.01] active:scale-95 disabled:opacity-50 transition-all cursor-pointer"
                id="contact-form-submit"
              >
                <Send className="w-4 h-4" />
                <span>{status === "sending" ? "Sending Details..." : "Send Message"}</span>
              </button>

              {/* Status Notifications */}
              {status === "success" && (
                <div className="p-3.5 rounded-xl border border-emerald-500/20 bg-emerald-500/5 text-emerald-400 text-xs font-semibold flex items-center gap-2">
                  <Sparkles className="w-4 h-4" />
                  <span>Success! Your mock message was transmitted correctly. Thank you.</span>
                </div>
              )}
              {status === "error" && (
                <div className="p-3.5 rounded-xl border border-red-500/20 bg-red-500/5 text-red-400 text-xs font-semibold">
                  Error: Please fill in all required fields.
                </div>
              )}
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
