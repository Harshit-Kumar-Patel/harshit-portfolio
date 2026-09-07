"use client";

import { 
  FiArrowRight, 
  FiDownload, 
  FiMail, 
  FiZap, 
  FiCode, 
  FiActivity, 
  FiCpu, 
  FiTerminal,
  FiCheckCircle,
  FiSearch
} from "react-icons/fi";
import { contactLinks } from "../data/site-content";
import Reveal from "./ui/reveal";

export default function HeroSection({ viewMode, onViewModeToggle }) {
  const telemetry = [
    { label: "Role Target", value: "Associate Product Manager" },
    { label: "AI Post-Training", value: "LLM Eval & Alignment" },
    { label: "Discovery Speed", value: "Customer &rarr; PRD Sprints" },
    { label: "Status", value: "Available Immediately" }
  ];

  return (
    <section id="home" className="relative pt-28 sm:pt-36 pb-16 border-b border-slate-200/80 dark:border-slate-800/80 overflow-hidden">
      {/* Background radial glow */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[750px] h-[350px] bg-gradient-to-b from-indigo-500/10 via-cyan-500/5 to-transparent blur-3xl pointer-events-none -z-10" />

      <div className="page-shell">
        <div className="max-w-4xl mx-auto text-center flex flex-col items-center">
          
          {/* OS Status Pill */}
          <Reveal>
            <div className="inline-flex items-center gap-2 rounded-full border border-emerald-500/30 bg-emerald-50/80 px-3.5 py-1 text-xs font-mono font-semibold text-emerald-800 shadow-sm backdrop-blur-sm dark:bg-emerald-950/40 dark:text-emerald-300">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
                <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500" />
              </span>
              <span>SYSTEM ONLINE &bull; OPEN FOR APM / PM ROLES</span>
            </div>
          </Reveal>

          {/* Main Headline */}
          <Reveal delay={100}>
            <h1 className="mt-6 text-4xl sm:text-6xl md:text-7xl font-black tracking-[-0.04em] text-slate-950 dark:text-white leading-[1.08] max-w-3xl">
              Architecting <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 via-indigo-600 to-slate-900 dark:from-cyan-400 dark:via-indigo-400 dark:to-white">AI Products &amp; Discovery</span> from 0 to 1.
            </h1>
          </Reveal>

          {/* Subtitle */}
          <Reveal delay={200}>
            <p className="mt-6 text-base sm:text-lg text-slate-600 dark:text-slate-400 leading-relaxed max-w-2xl font-normal">
              I am an <strong className="text-slate-900 dark:text-slate-100">Associate Product Manager</strong> operating at the intersection of customer empathy, LLM evaluation workflows, and disciplined agile execution.
            </p>
          </Reveal>

          {/* Dual-View Mode Switcher Banner */}
          <Reveal delay={250}>
            <div className="mt-8 p-1.5 rounded-xl border border-slate-200 bg-white/90 shadow-soft dark:border-slate-800 dark:bg-slate-900/90 dark:shadow-lift inline-flex items-center gap-2 font-mono text-xs">
              <span className="text-slate-500 text-[11px] px-2 hidden sm:inline">VIEW PERSPECTIVE:</span>
              <button
                type="button"
                onClick={() => viewMode !== "recruiter" && onViewModeToggle()}
                className={`flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg font-bold transition-all ${
                  viewMode === "recruiter"
                    ? "bg-slate-950 text-white shadow-sm dark:bg-cyan-500 dark:text-slate-950 dark:shadow-cyanGlow"
                    : "text-slate-600 hover:text-slate-950 dark:text-slate-400 dark:hover:text-white"
                }`}
              >
                <FiZap className="h-3.5 w-3.5 text-emerald-500 dark:text-slate-950" />
                ⚡ Recruiter Fast-Track (60s)
              </button>
              <button
                type="button"
                onClick={() => viewMode !== "spec" && onViewModeToggle()}
                className={`flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg font-bold transition-all ${
                  viewMode === "spec"
                    ? "bg-slate-950 text-white shadow-sm dark:bg-indigo-600 dark:text-white dark:shadow-indigoGlow"
                    : "text-slate-600 hover:text-slate-950 dark:text-slate-400 dark:hover:text-white"
                }`}
              >
                <FiCode className="h-3.5 w-3.5 text-indigo-400 dark:text-white" />
                🛠️ Deep-Dive PM Spec Mode
              </button>
            </div>
          </Reveal>

          {/* Action CTAs */}
          <Reveal delay={300}>
            <div className="mt-8 flex flex-wrap gap-3 justify-center items-center font-mono">
              <a 
                href="#case-studies" 
                className="btn-os-cyan"
              >
                Explore Case Studies
                <FiArrowRight className="h-4 w-4" />
              </a>
              <a 
                href="/resume.pdf" 
                download
                className="btn-os-secondary"
              >
                <FiDownload className="h-4 w-4 text-slate-500 dark:text-slate-400" />
                Download CV (PDF)
              </a>
              <a
                href="#contact"
                className="btn-os-secondary text-slate-700 hover:text-slate-950 dark:text-slate-400 dark:hover:text-white"
              >
                <FiMail className="h-4 w-4" />
                Contact Me
              </a>
            </div>
          </Reveal>

          {/* Telemetry Chips Bar */}
          <Reveal delay={400}>
            <div className="mt-12 w-full grid grid-cols-2 md:grid-cols-4 gap-2.5 text-left font-mono">
              {telemetry.map((item, idx) => (
                <div 
                  key={idx} 
                  className="rounded-xl border border-slate-200/90 bg-white/80 p-3.5 backdrop-blur-sm shadow-subtle hover:border-slate-300 dark:border-slate-800/80 dark:bg-slate-900/50 dark:hover:border-slate-700 transition-colors"
                >
                  <p className="text-[10px] uppercase font-bold text-slate-500 tracking-wider">
                    {item.label}
                  </p>
                  <p className="mt-1 text-xs sm:text-sm font-bold text-slate-900 dark:text-slate-200 truncate">
                    {item.value}
                  </p>
                </div>
              ))}
            </div>
          </Reveal>

        </div>
      </div>
    </section>
  );
}
