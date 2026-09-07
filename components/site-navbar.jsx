"use client";

import { useEffect, useState } from "react";
import { 
  FiSearch, 
  FiDownload, 
  FiSliders, 
  FiMenu, 
  FiX, 
  FiArrowUpRight,
  FiZap,
  FiCode,
  FiSun,
  FiMoon
} from "react-icons/fi";
import { navigationLinks } from "../data/site-content";
import CommandPalette from "./command-palette";

export default function SiteNavbar({ viewMode, onViewModeToggle, theme, onThemeToggle }) {
  const [activeId, setActiveId] = useState("home");
  const [mobileOpen, setMobileOpen] = useState(false);
  const [isCommandOpen, setIsCommandOpen] = useState(false);

  // Global keydown listener for ⌘K or Ctrl+K or /
  useEffect(() => {
    const handleKeyDown = (e) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setIsCommandOpen((prev) => !prev);
      } else if (e.key === "/" && !["INPUT", "TEXTAREA"].includes(document.activeElement?.tagName)) {
        e.preventDefault();
        setIsCommandOpen(true);
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, []);

  useEffect(() => {
    const sectionIds = ["home", "sandbox", "case-studies", "skills", "product-thinking", "experience", "about", "contact"];
    const sections = sectionIds
      .map((id) => document.getElementById(id))
      .filter(Boolean);

    const observer = new IntersectionObserver(
      (entries) => {
        const visibleEntries = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);

        if (visibleEntries[0]) {
          setActiveId(visibleEntries[0].target.id);
        }
      },
      {
        rootMargin: "-25% 0px -40% 0px",
        threshold: [0.1, 0.25, 0.5]
      }
    );

    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, []);

  return (
    <>
      <header className="fixed inset-x-0 top-0 z-40 px-3 sm:px-6 pt-3">
        <div className="mx-auto max-w-6xl">
          <div className="flex h-14 items-center justify-between rounded-xl border border-slate-200/90 bg-white/90 px-4 shadow-soft backdrop-blur-xl dark:border-slate-800/90 dark:bg-os-surface/90 dark:shadow-lift">
            
            {/* Brand */}
            <a href="#home" className="flex items-center gap-2.5 group">
              <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-slate-950 font-mono text-xs font-black text-white shadow-sm transition-transform group-hover:scale-105 dark:bg-cyan-500 dark:text-slate-950 dark:shadow-cyanGlow">
                HP
              </span>
              <div>
                <p className="font-mono text-xs sm:text-sm font-black text-slate-950 tracking-tight leading-none dark:text-white">
                  Harshit Patel
                </p>
                <p className="font-mono text-[9px] text-slate-500 mt-0.5 dark:text-cyan-400">
                  Product OS &bull; APM
                </p>
              </div>
            </a>

            {/* Middle: ⌘K Search trigger */}
            <button
              type="button"
              onClick={() => setIsCommandOpen(true)}
              className="hidden md:flex items-center gap-2 rounded-lg border border-slate-200 bg-slate-50 px-3 py-1.5 font-mono text-xs text-slate-600 hover:border-slate-300 hover:text-slate-950 transition-all shadow-subtle dark:border-slate-800 dark:bg-slate-950/80 dark:text-slate-400 dark:hover:border-slate-700 dark:hover:text-white"
            >
              <FiSearch className="h-3.5 w-3.5 text-slate-400 dark:text-slate-500" />
              <span>Search commands, PRDs, skills...</span>
              <span className="kbd-badge ml-2">⌘K</span>
            </button>

            {/* Right Tools */}
            <div className="flex items-center gap-2 font-mono text-xs">
              
              {/* Dual-View Toggle */}
              <button
                type="button"
                onClick={onViewModeToggle}
                className={`hidden sm:inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border font-bold transition-all ${
                  viewMode === "recruiter"
                    ? "bg-emerald-50 text-emerald-800 border-emerald-200 dark:bg-emerald-950/60 dark:text-emerald-300 dark:border-emerald-500/40"
                    : "bg-indigo-50 text-indigo-800 border-indigo-200 dark:bg-indigo-950/60 dark:text-indigo-300 dark:border-indigo-500/40"
                }`}
                title="Toggle Perspective"
              >
                {viewMode === "recruiter" ? (
                  <>
                    <FiZap className="h-3.5 w-3.5 text-emerald-600 dark:text-emerald-400" />
                    <span>⚡ Recruiter Mode</span>
                  </>
                ) : (
                  <>
                    <FiCode className="h-3.5 w-3.5 text-indigo-600 dark:text-indigo-400" />
                    <span>🛠️ PM Spec Mode</span>
                  </>
                )}
              </button>

              {/* Theme Toggle Button (Light/Dark) */}
              <button
                type="button"
                onClick={onThemeToggle}
                className="inline-flex items-center justify-center h-8 w-8 rounded-lg border border-slate-200 bg-slate-50 text-slate-700 hover:bg-slate-100 hover:text-slate-950 transition-colors dark:border-slate-800 dark:bg-slate-900 dark:text-slate-300 dark:hover:bg-slate-800 dark:hover:text-white"
                title={theme === "dark" ? "Switch to Light mode" : "Switch to Dark mode"}
                aria-label="Toggle theme"
              >
                {theme === "dark" ? (
                  <FiSun className="h-4 w-4 text-amber-400" />
                ) : (
                  <FiMoon className="h-4 w-4 text-slate-700" />
                )}
              </button>

              <a
                href="/resume.pdf"
                download
                className="hidden sm:inline-flex items-center gap-1 rounded-lg border border-slate-200 bg-white px-3 py-1.5 font-semibold text-slate-800 hover:bg-slate-50 hover:border-slate-300 shadow-subtle dark:border-slate-800 dark:bg-slate-900 dark:text-slate-300 dark:hover:text-white dark:hover:border-slate-700"
              >
                <FiDownload className="h-3 w-3 text-slate-400" />
                CV
              </a>

              <button
                type="button"
                onClick={() => setIsCommandOpen(true)}
                className="flex h-8 w-8 items-center justify-center rounded-lg border border-slate-200 text-slate-700 hover:bg-slate-100 md:hidden dark:border-slate-800 dark:text-slate-400 dark:hover:text-white"
                aria-label="Open command palette"
              >
                <FiSearch className="h-4 w-4" />
              </button>
            </div>

          </div>
        </div>
      </header>

      {/* Global Command Palette */}
      <CommandPalette
        isOpen={isCommandOpen}
        onClose={() => setIsCommandOpen(false)}
        onViewModeToggle={onViewModeToggle}
        currentViewMode={viewMode}
        theme={theme}
        onThemeToggle={onThemeToggle}
      />
    </>
  );
}
