"use client";

import { useState } from "react";
import { 
  FiMail, 
  FiPhone, 
  FiDownload, 
  FiArrowUpRight, 
  FiLinkedin, 
  FiGithub, 
  FiTerminal, 
  FiCheck,
  FiCopy
} from "react-icons/fi";
import { contactLinks } from "../data/site-content";
import Reveal from "./ui/reveal";

export default function ContactSection() {
  const [copiedPhone, setCopiedPhone] = useState(false);

  const handleEmailClick = () => {
    const subject = "Product Manager Opportunity / Inquiry";
    const body = "Hi Harshit,\n\nI reviewed your portfolio and would like to connect regarding product management opportunities.\n\nBest regards,";
    window.location.href = `mailto:work.harshitpatel@gmail.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
  };

  const handleCopyPhone = () => {
    navigator.clipboard.writeText("+916386226495");
    setCopiedPhone(true);
    setTimeout(() => setCopiedPhone(false), 2000);
  };

  return (
    <section id="contact" className="section-shell bg-slate-50/70 dark:bg-os-surface/60 font-mono transition-colors">
      <div className="page-shell">
        <div className="max-w-4xl mx-auto">
          
          {/* Terminal Contact Card */}
          <Reveal>
            <div className="rounded-2xl border border-slate-200/90 bg-white p-8 sm:p-12 shadow-soft relative overflow-hidden text-center dark:border-slate-800 dark:bg-slate-950 dark:shadow-2xl">
              
              <span className="os-pill-cyan">
                <FiTerminal className="h-3 w-3" />
                INITIATE DIRECT CONNECTION
              </span>

              <h2 className="mt-4 text-3xl sm:text-4xl font-black tracking-tight text-slate-950 dark:text-white">
                Let&apos;s Build High-Impact Products.
              </h2>

              <p className="mt-3 text-xs sm:text-sm text-slate-600 dark:text-slate-400 leading-relaxed max-w-xl mx-auto font-sans font-normal">
                I am actively interviewing for <strong>Associate Product Manager &amp; PM roles</strong>. Whether you have an open position or wish to discuss AI product roadmaps, my phone and inbox are always open.
              </p>

              {/* Action Buttons */}
              <div className="mt-8 flex flex-wrap justify-center gap-3">
                <button
                  type="button"
                  onClick={handleEmailClick}
                  className="btn-os-cyan"
                >
                  <FiMail className="h-4 w-4" />
                  Send Direct Email
                </button>

                <a
                  href="tel:+916386226495"
                  className="btn-os-primary flex items-center gap-2"
                >
                  <FiPhone className="h-4 w-4 text-emerald-500" />
                  Call +91 6386226495
                </a>

                <a
                  href="/resume.pdf"
                  download
                  className="btn-os-secondary"
                >
                  <FiDownload className="h-4 w-4 text-slate-500" />
                  Download Resume (PDF)
                </a>
              </div>

              {/* Direct links and Phone Badge */}
              <div className="mt-10 pt-6 border-t border-slate-200 dark:border-slate-800/80 flex flex-wrap justify-center items-center gap-6 text-xs text-slate-600 dark:text-slate-400">
                
                {/* Phone Call / Copy */}
                <div className="inline-flex items-center gap-1.5">
                  <FiPhone className="h-3.5 w-3.5 text-emerald-600 dark:text-emerald-400" />
                  <a
                    href="tel:+916386226495"
                    className="font-bold text-slate-900 hover:text-cyan-600 dark:text-white dark:hover:text-cyan-400 transition-colors"
                  >
                    +91 6386226495
                  </a>
                  <button
                    type="button"
                    onClick={handleCopyPhone}
                    className="ml-1 p-1 rounded hover:bg-slate-100 dark:hover:bg-slate-800 text-slate-400 hover:text-slate-700 dark:hover:text-white transition-colors"
                    title="Copy phone number"
                  >
                    {copiedPhone ? (
                      <FiCheck className="h-3 w-3 text-emerald-500" />
                    ) : (
                      <FiCopy className="h-3 w-3" />
                    )}
                  </button>
                </div>

                <span className="hidden sm:inline text-slate-300 dark:text-slate-700">&bull;</span>

                {/* Email */}
                <a
                  href="mailto:work.harshitpatel@gmail.com"
                  className="inline-flex items-center gap-1.5 font-bold text-slate-900 hover:text-cyan-600 dark:text-cyan-400 dark:hover:text-white"
                >
                  <FiMail className="h-3.5 w-3.5" />
                  work.harshitpatel@gmail.com
                </a>

                <span className="hidden sm:inline text-slate-300 dark:text-slate-700">&bull;</span>

                {/* LinkedIn */}
                <a
                  href={contactLinks[2].href}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1.5 text-slate-700 hover:text-cyan-600 dark:text-slate-300 dark:hover:text-cyan-400"
                >
                  <FiLinkedin className="h-3.5 w-3.5" />
                  LinkedIn
                  <FiArrowUpRight className="h-3 w-3 text-slate-400 dark:text-slate-500" />
                </a>

                <span className="hidden sm:inline text-slate-300 dark:text-slate-700">&bull;</span>

                {/* GitHub */}
                <a
                  href={contactLinks[3].href}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1.5 text-slate-700 hover:text-cyan-600 dark:text-slate-300 dark:hover:text-cyan-400"
                >
                  <FiGithub className="h-3.5 w-3.5" />
                  GitHub
                  <FiArrowUpRight className="h-3 w-3 text-slate-400 dark:text-slate-500" />
                </a>
              </div>
            </div>
          </Reveal>

          {/* Footer Metadata */}
          <div className="mt-12 text-center text-xs text-slate-400 dark:text-slate-600 space-y-1">
            <p>&copy; {new Date().getFullYear()} Harshit Kumar Patel &bull; Product OS v2.4.0</p>
            <p>Chennai, India &bull; Direct: +91 6386226495 &bull; Open to Remote &amp; Global Relocation</p>
          </div>

        </div>
      </div>
    </section>
  );
}
