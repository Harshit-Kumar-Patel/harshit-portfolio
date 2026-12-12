"use client";

import { FiUser, FiCheckCircle, FiCpu, FiTerminal, FiLayers } from "react-icons/fi";
import Reveal from "./ui/reveal";

export default function AboutSection() {
  const pillars = [
    {
      title: "Discovery & Problem Framing",
      desc: "Framing the user problem before drafting product specs."
    },
    {
      title: "AI Fluency & LLM Evaluation",
      desc: "Hands-on experience evaluating AI agent findings and AI image outputs."
    },
    {
      title: "Agile Sprint Execution",
      desc: "Authoring developer-ready PRDs, Gherkin acceptance criteria, and managing prioritized backlogs."
    }
  ];

  return (
    <section id="about" className="section-shell border-b border-slate-200 dark:border-slate-800/80 bg-white dark:bg-os-bg transition-colors">
      <div className="page-shell">
        <div className="max-w-5xl mx-auto">
          
          {/* Header */}
          <Reveal>
            <div className="max-w-2xl mb-8">
              <span className="os-pill-cyan">
                <FiUser className="h-3 w-3" />
                EXECUTIVE DOSSIER &bull; ABOUT
              </span>
              <h2 className="mt-2 text-3xl sm:text-4xl font-black tracking-tight text-slate-950 dark:text-white">
                About Harshit
              </h2>
            </div>
          </Reveal>

          {/* Grid Layout */}
          <div className="grid gap-6 lg:grid-cols-[1.4fr_1fr] items-start font-mono">
            
            {/* Bio Card */}
            <Reveal delay={100}>
              <div className="os-card space-y-4 text-slate-600 dark:text-slate-300 leading-relaxed text-xs sm:text-sm font-sans font-normal">
                <p>
                  I am an <strong className="text-slate-950 dark:text-white font-bold">Associate Product Manager</strong> driven by curiosity, structured thinking, and a passion for turning ambiguous user challenges into shipped products.
                </p>
                <p>
                  At <strong className="text-slate-950 dark:text-white font-semibold">Dutient.ai</strong>, I score AI findings for a privacy website scanner, wrote the Data Subject Rights PRD, and define role-based access for Dutro. Previously at <strong className="text-slate-950 dark:text-white font-semibold">Ethara AI</strong>, I scored about 2,000 AI image outputs.
                </p>
                <p>
                  With experience spanning AI evaluation, research at the <strong className="text-slate-950 dark:text-white font-semibold">Institute for Global Research</strong>, and a technical computer science background, I act as an effective bridge between user needs, business strategy, and engineering execution.
                </p>
                <p className="text-cyan-800 dark:text-cyan-400 font-mono text-xs pt-3 border-t border-slate-200 dark:border-slate-800">
                  Currently seeking full-time Associate Product Manager / Product Manager roles.
                </p>
              </div>
            </Reveal>

            {/* Competencies Box */}
            <Reveal delay={200}>
              <div className="rounded-xl border border-slate-200 bg-slate-50/80 dark:border-slate-800 dark:bg-slate-900/90 p-5 space-y-4 shadow-soft">
                <span className="text-[10px] font-bold uppercase tracking-wider text-slate-500">
                  Core Competencies
                </span>

                <div className="space-y-3 font-sans">
                  {pillars.map((p, idx) => (
                    <div key={idx} className="flex items-start gap-2.5">
                      <FiCheckCircle className="h-4 w-4 text-cyan-700 dark:text-cyan-400 shrink-0 mt-0.5" />
                      <div>
                        <h4 className="text-xs sm:text-sm font-bold text-slate-950 dark:text-white font-mono">
                          {p.title}
                        </h4>
                        <p className="text-[11px] sm:text-xs text-slate-600 dark:text-slate-400 leading-relaxed mt-0.5">
                          {p.desc}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>

                <div className="pt-3 border-t border-slate-200 dark:border-slate-800">
                  <a
                    href="/resume.pdf"
                    download
                    className="w-full btn-os-cyan flex items-center justify-center gap-2 text-xs"
                  >
                    Download CV (PDF)
                  </a>
                </div>
              </div>
            </Reveal>

          </div>

        </div>
      </div>
    </section>
  );
}
