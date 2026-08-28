"use client";

import React, { useState } from "react";
import { personalData } from "@/data/personal";
import { Mail, Copy, Check, Send, Github, Linkedin, ArrowUpRight, MessageSquare } from "lucide-react";

export const Contact: React.FC = () => {
  const [copied, setCopied] = useState(false);
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });

  const handleCopyEmail = () => {
    navigator.clipboard.writeText(personalData.contactEmail);
    setCopied(true);
    setTimeout(() => setCopied(false), 2500);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const mailtoUrl = `mailto:${personalData.contactEmail}?subject=${encodeURIComponent(
      formData.subject || `Message from ${formData.name}`
    )}&body=${encodeURIComponent(
      `Hi Samyak,\n\n${formData.message}\n\nFrom: ${formData.name} (${formData.email})`
    )}`;
    window.location.href = mailtoUrl;
  };

  return (
    <section id="contact" className="py-24 border-t border-stone-200/80 dark:border-white/[0.08] scroll-mt-20">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-stone-200/70 dark:bg-zinc-900 border border-stone-300/80 dark:border-white/[0.08] text-stone-700 dark:text-zinc-300 text-xs font-mono mb-4">
            <Mail className="w-3.5 h-3.5 text-stone-600 dark:text-zinc-400" />
            <span>05 / GET IN TOUCH</span>
          </div>
          <h2 className="text-3xl sm:text-5xl font-bold text-stone-900 dark:text-white font-sans tracking-tight mb-4">
            Let's Connect & Collaborate.
          </h2>
          <p className="text-base text-stone-600 dark:text-zinc-400 font-sans leading-relaxed">
            Whether you want to chat about AI/ML, C++, hackathons, football, or DTU engineering life, my inbox is always open.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start max-w-5xl mx-auto">
          
          {/* Direct Channels */}
          <div className="lg:col-span-5 space-y-4">
            <div className="p-6 sm:p-7 rounded-2xl bg-white/80 dark:bg-zinc-900/70 border border-stone-200/90 dark:border-white/[0.08] backdrop-blur-xl space-y-6 shadow-sm">
              <h3 className="text-base font-bold font-sans text-stone-900 dark:text-white flex items-center gap-2">
                <MessageSquare className="w-4 h-4 text-stone-600 dark:text-zinc-400" />
                <span>Direct Contact</span>
              </h3>

              <div className="space-y-3">
                {/* One-click email copy widget */}
                <div className="p-4 rounded-xl bg-stone-50 dark:bg-zinc-950/80 border border-stone-200 dark:border-white/[0.06] flex items-center justify-between gap-3">
                  <div className="min-w-0">
                    <span className="text-[11px] font-mono text-stone-500 block uppercase tracking-wider">
                      Email Address
                    </span>
                    <span className="text-sm font-sans text-stone-900 dark:text-zinc-200 font-semibold truncate block">
                      {personalData.contactEmail}
                    </span>
                  </div>
                  <button
                    onClick={handleCopyEmail}
                    className="p-2.5 rounded-lg bg-stone-200/80 dark:bg-zinc-800 hover:bg-stone-300 dark:hover:bg-zinc-700 text-stone-800 dark:text-zinc-300 border border-stone-300 dark:border-white/[0.08] transition-all shrink-0"
                    aria-label="Copy email address"
                  >
                    {copied ? (
                      <Check className="w-4 h-4 text-emerald-600 dark:text-emerald-400" />
                    ) : (
                      <Copy className="w-4 h-4" />
                    )}
                  </button>
                </div>

                {/* GitHub & LinkedIn Profiles */}
                <div className="grid grid-cols-2 gap-3 pt-2">
                  <a
                    href="https://github.com"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="p-3.5 rounded-xl bg-stone-50 hover:bg-stone-100 dark:bg-zinc-950/80 dark:hover:bg-zinc-800 border border-stone-200 dark:border-white/[0.06] text-stone-800 dark:text-zinc-300 hover:text-stone-950 dark:hover:text-white flex items-center justify-between text-xs font-sans font-semibold transition-all group"
                  >
                    <span className="flex items-center gap-2">
                      <Github className="w-4 h-4 text-stone-900 dark:text-white" />
                      <span>GitHub</span>
                    </span>
                    <ArrowUpRight className="w-3.5 h-3.5 text-stone-400 group-hover:text-stone-900 dark:group-hover:text-white transition-colors" />
                  </a>

                  <a
                    href="https://www.linkedin.com/in/samyak-jain-723bb1424?utm_source=share_via&utm_content=profile&utm_medium=member_android"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="p-3.5 rounded-xl bg-stone-50 hover:bg-stone-100 dark:bg-zinc-950/80 dark:hover:bg-zinc-800 border border-stone-200 dark:border-white/[0.06] text-stone-800 dark:text-zinc-300 hover:text-stone-950 dark:hover:text-white flex items-center justify-between text-xs font-sans font-semibold transition-all group"
                  >
                    <span className="flex items-center gap-2">
                      <Linkedin className="w-4 h-4 text-sky-700 dark:text-blue-400" />
                      <span>LinkedIn</span>
                    </span>
                    <ArrowUpRight className="w-3.5 h-3.5 text-stone-400 group-hover:text-stone-900 dark:group-hover:text-white transition-colors" />
                  </a>
                </div>
              </div>

              {/* Status Banner */}
              <div className="p-4 rounded-xl bg-emerald-50/70 dark:bg-zinc-950/60 border border-emerald-200/80 dark:border-white/[0.06] text-xs font-sans text-emerald-900 dark:text-zinc-300 space-y-1">
                <div className="flex items-center gap-2 font-semibold text-emerald-800 dark:text-white">
                  <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
                  <span>Student & Active Learner</span>
                </div>
                <p className="text-[11px] text-emerald-700 dark:text-zinc-400">
                  Open to exciting projects, hackathons, open source, and AI discussions.
                </p>
              </div>

            </div>
          </div>

          {/* Quick Message Form */}
          <div className="lg:col-span-7">
            <div className="p-6 sm:p-8 rounded-2xl bg-white/80 dark:bg-zinc-900/70 border border-stone-200/90 dark:border-white/[0.08] backdrop-blur-xl shadow-sm">
              <h3 className="text-base font-bold font-sans text-stone-900 dark:text-white mb-6 flex items-center gap-2">
                <Send className="w-4 h-4 text-stone-600 dark:text-zinc-400" />
                <span>Send a Direct Note</span>
              </h3>

              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="space-y-1.5">
                    <label
                      htmlFor="contact-name"
                      className="text-xs font-mono text-stone-600 dark:text-zinc-400 uppercase tracking-wider"
                    >
                      Your Name
                    </label>
                    <input
                      id="contact-name"
                      type="text"
                      required
                      value={formData.name}
                      onChange={(e) =>
                        setFormData({ ...formData, name: e.target.value })
                      }
                      placeholder="e.g. Alex"
                      className="w-full px-4 py-2.5 rounded-xl bg-stone-50 dark:bg-zinc-950/90 border border-stone-200 dark:border-white/[0.08] focus:border-stone-500 dark:focus:border-white/[0.3] focus:outline-none text-stone-900 dark:text-zinc-200 text-sm placeholder:text-stone-400 font-sans"
                    />
                  </div>

                  <div className="space-y-1.5">
                    <label
                      htmlFor="contact-email"
                      className="text-xs font-mono text-stone-600 dark:text-zinc-400 uppercase tracking-wider"
                    >
                      Your Email
                    </label>
                    <input
                      id="contact-email"
                      type="email"
                      required
                      value={formData.email}
                      onChange={(e) =>
                        setFormData({ ...formData, email: e.target.value })
                      }
                      placeholder="alex@example.com"
                      className="w-full px-4 py-2.5 rounded-xl bg-stone-50 dark:bg-zinc-950/90 border border-stone-200 dark:border-white/[0.08] focus:border-stone-500 dark:focus:border-white/[0.3] focus:outline-none text-stone-900 dark:text-zinc-200 text-sm placeholder:text-stone-400 font-sans"
                    />
                  </div>
                </div>

                <div className="space-y-1.5">
                  <label
                    htmlFor="contact-subject"
                    className="text-xs font-mono text-stone-600 dark:text-zinc-400 uppercase tracking-wider"
                  >
                    Subject
                  </label>
                  <input
                    id="contact-subject"
                    type="text"
                    required
                    value={formData.subject}
                    onChange={(e) =>
                      setFormData({ ...formData, subject: e.target.value })
                    }
                    placeholder="Collaboration / Chat / Projects"
                    className="w-full px-4 py-2.5 rounded-xl bg-stone-50 dark:bg-zinc-950/90 border border-stone-200 dark:border-white/[0.08] focus:border-stone-500 dark:focus:border-white/[0.3] focus:outline-none text-stone-900 dark:text-zinc-200 text-sm placeholder:text-stone-400 font-sans"
                  />
                </div>

                <div className="space-y-1.5">
                  <label
                    htmlFor="contact-message"
                    className="text-xs font-mono text-stone-600 dark:text-zinc-400 uppercase tracking-wider"
                  >
                    Message
                  </label>
                  <textarea
                    id="contact-message"
                    required
                    rows={4}
                    value={formData.message}
                    onChange={(e) =>
                      setFormData({ ...formData, message: e.target.value })
                    }
                    placeholder="Write your message here..."
                    className="w-full px-4 py-2.5 rounded-xl bg-stone-50 dark:bg-zinc-950/90 border border-stone-200 dark:border-white/[0.08] focus:border-stone-500 dark:focus:border-white/[0.3] focus:outline-none text-stone-900 dark:text-zinc-200 text-sm placeholder:text-stone-400 font-sans resize-none"
                  />
                </div>

                <button
                  type="submit"
                  className="w-full py-3 px-6 rounded-xl bg-stone-900 hover:bg-stone-800 text-white dark:bg-white dark:hover:bg-zinc-200 dark:text-zinc-950 font-semibold text-sm font-sans flex items-center justify-center gap-2 transition-all shadow-md active:scale-[0.99]"
                >
                  <Send className="w-4 h-4" />
                  <span>Send Message via Email</span>
                </button>
              </form>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
};
