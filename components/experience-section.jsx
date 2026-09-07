"use client";

import { useState } from "react";
import { 
  FiBriefcase, 
  FiCalendar, 
  FiChevronDown, 
  FiChevronUp, 
  FiMapPin, 
  FiLayers, 
  FiCheckCircle,
  FiTerminal
} from "react-icons/fi";
import { expSpecs } from "../data/site-content";
import Reveal from "./ui/reveal";

export default function ExperienceSection() {
  const [expandedId, setExpandedId] = useState("dutient");

  const toggleExpand = (id) => {
    setExpandedId((prev) => (prev === id ? null : id));
  };

  return (
    <section id="experience" className="section-shell border-b border-slate-200 dark:border-slate-800/80 bg-slate-50/70 dark:bg-os-surface/40 transition-colors">
      <div className="page-shell">
        <div className="max-w-5xl mx-auto">
          
          {/* Header */}
          <Reveal>
            <div className="max-w-2xl mb-8">
              <span className="os-pill-cyan">
                <FiTerminal className="h-3 w-3" />
                CAREER TELEMETRY &bull; LOG
              </span>
              <h2 className="mt-2 text-3xl sm:text-4xl font-black tracking-tight text-slate-950 dark:text-white">
                Work History &amp; Experience
              </h2>
              <p className="mt-1 text-sm sm:text-base text-slate-600 dark:text-slate-400 font-sans">
                Track record across B2B AI product management, LLM post-training alignment, and market research.
              </p>
            </div>
          </Reveal>

          {/* Timeline Cards */}
          <div className="space-y-3 font-mono">
            {expSpecs.map((spec, idx) => {
              const isExpanded = expandedId === spec.id;

              return (
                <Reveal key={spec.id} delay={idx * 70}>
                  <div
                    className={`rounded-xl border transition-all p-5 ${
                      isExpanded
                        ? "bg-white border-slate-300 shadow-soft dark:bg-slate-900 dark:border-cyan-500/50 dark:shadow-cyanGlow"
                        : "bg-white/80 border-slate-200 hover:border-slate-300 dark:bg-slate-900/60 dark:border-slate-800 dark:hover:border-slate-700 dark:hover:bg-slate-900/90"
                    }`}
                  >
                    {/* Header Row */}
                    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pb-3 border-b border-slate-200 dark:border-slate-800/80 text-xs">
                      <div className="flex items-center gap-2">
                        <span className="text-slate-500 font-bold">{spec.code}</span>
                        <span className="os-pill-emerald text-[10px]">
                          {spec.status}
                        </span>
                      </div>

                      <div className="flex items-center gap-3 text-slate-600 dark:text-slate-400">
                        <span className="flex items-center gap-1">
                          <FiMapPin className="h-3 w-3 text-slate-400 dark:text-slate-500" />
                          {spec.location}
                        </span>
                        <span className="text-slate-300 dark:text-slate-600">&bull;</span>
                        <span className="flex items-center gap-1 text-cyan-700 dark:text-cyan-400 font-semibold">
                          <FiCalendar className="h-3 w-3 text-slate-400 dark:text-slate-500" />
                          {spec.period}
                        </span>
                      </div>
                    </div>

                    {/* Role & Company */}
                    <div className="mt-3">
                      <h3 className="text-lg sm:text-xl font-black text-slate-950 dark:text-white">
                        {spec.role}
                      </h3>
                      <p className="text-xs sm:text-sm font-bold text-cyan-700 dark:text-cyan-400 mt-0.5">
                        {spec.company}
                      </p>
                    </div>

                    {/* Summary */}
                    <p className="mt-2 text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed font-sans font-normal">
                      {spec.summary}
                    </p>

                    {/* Expandable Deliverables */}
                    {isExpanded && (
                      <div className="mt-4 pt-4 border-t border-slate-200 dark:border-slate-800 animate-fadeIn">
                        <h4 className="text-[10px] font-bold uppercase tracking-wider text-slate-500 mb-2">
                          Key Deliverables &amp; Responsibilities
                        </h4>
                        <ul className="space-y-1.5 font-sans">
                          {spec.bullets.map((bullet, bIdx) => (
                            <li key={bIdx} className="flex items-start gap-2 text-xs sm:text-sm text-slate-700 dark:text-slate-300 leading-relaxed">
                              <span className="text-cyan-600 dark:text-cyan-400 select-none">&bull;</span>
                              <span>{bullet}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    )}

                    {/* Footer / Toggle */}
                    <div className="mt-4 pt-3 border-t border-slate-200 dark:border-slate-800 flex flex-wrap items-center justify-between gap-2 text-xs">
                      <span className="text-slate-600 dark:text-slate-400 text-[11px]">
                        Focus: <strong className="text-slate-900 dark:text-slate-200">{spec.focus}</strong>
                      </span>

                      <button
                        type="button"
                        onClick={() => toggleExpand(spec.id)}
                        className="inline-flex items-center gap-1 font-bold text-cyan-700 hover:text-cyan-800 dark:text-cyan-400 dark:hover:text-cyan-300 transition-colors"
                      >
                        {isExpanded ? (
                          <>
                            Hide Deliverables <FiChevronUp className="h-3.5 w-3.5" />
                          </>
                        ) : (
                          <>
                            View Deliverables <FiChevronDown className="h-3.5 w-3.5" />
                          </>
                        )}
                      </button>
                    </div>
                  </div>
                </Reveal>
              );
            })}
          </div>

        </div>
      </div>
    </section>
  );
}
