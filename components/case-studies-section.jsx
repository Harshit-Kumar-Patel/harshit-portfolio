"use client";

import { useEffect, useMemo, useState } from "react";
import { 
  FiArrowUpRight, 
  FiBarChart2, 
  FiTarget, 
  FiX, 
  FiFileText, 
  FiExternalLink, 
  FiCheckCircle, 
  FiLayers, 
  FiCompass, 
  FiCpu, 
  FiActivity,
  FiZap,
  FiSliders,
  FiTerminal
} from "react-icons/fi";
import { caseStudies } from "../data/site-content";
import Reveal from "./ui/reveal";

const detailSections = [
  { key: "overview", label: "Executive Overview", icon: FiCompass },
  { key: "problem", label: "Problem Space & Validation", icon: FiTarget },
  { key: "usersAffected", label: "Target Personas", icon: FiLayers },
  { key: "keyInsight", label: "Core Product Insight", icon: FiZap },
  { key: "goalSuccessMetric", label: "North Star Success Metrics", icon: FiBarChart2 },
  { key: "approach", label: "Discovery & Execution Approach", icon: FiActivity },
  { key: "prioritizationLogic", label: "Prioritization Logic (RICE)", icon: FiSliders },
  { key: "proposedSolution", label: "Solution & Architecture", icon: FiCpu },
  { key: "whyThisSolution", label: "Strategic Rationale", icon: FiCheckCircle },
  { key: "expectedImpact", label: "Quantifiable Impact", icon: FiBarChart2 },
  { key: "risksTradeoffs", label: "Risks & Mitigations", icon: FiTarget },
  { key: "whatILearned", label: "Retrospective", icon: FiCompass }
];

function renderValue(value) {
  if (Array.isArray(value)) {
    return (
      <ul className="space-y-2">
        {value.map((item, idx) => (
          <li key={idx} className="flex items-start gap-2 text-xs sm:text-sm text-slate-700 dark:text-slate-300 leading-relaxed font-mono">
            <span className="text-cyan-600 dark:text-cyan-400 select-none">&bull;</span>
            <span>{item}</span>
          </li>
        ))}
      </ul>
    );
  }

  return <p className="text-xs sm:text-sm leading-relaxed text-slate-700 dark:text-slate-300 font-mono">{value}</p>;
}

/* Linear-style Slide-Over PRD Drawer */
function SlideOverDrawer({ study, onClose }) {
  useEffect(() => {
    if (!study) return;

    const handleKeyDown = (e) => {
      if (e.key === "Escape") onClose();
    };

    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", handleKeyDown);

    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [study, onClose]);

  if (!study) return null;

  return (
    <div className="fixed inset-0 z-50 overflow-hidden font-mono">
      {/* Backdrop */}
      <div 
        className="fixed inset-0 bg-slate-950/60 backdrop-blur-sm transition-opacity" 
        onClick={onClose} 
        aria-hidden="true" 
      />

      {/* Slide-over panel container */}
      <div className="fixed inset-y-0 right-0 flex max-w-full pl-6 sm:pl-16">
        <div 
          role="dialog"
          aria-modal="true"
          aria-labelledby="drawer-title"
          className="w-screen max-w-2xl bg-white dark:bg-os-surface border-l border-slate-200 dark:border-slate-800 shadow-2xl flex flex-col justify-between animate-drawerSlide text-slate-900 dark:text-slate-100"
        >
          {/* Drawer Header */}
          <div className="p-6 border-b border-slate-200 dark:border-slate-800 bg-slate-50/90 dark:bg-slate-900/90 shrink-0">
            <div className="flex items-center justify-between gap-4">
              <div className="flex items-center gap-2">
                <span className="os-pill-cyan">
                  PRD SPECIFICATION
                </span>
                <span className="text-xs text-slate-500 font-bold">
                  ID: {study.id.toUpperCase()}
                </span>
              </div>

              <button
                type="button"
                aria-label="Close drawer"
                onClick={onClose}
                className="flex h-8 w-8 items-center justify-center rounded-lg border border-slate-200 bg-white text-slate-600 hover:text-slate-950 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-400 dark:hover:text-white transition-colors"
              >
                <FiX className="h-4 w-4" />
              </button>
            </div>

            <h3 id="drawer-title" className="mt-3 text-xl sm:text-2xl font-black tracking-tight text-slate-950 dark:text-white">
              {study.title} — {study.subtitle}
            </h3>
            <p className="mt-1 text-xs text-slate-600 dark:text-slate-400 font-normal font-sans">
              {study.headline}
            </p>

            {/* External Action Links */}
            <div className="mt-4 flex flex-wrap gap-2 pt-2">
              {study.demoUrl && (
                <a
                  href={study.demoUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-lg bg-cyan-600 px-3 py-1.5 text-xs font-bold text-white hover:bg-cyan-500 shadow-subtle dark:bg-cyan-500 dark:text-slate-950 dark:hover:bg-cyan-400 dark:shadow-cyanGlow"
                >
                  Launch Prototype
                  <FiExternalLink className="h-3 w-3" />
                </a>
              )}
              {study.caseStudyUrl && (
                <a
                  href={study.caseStudyUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-3 py-1.5 text-xs font-bold text-slate-800 hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200 dark:hover:text-white"
                >
                  Case Study Site
                  <FiArrowUpRight className="h-3 w-3" />
                </a>
              )}
            </div>
          </div>

          {/* Drawer Body */}
          <div className="flex-1 overflow-y-auto p-6 space-y-6">
            {/* Metrics Chips */}
            <div className="grid grid-cols-3 gap-2">
              {study.metrics.map((m, idx) => (
                <div key={idx} className="p-3 rounded-lg border border-slate-200 bg-slate-50 dark:border-slate-800 dark:bg-slate-900/60 shadow-subtle">
                  <p className="text-[10px] uppercase font-bold text-slate-500">{m.label}</p>
                  <p className="mt-0.5 text-lg font-black text-cyan-700 dark:text-cyan-400">{m.value}</p>
                  <p className="text-[10px] text-slate-600 dark:text-slate-400 leading-tight mt-0.5 font-sans">{m.note}</p>
                </div>
              ))}
            </div>

            {/* Spec Sections */}
            <div className="space-y-4 pt-2">
              {detailSections.map((sec) => {
                const content = study[sec.key];
                if (!content) return null;
                const Icon = sec.icon;

                return (
                  <div key={sec.key} className="rounded-xl border border-slate-200 bg-slate-50/70 dark:border-slate-800 dark:bg-slate-900/50 p-4">
                    <div className="flex items-center gap-2 mb-2">
                      <Icon className="h-3.5 w-3.5 text-cyan-700 dark:text-cyan-400" />
                      <h4 className="text-xs font-bold uppercase tracking-wider text-slate-900 dark:text-slate-200">
                        {sec.label}
                      </h4>
                    </div>
                    <div className="pt-2 border-t border-slate-200 dark:border-slate-800/80">
                      {renderValue(content)}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Drawer Footer */}
          <div className="p-4 border-t border-slate-200 bg-slate-50 dark:border-slate-800 dark:bg-slate-900/90 flex items-center justify-between text-xs shrink-0 text-slate-500">
            <span>Harshit Kumar Patel &bull; Product OS</span>
            <button
              type="button"
              onClick={onClose}
              className="rounded-lg bg-slate-950 px-4 py-2 font-bold text-white hover:bg-slate-800 dark:bg-white dark:text-slate-950 dark:hover:bg-slate-200"
            >
              Close Drawer (ESC)
            </button>
          </div>

        </div>
      </div>
    </div>
  );
}

export default function CaseStudiesSection({ viewMode }) {
  const [activeDrawerStudy, setActiveDrawerStudy] = useState(null);
  const [filter, setFilter] = useState("all");

  const filteredStudies = useMemo(() => {
    if (filter === "all") return caseStudies;
    return caseStudies.filter((item) => item.category === filter);
  }, [filter]);

  return (
    <section id="case-studies" className="section-shell border-b border-slate-200 dark:border-slate-800/80 bg-white dark:bg-os-bg transition-colors">
      <div className="page-shell">
        <div className="max-w-5xl mx-auto">
          
          {/* Header */}
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8">
            <Reveal>
              <div>
                <div className="flex items-center gap-2">
                  <span className="os-pill-cyan">
                    <FiFileText className="h-3 w-3" />
                    PRODUCT ARTIFACTS &bull; PRDS
                  </span>
                  <span className="font-mono text-xs text-slate-500 hidden sm:inline">
                    {viewMode === "recruiter" ? "[Recruiter Fast-Track]" : "[Deep-Dive PM Spec Active]"}
                  </span>
                </div>
                <h2 className="mt-2 text-3xl sm:text-4xl font-black tracking-tight text-slate-950 dark:text-white">
                  Shipped Products &amp; Case Studies
                </h2>
                <p className="mt-1 text-sm sm:text-base text-slate-600 dark:text-slate-400 max-w-xl font-sans">
                  {viewMode === "recruiter"
                    ? "Scannable product outcomes, impact metrics, and user growth data."
                    : "Comprehensive engineering PRDs, acceptance criteria, and RICE prioritization models."}
                </p>
              </div>
            </Reveal>

            {/* Filter Tabs */}
            <Reveal delay={100}>
              <div className="flex items-center gap-1.5 p-1 rounded-lg border border-slate-200 bg-white dark:border-slate-800 dark:bg-slate-900/90 font-mono text-xs self-start md:self-auto shadow-subtle">
                <button
                  type="button"
                  onClick={() => setFilter("all")}
                  className={`px-3 py-1.5 rounded-md font-bold transition-colors ${
                    filter === "all" ? "bg-slate-950 text-white dark:bg-cyan-500 dark:text-slate-950 dark:shadow-cyanGlow" : "text-slate-600 hover:text-slate-950 dark:text-slate-400 dark:hover:text-white"
                  }`}
                >
                  All ({caseStudies.length})
                </button>
                <button
                  type="button"
                  onClick={() => setFilter("ai")}
                  className={`px-3 py-1.5 rounded-md font-bold transition-colors ${
                    filter === "ai" ? "bg-slate-950 text-white dark:bg-cyan-500 dark:text-slate-950 dark:shadow-cyanGlow" : "text-slate-600 hover:text-slate-950 dark:text-slate-400 dark:hover:text-white"
                  }`}
                >
                  AI SaaS
                </button>
                <button
                  type="button"
                  onClick={() => setFilter("ux")}
                  className={`px-3 py-1.5 rounded-md font-bold transition-colors ${
                    filter === "ux" ? "bg-slate-950 text-white dark:bg-cyan-500 dark:text-slate-950 dark:shadow-cyanGlow" : "text-slate-600 hover:text-slate-950 dark:text-slate-400 dark:hover:text-white"
                  }`}
                >
                  UX &amp; Platforms
                </button>
              </div>
            </Reveal>
          </div>

          {/* Product Cards Grid */}
          <div className="space-y-4">
            {filteredStudies.map((study, idx) => (
              <Reveal key={study.id} delay={idx * 70}>
                <div className="os-card-hover group font-mono">
                  
                  {/* Top Bar */}
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pb-3 border-b border-slate-200 dark:border-slate-800/80">
                    <div className="flex items-center gap-2 text-xs">
                      <span className="text-slate-400 dark:text-slate-500 font-bold">{`0${idx + 1}`}</span>
                      <span className="text-cyan-700 dark:text-cyan-400 font-bold uppercase">{study.subtitle}</span>
                    </div>

                    <span className="os-pill-emerald self-start sm:self-auto text-[10px]">
                      {study.impact}
                    </span>
                  </div>

                  {/* Body Content */}
                  <div className="mt-4 grid md:grid-cols-[1.5fr_1fr] gap-6 items-start">
                    <div>
                      <h3 className="text-xl sm:text-2xl font-black tracking-tight text-slate-950 dark:text-white group-hover:text-cyan-700 dark:group-hover:text-cyan-400 transition-colors">
                        {study.title}
                      </h3>
                      <p className="mt-2 text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed font-sans font-normal">
                        {study.summary}
                      </p>

                      <div className="mt-4 flex flex-wrap gap-1.5">
                        {study.tags.map((tag) => (
                          <span key={tag} className="kbd-badge text-[10px]">
                            {tag}
                          </span>
                        ))}
                      </div>
                    </div>

                    {/* Right column: Metrics & Drawer Button */}
                    <div className="p-4 rounded-xl border border-slate-200 bg-slate-50/80 dark:border-slate-800 dark:bg-slate-900/60 space-y-3">
                      <div className="grid grid-cols-2 gap-2">
                        {study.metrics.slice(0, 2).map((m, mIdx) => (
                          <div key={mIdx}>
                            <p className="text-[9px] uppercase font-bold text-slate-500">{m.label}</p>
                            <p className="text-base font-black text-cyan-700 dark:text-cyan-400 mt-0.5">{m.value}</p>
                          </div>
                        ))}
                      </div>

                      <div className="pt-3 border-t border-slate-200 dark:border-slate-800 flex flex-col gap-2">
                        <button
                          type="button"
                          onClick={() => setActiveDrawerStudy(study)}
                          className="w-full btn-os-primary flex items-center justify-center gap-1.5 text-xs"
                        >
                          <FiFileText className="h-3.5 w-3.5" />
                          Inspect PRD Spec
                        </button>

                        <div className="flex items-center justify-center gap-3 pt-1 text-xs">
                          {study.demoUrl && (
                            <a
                              href={study.demoUrl}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="inline-flex items-center gap-1 text-slate-600 hover:text-cyan-700 dark:text-slate-400 dark:hover:text-cyan-400 transition-colors font-semibold"
                            >
                              Live App <FiArrowUpRight className="h-3 w-3" />
                            </a>
                          )}
                          {study.caseStudyUrl && (
                            <a
                              href={study.caseStudyUrl}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="inline-flex items-center gap-1 text-slate-600 hover:text-cyan-700 dark:text-slate-400 dark:hover:text-cyan-400 transition-colors font-semibold"
                            >
                              Case Study <FiArrowUpRight className="h-3 w-3" />
                            </a>
                          )}
                        </div>
                      </div>
                    </div>
                  </div>

                </div>
              </Reveal>
            ))}
          </div>

        </div>
      </div>

      {/* Slide-over Drawer */}
      {activeDrawerStudy && (
        <SlideOverDrawer
          study={activeDrawerStudy}
          onClose={() => setActiveDrawerStudy(null)}
        />
      )}
    </section>
  );
}
