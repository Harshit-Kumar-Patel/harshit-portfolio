"use client";

import { useState } from "react";
import { 
  FiSearch, 
  FiTarget, 
  FiSliders, 
  FiLayout, 
  FiCode, 
  FiRotateCw,
  FiCompass,
  FiTerminal
} from "react-icons/fi";
import { productFrameworkSteps } from "../data/site-content";
import Reveal from "./ui/reveal";

const stepIcons = [FiSearch, FiTarget, FiSliders, FiLayout, FiCode, FiRotateCw];

export default function ProductThinkingSection() {
  const [activeStep, setActiveStep] = useState(0);

  return (
    <section id="product-thinking" className="section-shell border-b border-slate-200 dark:border-slate-800/80 bg-white dark:bg-os-bg transition-colors">
      <div className="page-shell">
        <div className="max-w-5xl mx-auto">
          
          {/* Header */}
          <Reveal>
            <div className="max-w-2xl mb-8">
              <span className="os-pill-cyan">
                <FiCompass className="h-3 w-3" />
                PM PLAYBOOK &bull; TELEMETRY
              </span>
              <h2 className="mt-2 text-3xl sm:text-4xl font-black tracking-tight text-slate-950 dark:text-white">
                Product Lifecycle Operating System
              </h2>
              <p className="mt-1 text-sm sm:text-base text-slate-600 dark:text-slate-400 font-sans">
                A disciplined, repeatable methodology from problem framing to telemetry-backed iteration.
              </p>
            </div>
          </Reveal>

          {/* Stepper Grid */}
          <div className="space-y-4 font-mono">
            <Reveal delay={100}>
              <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-2">
                {productFrameworkSteps.map((step, idx) => {
                  const Icon = stepIcons[idx] || FiCompass;
                  const isActive = activeStep === idx;

                  return (
                    <button
                      key={step.step}
                      type="button"
                      onClick={() => setActiveStep(idx)}
                      className={`text-left p-3 rounded-xl border transition-all ${
                        isActive
                          ? "border-slate-950 bg-slate-950 text-white shadow-soft dark:border-cyan-500 dark:bg-cyan-950/40 dark:text-white dark:shadow-cyanGlow"
                          : "border-slate-200 bg-slate-50 hover:border-slate-300 text-slate-600 dark:border-slate-800 dark:bg-slate-900/60 dark:hover:border-slate-700 dark:text-slate-400"
                      }`}
                    >
                      <div className="flex items-center justify-between">
                        <span className={`text-[10px] font-bold ${isActive ? "text-cyan-400" : "text-slate-500"}`}>
                          {step.step}
                        </span>
                        <Icon className={`h-3.5 w-3.5 ${isActive ? "text-cyan-400" : "text-slate-500"}`} />
                      </div>
                      <p className="mt-2 text-xs font-bold leading-tight">
                        {step.title}
                      </p>
                    </button>
                  );
                })}
              </div>
            </Reveal>

            {/* Deep-Dive Stage Card */}
            <Reveal delay={200}>
              <div className="p-6 rounded-xl border border-slate-200 bg-white shadow-soft dark:border-slate-800 dark:bg-slate-900/90 dark:shadow-lift">
                <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-2 pb-3 border-b border-slate-200 dark:border-slate-800">
                  <div className="flex items-center gap-2">
                    <span className="text-cyan-700 dark:text-cyan-400 text-xs font-bold">
                      PHASE {productFrameworkSteps[activeStep].step}
                    </span>
                    <h3 className="text-xl font-bold text-slate-950 dark:text-white">
                      {productFrameworkSteps[activeStep].title}
                    </h3>
                  </div>
                  <span className="os-pill-emerald text-[10px]">
                    {productFrameworkSteps[activeStep].tagline}
                  </span>
                </div>

                <p className="mt-4 text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed font-sans font-normal max-w-3xl">
                  {productFrameworkSteps[activeStep].desc}
                </p>
              </div>
            </Reveal>
          </div>

        </div>
      </div>
    </section>
  );
}
