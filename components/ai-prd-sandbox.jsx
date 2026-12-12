"use client";

import { useState } from "react";
import { 
  FiPlay, 
  FiCheckCircle, 
  FiFileText, 
  FiCopy, 
  FiCheck, 
  FiTerminal, 
  FiLayers, 
  FiCpu, 
  FiRefreshCw,
  FiZap
} from "react-icons/fi";
import Reveal from "./ui/reveal";

const sampleTranscripts = [
  {
    id: "sample-1",
    title: "Meeting 1: AI Notification Router",
    length: "18 mins audio",
    raw: `PM (Harshit): "We need to solve notification fatigue for product leads. They are getting 40+ alerts daily from Jira, Slack, and GitHub, but only 10% need immediate triage."
Engineering Lead (Alex): "Can we parse the alert payload using an LLM to categorize urgency into P0, P1, and Daily Digest?"
PM (Harshit): "Exactly. Acceptance criteria: P0 alerts trigger immediate Slack DM. P1 and below are batched into a 9 AM / 4 PM summary digest. Must support user-defined custom urgency overrides."
Design (Maya): "Let's make sure the snooze settings have one-tap presets: 'Snooze until sprint end' and 'Only show if blocker'."`,
    prdOutput: {
      title: "PRD-204: AI-Driven Notification Router & Smart Digest",
      problem: "Product leads experience cognitive overload from ~40+ fragmented alerts daily, leading to missed P0 critical blockers.",
      personas: "Product Managers, Engineering Leads, On-Call Responders",
      acceptanceCriteria: [
        "Scenario: P0 Urgent Alert Detection\n  Given an incoming webhook containing an outage or build-failure keyword\n  When evaluated by the LLM classification pipeline\n  Then immediately route a direct Slack DM to the designated on-call lead within < 500ms.",
        "Scenario: Non-blocking Batching\n  Given P1/P2 informational updates\n  When no user priority override is present\n  Then batch updates into automated 09:00 and 16:00 digest carousels.",
        "Scenario: Custom Snooze Rules\n  Given a user toggles 'Snooze until sprint end'\n  When subsequent non-P0 alerts arrive\n  Then silently append to sprint retrospective log without triggering push alerts."
      ],
      jiraStories: [
        { key: "ENG-1041", title: "Implement LLM webhook urgency classifier endpoint", type: "Story", points: 5, priority: "High" },
        { key: "ENG-1042", title: "Build Slack scheduled digest dispatch worker", type: "Story", points: 3, priority: "Medium" },
        { key: "ENG-1043", title: "Add custom snooze override preferences in UI", type: "Task", points: 2, priority: "Medium" }
      ]
    }
  },
  {
    id: "sample-2",
    title: "Meeting 2: Voice-to-Jira Auto-Sync",
    length: "24 mins audio",
    raw: `PM (Harshit): "During backlog grooming, we spend 15 minutes manually writing acceptance criteria in Gherkin format. We want Launchpad AI to listen to the call and draft ready-to-import CSVs."
Scrum Master (Sarah): "Can it auto-estimate story points based on historical sprint velocity?"
PM (Harshit): "Yes, we will benchmark historical complexity and generate draft story points for team review. Mandatory PM approval gate before pushing to Jira."
Backend (Dave): "Let's export to standard Jira Cloud REST API payload format."`,
    prdOutput: {
      title: "PRD-205: Voice Transcript to Jira Ticket Pipeline",
      problem: "Backlog grooming discussions waste valuable sprint time on manual documentation and formatting tickets.",
      personas: "Scrum Masters, Technical Product Managers, Developers",
      acceptanceCriteria: [
        "Scenario: Audio Transcript Ingestion\n  Given a recorded zoom audio transcript\n  When uploaded to Launchpad AI parsing pipeline\n  Then extract user stories, dependencies, and draft acceptance criteria.",
        "Scenario: Mandatory Human-in-the-Loop Review\n  Given auto-generated ticket drafts\n  When viewed by the PM\n  Then require explicit confirmation before firing Jira Cloud REST API bulk import."
      ],
      jiraStories: [
        { key: "ENG-201", title: "Create multi-shot prompt template for Gherkin story extraction", type: "Story", points: 5, priority: "High" },
        { key: "ENG-202", title: "Build Jira Cloud REST API bulk-import connector", type: "Integration", points: 3, priority: "High" },
        { key: "ENG-203", title: "Implement interactive PM draft review & approval UI", type: "Frontend", points: 3, priority: "Medium" }
      ]
    }
  }
];

export default function AiPrdSandbox() {
  const [selectedSampleIndex, setSelectedSampleIndex] = useState(0);
  const [activeTab, setActiveTab] = useState("prd");
  const [isExtracting, setIsExtracting] = useState(false);
  const [copied, setCopied] = useState(false);

  const currentSample = sampleTranscripts[selectedSampleIndex];

  const handleRunExtraction = () => {
    setIsExtracting(true);
    setTimeout(() => {
      setIsExtracting(false);
    }, 600);
  };

  const handleCopy = (text) => {
    navigator.clipboard.writeText(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <section className="py-14 border-b border-slate-200 dark:border-slate-800/80 bg-slate-50/70 dark:bg-os-surface/60 transition-colors">
      <div className="page-shell">
        <div className="max-w-5xl mx-auto">
          
          {/* Header */}
          <Reveal>
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-6">
              <div>
                <div className="flex items-center gap-2">
                  <span className="os-pill-cyan">
                    <FiTerminal className="h-3 w-3" />
                    LIVE AI PM SANDBOX
                  </span>
                  <span className="font-mono text-xs text-slate-500 hidden sm:inline">
                    Powered by Launchpad AI Architecture
                  </span>
                </div>
                <h2 className="mt-2 text-2xl sm:text-3xl font-black tracking-tight text-slate-950 dark:text-white">
                  Meeting Transcript &rarr; Developer-Ready PRD Generator
                </h2>
                <p className="mt-1 text-xs sm:text-sm text-slate-600 dark:text-slate-400 max-w-2xl font-sans">
                  Test the real-world workflow I designed: select an unstructured meeting dialogue and watch structured acceptance criteria &amp; Jira tickets generate in seconds.
                </p>
              </div>

              {/* Sample Selector */}
              <div className="flex items-center gap-1.5 p-1 rounded-lg border border-slate-200 bg-white dark:border-slate-800 dark:bg-slate-900 font-mono text-xs shadow-subtle">
                {sampleTranscripts.map((s, idx) => (
                  <button
                    key={s.id}
                    type="button"
                    onClick={() => {
                      setSelectedSampleIndex(idx);
                      handleRunExtraction();
                    }}
                    className={`px-3 py-1.5 rounded-md font-bold transition-all ${
                      selectedSampleIndex === idx
                        ? "bg-slate-950 text-white dark:bg-cyan-500 dark:text-slate-950 shadow-sm"
                        : "text-slate-600 hover:text-slate-950 dark:text-slate-400 dark:hover:text-white"
                    }`}
                  >
                    Sample {idx + 1}
                  </button>
                ))}
              </div>
            </div>
          </Reveal>

          {/* Interactive Split Workbench */}
          <Reveal delay={100}>
            <div className="grid lg:grid-cols-[1fr_1.3fr] rounded-2xl border border-slate-200/90 bg-white shadow-soft dark:border-slate-800 dark:bg-slate-950/90 dark:shadow-2xl overflow-hidden font-mono">
              
              {/* Left Column: Raw Dialogue Input */}
              <div className="p-5 border-b lg:border-b-0 lg:border-r border-slate-200 dark:border-slate-800 flex flex-col justify-between bg-slate-50/50 dark:bg-slate-900/40">
                <div>
                  <div className="flex items-center justify-between pb-3 border-b border-slate-200 dark:border-slate-800 text-xs">
                    <span className="font-bold text-slate-800 dark:text-slate-300 flex items-center gap-1.5">
                      <FiCpu className="h-3.5 w-3.5 text-cyan-600 dark:text-cyan-400" />
                      Raw Input Transcript
                    </span>
                    <span className="text-[10px] text-slate-500">
                      {currentSample.length}
                    </span>
                  </div>

                  <div className="mt-4 p-3.5 rounded-lg bg-white dark:bg-slate-950 border border-slate-200 dark:border-slate-800/80 text-[11px] text-slate-700 dark:text-slate-300 font-mono whitespace-pre-line leading-relaxed max-h-[260px] overflow-y-auto shadow-subtle">
                    {currentSample.raw}
                  </div>
                </div>

                <div className="mt-5 pt-3 border-t border-slate-200 dark:border-slate-800/80">
                  <button
                    type="button"
                    onClick={handleRunExtraction}
                    disabled={isExtracting}
                    className="w-full btn-os-cyan flex items-center justify-center gap-2"
                  >
                    {isExtracting ? (
                      <>
                        <FiRefreshCw className="h-4 w-4 animate-spin" />
                        Parsing Requirements...
                      </>
                    ) : (
                      <>
                        <FiZap className="h-4 w-4" />
                        Run AI PRD Extraction
                      </>
                    )}
                  </button>
                </div>
              </div>

              {/* Right Column: Structured Output Tabs */}
              <div className="p-5 flex flex-col justify-between bg-white dark:bg-slate-950">
                <div>
                  {/* Tabs */}
                  <div className="flex items-center justify-between pb-3 border-b border-slate-200 dark:border-slate-800 text-xs">
                    <div className="flex items-center gap-2">
                      <button
                        type="button"
                        onClick={() => setActiveTab("prd")}
                        className={`px-2.5 py-1 rounded-md font-bold transition-colors ${
                          activeTab === "prd"
                            ? "bg-slate-100 text-slate-950 border border-slate-300 dark:bg-slate-800 dark:text-cyan-400 dark:border-slate-700"
                            : "text-slate-500 hover:text-slate-900 dark:hover:text-white"
                        }`}
                      >
                        PRD Spec View
                      </button>
                      <button
                        type="button"
                        onClick={() => setActiveTab("jira")}
                        className={`px-2.5 py-1 rounded-md font-bold transition-colors ${
                          activeTab === "jira"
                            ? "bg-slate-100 text-slate-950 border border-slate-300 dark:bg-slate-800 dark:text-cyan-400 dark:border-slate-700"
                            : "text-slate-500 hover:text-slate-900 dark:hover:text-white"
                        }`}
                      >
                        Jira Tickets ({currentSample.prdOutput.jiraStories.length})
                      </button>
                    </div>

                    <button
                      type="button"
                      onClick={() => handleCopy(JSON.stringify(currentSample.prdOutput, null, 2))}
                      className="inline-flex items-center gap-1 text-[11px] text-slate-500 hover:text-slate-900 dark:text-slate-400 dark:hover:text-white transition-colors"
                    >
                      {copied ? <FiCheck className="h-3 w-3 text-emerald-600 dark:text-emerald-400" /> : <FiCopy className="h-3 w-3" />}
                      {copied ? "Copied" : "Copy"}
                    </button>
                  </div>

                  {/* Output Content */}
                  <div className="mt-4 max-h-[300px] overflow-y-auto pr-1 text-xs leading-relaxed space-y-4">
                    {activeTab === "prd" ? (
                      <div className="space-y-3">
                        <div className="p-3 rounded-lg bg-slate-50 border border-slate-200 dark:bg-slate-900/80 dark:border-slate-800">
                          <p className="text-[10px] uppercase font-bold text-slate-500">Spec Header</p>
                          <p className="text-slate-950 dark:text-white font-bold mt-0.5">{currentSample.prdOutput.title}</p>
                          <p className="text-slate-600 dark:text-slate-400 text-[11px] mt-1 font-sans">{currentSample.prdOutput.problem}</p>
                        </div>

                        <div className="p-3 rounded-lg bg-slate-50 border border-slate-200 dark:bg-slate-900/80 dark:border-slate-800">
                          <p className="text-[10px] uppercase font-bold text-cyan-800 dark:text-cyan-400">Gherkin Acceptance Criteria</p>
                          <div className="space-y-2 mt-2">
                            {currentSample.prdOutput.acceptanceCriteria.map((crit, cIdx) => (
                              <div key={cIdx} className="p-2.5 rounded bg-white border border-slate-200 dark:bg-slate-950 dark:border-slate-800/60 font-mono text-[10px] text-slate-800 dark:text-slate-300 whitespace-pre-line leading-relaxed shadow-subtle">
                                {crit}
                              </div>
                            ))}
                          </div>
                        </div>
                      </div>
                    ) : (
                      <div className="space-y-2">
                        {currentSample.prdOutput.jiraStories.map((ticket) => (
                          <div
                            key={ticket.key}
                            className="p-3 rounded-lg bg-white border border-slate-200 dark:bg-slate-900/90 dark:border-slate-800 flex items-center justify-between gap-3 text-xs shadow-subtle"
                          >
                            <div className="min-w-0">
                              <div className="flex items-center gap-2">
                                <span className="font-bold text-cyan-700 dark:text-cyan-400">{ticket.key}</span>
                                <span className="text-[9px] px-1.5 py-0.5 rounded bg-slate-100 text-slate-700 dark:bg-slate-800 dark:text-slate-400 font-bold">
                                  {ticket.type}
                                </span>
                              </div>
                              <p className="text-slate-800 dark:text-slate-200 mt-1 truncate font-medium">{ticket.title}</p>
                            </div>

                            <div className="shrink-0 flex items-center gap-2 text-[10px]">
                              <span className="px-2 py-0.5 rounded bg-slate-100 border border-slate-200 text-slate-700 dark:bg-slate-950 dark:border-slate-800 dark:text-slate-400">
                                {ticket.points} pts
                              </span>
                              <span className="font-bold text-amber-700 dark:text-amber-400">
                                {ticket.priority}
                              </span>
                            </div>
                          </div>
                        ))}
                      </div>
                    )}
                  </div>
                </div>

                <div className="mt-4 pt-2 border-t border-slate-200 dark:border-slate-800/80 flex items-center justify-between text-[10px] text-slate-500">
                  <span className="text-emerald-700 dark:text-emerald-400 flex items-center gap-1 font-bold">
                    <FiCheckCircle className="h-3 w-3" /> Sample output (Jira export not built)
                  </span>
                  <span>v2.1 Parser Active</span>
                </div>
              </div>

            </div>
          </Reveal>

        </div>
      </div>
    </section>
  );
}
