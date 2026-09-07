"use client";

import { useState } from "react";
import { 
  FiLayers, 
  FiCpu, 
  FiTrendingUp, 
  FiTool, 
  FiCheckCircle, 
  FiZap,
  FiArrowRight 
} from "react-icons/fi";
import { skillCategories, caseStudies } from "../data/site-content";
import Reveal from "./ui/reveal";

export default function SkillsSection() {
  const [selectedSkill, setSelectedSkill] = useState(skillCategories[0].skills[0]);

  const matchingProjects = caseStudies.filter((c) =>
    (selectedSkill?.projectIds || []).includes(c.id)
  );

  return (
    <section id="skills" className="section-shell border-b border-slate-200 dark:border-slate-800/80 bg-slate-50/70 dark:bg-os-surface/40 transition-colors">
      <div className="page-shell">
        <div className="max-w-5xl mx-auto">
          
          {/* Header */}
          <Reveal>
            <div className="max-w-2xl mb-8">
              <span className="os-pill-cyan">
                <FiZap className="h-3 w-3" />
                SYSTEM CAPABILITIES &bull; MATRIX
              </span>
              <h2 className="mt-2 text-3xl sm:text-4xl font-black tracking-tight text-slate-950 dark:text-white">
                Capabilities &amp; Tech Stack
              </h2>
              <p className="mt-1 text-sm sm:text-base text-slate-600 dark:text-slate-400 font-sans">
                Click any capability below to trace its application across my live product specs.
              </p>
            </div>
          </Reveal>

          {/* 4-Category Matrix */}
          <div className="grid gap-3.5 sm:grid-cols-2 lg:grid-cols-4 font-mono">
            {skillCategories.map((category, catIdx) => (
              <Reveal key={category.title} delay={catIdx * 70}>
                <div className="os-card p-4 flex flex-col justify-between h-full">
                  <div>
                    <span className="text-[10px] uppercase font-bold text-slate-500 tracking-wider">
                      {category.badge}
                    </span>
                    <h3 className="text-xs font-bold text-slate-900 dark:text-white mt-0.5 pb-2 border-b border-slate-200 dark:border-slate-800">
                      {category.title}
                    </h3>

                    <div className="mt-3 flex flex-wrap gap-1.5">
                      {category.skills.map((skill) => {
                        const isSelected = selectedSkill?.name === skill.name;

                        return (
                          <button
                            key={skill.name}
                            type="button"
                            onClick={() => setSelectedSkill(skill)}
                            className={`text-left text-[10px] font-semibold px-2 py-1 rounded transition-all ${
                              isSelected
                                ? "bg-slate-950 text-white dark:bg-cyan-500 dark:text-slate-950 font-bold shadow-subtle dark:shadow-cyanGlow"
                                : "bg-slate-100 text-slate-700 hover:bg-slate-200 border border-slate-200 dark:bg-slate-900 dark:text-slate-300 dark:hover:bg-slate-800 dark:border-slate-800"
                            }`}
                          >
                            {skill.name}
                          </button>
                        );
                      })}
                    </div>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>

          {/* Interactive Linkage Pill */}
          {selectedSkill && (
            <Reveal delay={300}>
              <div className="mt-6 p-4 rounded-xl border border-slate-200 bg-white shadow-soft dark:border-slate-800 dark:bg-slate-900/90 dark:shadow-lift flex flex-col sm:flex-row sm:items-center justify-between gap-4 font-mono text-xs">
                <div>
                  <div className="flex items-center gap-2">
                    <span className="text-slate-500 uppercase">Selected Capability:</span>
                    <span className="text-cyan-800 dark:text-cyan-400 font-bold bg-cyan-50 dark:bg-slate-950 px-2 py-0.5 rounded border border-cyan-200 dark:border-slate-800">
                      {selectedSkill.name}
                    </span>
                  </div>

                  <div className="mt-2 flex flex-wrap gap-2">
                    {matchingProjects.map((proj) => (
                      <span
                        key={proj.id}
                        className="inline-flex items-center gap-1.5 text-xs font-bold text-emerald-800 dark:text-emerald-400 bg-emerald-50 dark:bg-emerald-950/40 px-2.5 py-0.5 rounded border border-emerald-200 dark:border-emerald-500/30"
                      >
                        <FiCheckCircle className="h-3 w-3" />
                        {proj.title} ({proj.subtitle})
                      </span>
                    ))}
                  </div>
                </div>

                <a
                  href="#case-studies"
                  className="inline-flex items-center gap-1.5 font-bold text-cyan-700 hover:text-cyan-800 dark:text-cyan-400 dark:hover:text-cyan-300 transition-colors shrink-0"
                >
                  View in Shipped Work &rarr;
                </a>
              </div>
            </Reveal>
          )}

        </div>
      </div>
    </section>
  );
}
