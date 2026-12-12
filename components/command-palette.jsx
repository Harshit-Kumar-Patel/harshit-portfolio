"use client";

import { useEffect, useState, useMemo, useRef } from "react";
import { 
  FiSearch, 
  FiX, 
  FiFileText, 
  FiBriefcase, 
  FiCheckCircle, 
  FiDownload, 
  FiMail, 
  FiPhone,
  FiLinkedin, 
  FiGithub, 
  FiLayers, 
  FiCompass, 
  FiSliders, 
  FiArrowRight, 
  FiTerminal,
  FiZap,
  FiSun,
  FiMoon,
  FiExternalLink
} from "react-icons/fi";
import { caseStudies, skillCategories, expSpecs, contactLinks } from "../data/site-content";

export default function CommandPalette({ isOpen, onClose, onViewModeToggle, currentViewMode, theme, onThemeToggle }) {
  const [query, setQuery] = useState("");
  const [selectedIndex, setSelectedIndex] = useState(0);
  const inputRef = useRef(null);

  // Focus input on open
  useEffect(() => {
    if (isOpen) {
      setQuery("");
      setSelectedIndex(0);
      setTimeout(() => inputRef.current?.focus(), 50);
    }
  }, [isOpen]);

  // All searchable commands
  const allItems = useMemo(() => {
    const items = [];

    // Quick Actions
    items.push({
      id: "action-theme",
      category: "Theme & Display",
      icon: theme === "dark" ? FiSun : FiMoon,
      title: `Switch to ${theme === "dark" ? "Light" : "Dark"} Mode`,
      subtitle: `Current theme: ${theme === "dark" ? "Dark mode" : "Light mode"}`,
      shortcut: "THEME",
      action: () => {
        onThemeToggle();
        onClose();
      }
    });

    items.push({
      id: "action-resume",
      category: "Actions",
      icon: FiDownload,
      title: "Download Resume (PDF)",
      subtitle: "Get complete updated PDF CV",
      shortcut: "CV",
      action: () => {
        window.open("/resume.pdf", "_blank");
        onClose();
      }
    });

    items.push({
      id: "action-phone",
      category: "Connect",
      icon: FiPhone,
      title: "Call Phone: +91 6386226495",
      subtitle: "Direct mobile / WhatsApp: +91 6386226495",
      shortcut: "CALL",
      action: () => {
        window.location.href = "tel:+916386226495";
        onClose();
      }
    });

    items.push({
      id: "action-toggle-mode",
      category: "Actions",
      icon: FiSliders,
      title: `Switch to ${currentViewMode === "recruiter" ? "Deep-Dive PM Spec" : "Recruiter Fast-Track"} Mode`,
      subtitle: `Current active view: ${currentViewMode === "recruiter" ? "Recruiter View" : "PM Spec View"}`,
      shortcut: "MODE",
      action: () => {
        onViewModeToggle();
        onClose();
      }
    });

    items.push({
      id: "action-email",
      category: "Actions",
      icon: FiMail,
      title: "Send Email Directly",
      subtitle: "work.harshitpatel@gmail.com",
      shortcut: "MAIL",
      action: () => {
        window.location.href = "mailto:work.harshitpatel@gmail.com?subject=Product%20Manager%20Role";
        onClose();
      }
    });

    // Case Studies
    caseStudies.forEach((cs) => {
      items.push({
        id: `cs-${cs.id}`,
        category: "Product Case Studies",
        icon: FiFileText,
        title: `${cs.title} — ${cs.subtitle}`,
        subtitle: cs.impact,
        shortcut: "PRD",
        action: () => {
          const el = document.getElementById("case-studies");
          el?.scrollIntoView({ behavior: "smooth" });
          onClose();
        }
      });
    });

    // Skills
    skillCategories.forEach((cat) => {
      cat.skills.forEach((skill) => {
        items.push({
          id: `skill-${skill.name}`,
          category: `Skills & Toolkit`,
          icon: FiZap,
          title: skill.name,
          subtitle: `Category: ${cat.title}`,
          shortcut: "SKILL",
          action: () => {
            const el = document.getElementById("skills");
            el?.scrollIntoView({ behavior: "smooth" });
            onClose();
          }
        });
      });
    });

    // Experience
    expSpecs.forEach((exp) => {
      items.push({
        id: `exp-${exp.id}`,
        category: "Career History",
        icon: FiBriefcase,
        title: `${exp.role} @ ${exp.company}`,
        subtitle: `${exp.period} • ${exp.focus}`,
        shortcut: exp.code,
        action: () => {
          const el = document.getElementById("experience");
          el?.scrollIntoView({ behavior: "smooth" });
          onClose();
        }
      });
    });

    // Social Links
    items.push({
      id: "social-linkedin",
      category: "Connect",
      icon: FiLinkedin,
      title: "LinkedIn Profile",
      subtitle: "linkedin.com/in/harshit-patel-900729205",
      shortcut: "LINK",
      action: () => {
        window.open(contactLinks[2].href, "_blank");
        onClose();
      }
    });

    items.push({
      id: "social-github",
      category: "Connect",
      icon: FiGithub,
      title: "GitHub Profile",
      subtitle: "github.com/Harshit-Kumar-Patel",
      shortcut: "GIT",
      action: () => {
        window.open(contactLinks[3].href, "_blank");
        onClose();
      }
    });

    return items;
  }, [currentViewMode, onViewModeToggle, theme, onThemeToggle, onClose]);

  // Filtered results
  const filteredItems = useMemo(() => {
    if (!query.trim()) return allItems.slice(0, 12);
    const q = query.toLowerCase();
    return allItems.filter(
      (item) =>
        item.title.toLowerCase().includes(q) ||
        item.subtitle.toLowerCase().includes(q) ||
        item.category.toLowerCase().includes(q)
    );
  }, [query, allItems]);

  // Keyboard navigation
  useEffect(() => {
    if (!isOpen) return;

    const handleKeyDown = (e) => {
      if (e.key === "Escape") {
        onClose();
      } else if (e.key === "ArrowDown") {
        e.preventDefault();
        setSelectedIndex((prev) => (prev + 1) % filteredItems.length);
      } else if (e.key === "ArrowUp") {
        e.preventDefault();
        setSelectedIndex((prev) => (prev - 1 + filteredItems.length) % filteredItems.length);
      } else if (e.key === "Enter") {
        e.preventDefault();
        if (filteredItems[selectedIndex]) {
          filteredItems[selectedIndex].action();
        }
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isOpen, filteredItems, selectedIndex, onClose]);

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-start justify-center pt-16 sm:pt-24 px-4 bg-slate-950/60 backdrop-blur-md animate-fade-in">
      <div className="fixed inset-0" onClick={onClose} aria-hidden="true" />

      <div
        role="dialog"
        aria-modal="true"
        aria-label="Command Palette"
        className="relative z-10 w-full max-w-2xl rounded-2xl border border-slate-200 bg-white shadow-2xl overflow-hidden text-slate-900 flex flex-col max-h-[80vh] dark:border-slate-700/80 dark:bg-os-surface dark:text-slate-100"
      >
        {/* Search Header */}
        <div className="flex items-center gap-3 px-4 py-3.5 border-b border-slate-100 bg-slate-50/90 shrink-0 dark:border-slate-800 dark:bg-slate-900/90">
          <FiSearch className="h-4 w-4 text-slate-400 shrink-0 dark:text-slate-500" />
          <input
            ref={inputRef}
            type="text"
            value={query}
            onChange={(e) => {
              setQuery(e.target.value);
              setSelectedIndex(0);
            }}
            placeholder="Type a command, search PRD, skill, or experience..."
            className="flex-1 bg-transparent text-sm sm:text-base text-slate-950 placeholder-slate-400 focus:outline-none font-mono dark:text-white dark:placeholder-slate-500"
          />
          {query && (
            <button
              type="button"
              onClick={() => setQuery("")}
              className="text-slate-400 hover:text-slate-700 dark:hover:text-white"
            >
              <FiX className="h-4 w-4" />
            </button>
          )}
          <span className="kbd-badge hidden sm:inline-flex">ESC to close</span>
        </div>

        {/* Results List */}
        <div className="flex-1 overflow-y-auto p-2 divide-y divide-slate-100 dark:divide-slate-800/40">
          {filteredItems.length === 0 ? (
            <div className="p-8 text-center text-slate-400 font-mono text-xs dark:text-slate-500">
              No matching commands or specs found for &ldquo;{query}&rdquo;
            </div>
          ) : (
            filteredItems.map((item, idx) => {
              const Icon = item.icon;
              const isSelected = selectedIndex === idx;

              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={item.action}
                  onMouseEnter={() => setSelectedIndex(idx)}
                  className={`w-full text-left flex items-center justify-between p-3 rounded-xl transition-all font-mono text-xs ${
                    isSelected
                      ? "bg-slate-100 text-slate-950 border border-slate-200 shadow-subtle dark:bg-slate-800/90 dark:text-white dark:border-slate-700"
                      : "text-slate-600 hover:bg-slate-50 dark:text-slate-300 dark:hover:bg-slate-900/80"
                  }`}
                >
                  <div className="flex items-center gap-3 min-w-0">
                    <span className={`p-2 rounded-lg ${
                      isSelected 
                        ? "bg-cyan-100 text-cyan-800 dark:bg-cyan-500/20 dark:text-cyan-400" 
                        : "bg-slate-100 text-slate-500 dark:bg-slate-800 dark:text-slate-400"
                    }`}>
                      <Icon className="h-4 w-4 shrink-0" />
                    </span>

                    <div className="min-w-0">
                      <div className="flex items-center gap-2">
                        <p className="font-bold text-slate-900 dark:text-slate-100 truncate text-xs sm:text-sm">
                          {item.title}
                        </p>
                        <span className="text-[10px] text-slate-400 dark:text-slate-500 uppercase tracking-wider hidden sm:inline">
                          &bull; {item.category}
                        </span>
                      </div>
                      <p className="text-[11px] text-slate-500 dark:text-slate-400 truncate mt-0.5">
                        {item.subtitle}
                      </p>
                    </div>
                  </div>

                  <div className="flex items-center gap-2 shrink-0 ml-3">
                    <span className="kbd-badge">{item.shortcut}</span>
                    <FiArrowRight className={`h-3.5 w-3.5 ${isSelected ? "text-cyan-600 dark:text-cyan-400" : "text-slate-300 dark:text-slate-600"}`} />
                  </div>
                </button>
              );
            })
          )}
        </div>

        {/* Command Palette Footer */}
        <div className="p-3 border-t border-slate-100 bg-slate-50/80 flex items-center justify-between font-mono text-[10px] text-slate-500 shrink-0 dark:border-slate-800 dark:bg-slate-900/70">
          <div className="flex items-center gap-3">
            <span>Navigation: <span className="kbd-badge">&uarr;</span> <span className="kbd-badge">&darr;</span></span>
            <span>Select: <span className="kbd-badge">&crarr;</span></span>
          </div>
          <span>Harshit Kumar Patel &bull; Product OS</span>
        </div>
      </div>
    </div>
  );
}
