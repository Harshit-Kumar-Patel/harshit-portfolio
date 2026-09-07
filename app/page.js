"use client";

import { useState, useEffect } from "react";
import SiteNavbar from "../components/site-navbar";
import HeroSection from "../components/hero-section";
import AiPrdSandbox from "../components/ai-prd-sandbox";
import CaseStudiesSection from "../components/case-studies-section";
import SkillsSection from "../components/skills-section";
import ProductThinkingSection from "../components/product-thinking-section";
import ExperienceSection from "../components/experience-section";
import AboutSection from "../components/about-section";
import ContactSection from "../components/contact-section";
import ScrollProgress from "../components/ui/scroll-progress";
import ScrollTopButton from "../components/ui/scroll-top-button";

export default function HomePage() {
  const [viewMode, setViewMode] = useState("recruiter"); // "recruiter" | "spec"
  const [theme, setTheme] = useState("light"); // "light" is default per user requirement

  // Sync theme on initial load and handle root html class
  useEffect(() => {
    const savedTheme = localStorage.getItem("portfolio-theme");
    if (savedTheme === "dark") {
      setTheme("dark");
      document.documentElement.classList.add("dark");
    } else {
      setTheme("light");
      document.documentElement.classList.remove("dark");
    }
  }, []);

  const toggleTheme = () => {
    setTheme((prev) => {
      const nextTheme = prev === "dark" ? "light" : "dark";
      localStorage.setItem("portfolio-theme", nextTheme);
      if (nextTheme === "dark") {
        document.documentElement.classList.add("dark");
      } else {
        document.documentElement.classList.remove("dark");
      }
      return nextTheme;
    });
  };

  const toggleViewMode = () => {
    setViewMode((prev) => (prev === "recruiter" ? "spec" : "recruiter"));
  };

  return (
    <div className="relative min-h-screen overflow-x-clip bg-white text-slate-900 dark:bg-os-bg dark:text-slate-100 grid-pattern transition-colors duration-200">
      <ScrollProgress />
      
      {/* Linear Navigation Dock with Cmd+K Command Palette & Theme Toggle */}
      <SiteNavbar 
        viewMode={viewMode} 
        onViewModeToggle={toggleViewMode} 
        theme={theme}
        onThemeToggle={toggleTheme}
      />

      <main>
        {/* Product OS Hero & System Telemetry */}
        <HeroSection 
          viewMode={viewMode} 
          onViewModeToggle={toggleViewMode} 
        />

        {/* Live Interactive AI PRD Sandbox */}
        <div id="sandbox">
          <AiPrdSandbox />
        </div>

        {/* Shipped Products & Case Studies (Dual-View Enabled) */}
        <CaseStudiesSection 
          viewMode={viewMode} 
        />

        {/* Capabilities & Tech Stack Matrix */}
        <SkillsSection />

        {/* PM Playbook & Lifecycle OS */}
        <ProductThinkingSection />

        {/* Career Telemetry & Experience */}
        <ExperienceSection />

        {/* About Dossier */}
        <AboutSection />

        {/* Direct Terminal Contact with Phone +91 6386226495 */}
        <ContactSection />
      </main>

      <ScrollTopButton />
    </div>
  );
}
