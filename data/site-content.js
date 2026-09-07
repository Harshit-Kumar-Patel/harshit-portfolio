export const navigationLinks = [
  { id: "home", label: "Executive Summary" },
  { id: "why-hire-me", label: "Why Hire Me" },
  { id: "case-studies", label: "Case Studies" },
  { id: "skills", label: "Skill Matrix" },
  { id: "product-thinking", label: "PM Playbook" },
  { id: "experience", label: "Experience" },
  { id: "about", label: "About" },
  { id: "contact", label: "Contact" }
];

export const recruiterPillars = [
  {
    id: "speed",
    badge: "01 / EXECUTION",
    title: "Speed to Execution",
    metric: "0 to 1 Sprints",
    summary: "Translating customer interviews into developer-ready PRDs, user stories, and Jira tickets with rapid turnaround.",
    details: "Experienced in scoping tight MVPs, defining clear Gherkin acceptance criteria, and collaborating daily with engineers to unblock sprint delivery.",
    relatedProjects: ["ai-copilot", "pathbyte"]
  },
  {
    id: "ai-fluency",
    badge: "02 / TECHNICAL AI",
    title: "AI & LLM Fluency",
    metric: "Eval & Prompt Arch",
    summary: "Deep intuition in prompt engineering, LLM evaluation, and supervised fine-tuning workflows from hands-on AI work.",
    details: "Evaluated reasoning quality, factual reliability, and edge-case hallucinations at Ethara AI; architected prompt translation pipelines for Launchpad AI.",
    relatedProjects: ["ai-copilot", "inventura"]
  },
  {
    id: "discovery",
    badge: "03 / USER-FIRST",
    title: "Rigorous Discovery",
    metric: "35+ User Interviews",
    summary: "Uncovering root pain points and behavioral patterns before jumping to conclusions or designing interfaces.",
    details: "Conducted extensive qualitative discovery for PathByte and ConvoHub, mapping friction-free onboarding funnels and information architectures.",
    relatedProjects: ["pathbyte", "convohub"]
  },
  {
    id: "judgment",
    badge: "04 / STRATEGY",
    title: "Data & Product Judgment",
    metric: "RICE & Impact Scoring",
    summary: "Balancing quantitative funnel metrics with qualitative feedback and strategic business feasibility.",
    details: "Ruthlessly prioritizing high-leverage features while cutting low-impact scope to ensure on-time delivery and clear ROI.",
    relatedProjects: ["inventura", "pathbyte"]
  }
];

export const caseStudies = [
  {
    id: "ai-copilot",
    title: "Launchpad AI",
    subtitle: "AI Product Execution Copilot",
    headline: "Automating PRDs, user stories, and Jira tickets from unstructured meeting transcripts",
    problemStatement: "Product managers spend 6-8+ hours every week manually converting discussion transcripts into structured development artifacts.",
    summary:
      "Designed and scoped an AI workflow that parses raw transcripts into developer-ready PRDs, acceptance criteria, and Jira tickets, reducing documentation cycle time by up to 80%.",
    tags: ["AI SaaS", "Productivity", "Prompt Engineering", "Workflow Design"],
    skills: ["Prompt Engineering", "PRDs & User Stories", "AI Workflow Architecture", "MVP Definition"],
    category: "ai",
    impact: "-80% Documentation Overhead",
    demoUrl: "https://launch-pad-ai-phi.vercel.app/",
    metrics: [
      { label: "Time Saved", value: "-80%", note: "Reduction in PRD drafting time" },
      { label: "Domain", value: "AI SaaS", note: "Workflow automation" },
      { label: "Deliverable", value: "Jira & PRDs", note: "Direct engineering export" }
    ],
    overview:
      "Launchpad AI is an intelligent workflow tool engineered to eliminate PM documentation drag by translating free-form customer interviews and team debates into structured engineering deliverables.",
    problem:
      "Documentation is an essential but time-draining phase in product execution. PMs frequently face handoff delays because summarizing alignment meetings into rigorous PRDs and Jira stories creates administrative bottlenecks.",
    usersAffected:
      "Product Managers, Associate PMs, Scrum Masters, and Technical Founders managing sprint pipelines.",
    keyInsight:
      "Meeting dialogues follow predictable requirement patterns when parsed through multi-stage prompting: intent extraction -> constraint isolation -> acceptance criteria mapping.",
    goalSuccessMetric:
      "Deliver a frictionless pipeline producing high-fidelity draft PRDs and Jira exports requiring minimal human edits prior to dev handoff.",
    approach: [
      "Mapped PM lifecycle discovery-to-handoff bottlenecks through user interviews.",
      "Engineered structured prompt templates with role-specific constraints.",
      "Designed a clean preview interface with one-click export to markdown and Jira CSVs."
    ],
    researchAssumptions: [
      "PMs prefer high-quality draft starting points they can tweak over rigid end-to-end automation.",
      "Standard meeting transcription formats (Zoom, Meet, Loom) share parsable syntax."
    ],
    prioritizationLogic: [
      "Prioritized document accuracy and ticket hierarchy over multi-tool API integrations for v1.",
      "Focused on generating testable acceptance criteria (Gherkin style) as the core value driver."
    ],
    proposedSolution: [
      "Multi-stage LLM parsing pipeline designed for product requirements.",
      "Standardized markdown PRD output with clear problem statement, user flows, and edge cases.",
      "Bulk export formatted for direct Jira / Linear import."
    ],
    whyThisSolution:
      "It leverages LLMs for synthesis and extraction while keeping strategic judgment and final approval firmly in the hands of the PM.",
    expectedImpact: [
      "Faster time-to-sprint for new feature initiatives.",
      "Higher consistency in sprint documentation quality across teams."
    ],
    risksTradeoffs: [
      "Hallucination risks mitigated through required PM review gates before export.",
      "Varying transcript audio quality handled via preprocessing filters."
    ],
    whatILearned:
      "AI tools thrive when positioned as high-velocity accelerators that enhance human PM judgment rather than black-box replacements."
  },
  {
    id: "pathbyte",
    title: "PathByte",
    subtitle: "AI Career Roadmap Platform",
    headline: "A roadmap-first guidance platform reducing student decision fatigue and learning fragmentation",
    problemStatement: "Students and early-career switchers face extreme learning fragmentation and decision fatigue trying to assemble unstructured tutorials into career paths.",
    summary:
      "Built and launched a sequential learning roadmap platform that simplifies career exploration, validated through customer discovery interviews and structured user onboarding.",
    tags: ["Product Discovery", "Onboarding", "Career Growth", "Live Product"],
    skills: ["Customer Interviews", "Product Discovery", "User Journey Mapping", "Roadmapping & Scoping"],
    category: "ux",
    impact: "Live Platform with Personalized Paths",
    demoUrl: "https://path-byte.vercel.app/",
    caseStudyUrl: "https://path-byte-case-study.vercel.app/",
    metrics: [
      { label: "Status", value: "Live", note: "Deployed & actively used" },
      { label: "Key Lever", value: "Roadmaps", note: "Step-by-step curated paths" },
      { label: "Target", value: "Zero Drift", note: "Combats decision fatigue" }
    ],
    overview:
      "PathByte is a live career guidance and curriculum platform designed to help learners navigate technical disciplines through progressive milestones instead of scattered tutorials.",
    problem:
      "Aspiring tech professionals encounter hundreds of disparate courses, videos, and articles, causing cognitive overload and frequent dropout before reaching job readiness.",
    usersAffected:
      "Undergraduate students, self-taught developers, and career switchers building structured portfolios.",
    keyInsight:
      "Learners do not lack access to resources; they lack a verified sequential map that tracks progress and breaks overwhelming goals into daily milestones.",
    goalSuccessMetric:
      "Achieve high onboarding completion rates and sustained weekly streak retention by turning curriculum paths into actionable micro-tasks.",
    approach: [
      "Conducted 20+ user discovery interviews with engineering students to identify learning friction.",
      "Designed an onboarding quiz that maps existing skill level to recommended milestones.",
      "Scoped MVP feature set around visual roadmap tracking and resource curation."
    ],
    researchAssumptions: [
      "Visual progression bars and milestone checklists drive higher habit retention.",
      "Students prefer tightly curated single recommendations over infinite lists."
    ],
    prioritizationLogic: [
      "Prioritized roadmap clarity and responsive progress tracking over community forum features.",
      "Kept UI minimal to maintain focus on current next action."
    ],
    proposedSolution: [
      "Goal-driven onboarding that creates a personalized learning trajectory.",
      "Modular roadmap milestones linking to curated practical exercises.",
      "Visual progress dashboard to celebrate micro-wins and maintain momentum."
    ],
    whyThisSolution:
      "Directly resolves paralysis by analysis and gives learners clarity on what exact step to tackle next.",
    expectedImpact: [
      "Significantly improved syllabus completion rates.",
      "High positive qualitative feedback regarding ease of navigation and reduced anxiety."
    ],
    risksTradeoffs: [
      "Balancing path depth with simplicity required aggressive curation of external resources."
    ],
    whatILearned:
      "Great product design often means removing options. Curation and clear boundaries produce higher user confidence than boundless flexibility."
  },
  {
    id: "convohub",
    title: "ConvoHub",
    subtitle: "Academic Communication Platform",
    headline: "Separating critical institutional announcements from peer chat noise to eliminate signal loss",
    problemStatement: "Urgent academic notices and deadlines get buried inside cluttered instant-messaging groups, leading to missed assignments and information loss.",
    summary:
      "Designed a structured academic communication platform that isolates institutional notices from casual discussion channels, backed by student personas and usability testing.",
    tags: ["UX Design", "Information Architecture", "Case Study", "Student Systems"],
    skills: ["User Journey Mapping", "Figma & Wireframing", "Customer Interviews", "Acceptance Criteria (Gherkin)"],
    category: "ux",
    impact: "Zero Signal Loss Broadcast Hierarchy",
    caseStudyUrl: "https://convo-hub-case-study.vercel.app/",
    metrics: [
      { label: "Problem", value: "Signal Loss", note: "Urgent notices lost in chats" },
      { label: "Solution", value: "Channel Split", note: "Priority broadcasts vs peer talk" },
      { label: "Usability", value: "Streamlined", note: "Validated via user journey maps" }
    ],
    overview:
      "ConvoHub is a communication system case study focused on organizing high-stakes academic broadcasting and peer discussion into distinct information tiers.",
    problem:
      "When academic departments rely on standard messaging apps for announcements, critical circulars and exam schedules are drowned out by high-volume social chatter.",
    usersAffected:
      "College students, student representatives, faculty coordinators, and department administrators.",
    keyInsight:
      "Broadcast updates and collaborative chats have opposite consumption patterns: announcements require high visibility and read receipts; chats require low friction and immediacy.",
    goalSuccessMetric:
      "Zero missed administrative deadlines and reduced time-to-find for critical documents across student cohorts.",
    approach: [
      "Conducted 15+ student and representative interviews to map communication breakdowns.",
      "Constructed detailed user personas and journey maps for both faculty and student flows.",
      "Built wireframes and interactive prototypes separating broadcast streams from topic boards."
    ],
    researchAssumptions: [
      "Students check mobile-first and need visual priority tags (Critical, Academic, Event).",
      "Read verification encourages timely compliance without annoying push spam."
    ],
    prioritizationLogic: [
      "Prioritized clean feed segmentation and priority badge hierarchy over real-time voice/video features.",
      "Focused on searchability and pinned deliverable calendars."
    ],
    proposedSolution: [
      "Administrative broadcast channel with strict permission tiers.",
      "Separate segmented peer discussions for casual course collaboration.",
      "Built-in deadline widget syncing academic notices directly into student schedules."
    ],
    whyThisSolution:
      "Restores trust in digital notices by establishing a noise-free, verified channel for institutional updates.",
    expectedImpact: [
      "90%+ reduction in 'did you see that notice?' confusion among student groups.",
      "Instant lookup for historical notices and files."
    ],
    risksTradeoffs: [
      "Must ensure student engagement remains high across both announcement and social tabs."
    ],
    whatILearned:
      "Information architecture is the bedrock of communication software. When you enforce intentional boundaries on message types, user friction drops dramatically."
  },
  {
    id: "inventura",
    title: "Inventura",
    subtitle: "AI Inventory Assistant",
    headline: "Offline-first predictive stock forecasting and inventory optimization for SMB retailers",
    problemStatement: "Small neighborhood retailers lose revenue through stockouts and spoilage because existing inventory software is complex, expensive, and requires constant connectivity.",
    summary:
      "Designed an offline-first inventory assistant that combines local data caching with predictive AI demand forecasting to prevent stockouts for SMB merchants.",
    tags: ["Product Strategy", "SMB Tools", "AI Forecasting", "Offline-First"],
    skills: ["Feature Prioritization (RICE)", "AI Workflow Architecture", "MVP Definition", "Competitive Intelligence"],
    category: "ai",
    impact: "Predictive Restock for Local Retailers",
    caseStudyUrl: "https://inventura-case-study.vercel.app/",
    metrics: [
      { label: "AI Feature", value: "Forecasting", note: "Predictive order quantities" },
      { label: "Architecture", value: "Offline-First", note: "Built for intermittent connectivity" },
      { label: "Market", value: "SMB Retail", note: "Local merchants & suppliers" }
    ],
    overview:
      "Inventura is a product design concept empowering small physical retailers with intelligent stock forecasting that operates seamlessly even in low-bandwidth environments.",
    problem:
      "Small store owners manage inventory on pen and paper or clunky spreadsheets, leading to frequent inventory imbalances, revenue loss, and cash tied up in dead stock.",
    usersAffected:
      "Small business owners, local retail merchants, and regional distributors.",
    keyInsight:
      "Local merchants do not want enterprise ERPs; they need an intuitive, calculator-like interface that proactively alerts them when staples are running low based on seasonal trends.",
    goalSuccessMetric:
      "Empower retailers to complete stock counts in under 3 minutes daily while reducing stockout incidents by over 30%.",
    approach: [
      "Researched daily operational routines of small retail shopkeepers.",
      "Designed a lightweight offline-first sync mechanism using local device storage.",
      "Integrated lightweight predictive algorithms to estimate reorder dates from sales velocity."
    ],
    researchAssumptions: [
      "Users require high-contrast, simple tap-based entry optimized for single-handed mobile use.",
      "Network dropouts must never block sales recording or basic stock audits."
    ],
    prioritizationLogic: [
      "Prioritized rock-solid offline persistence and barcode/voice logging over accounting integrations.",
      "Designed simple restock suggestions based on rolling average consumption."
    ],
    proposedSolution: [
      "Instant offline data entry with background cloud reconciliation.",
      "Automated restock threshold warnings based on historical sales rhythms.",
      "One-tap supplier WhatsApp order generation."
    ],
    whyThisSolution:
      "Brings modern enterprise-grade forecasting intelligence into an accessible, low-friction tool built for everyday shop realities.",
    expectedImpact: [
      "Significant reduction in expired goods and lost sales due to stockouts.",
      "Hours saved every week on manual stock reconciliation."
    ],
    risksTradeoffs: [
      "Sync conflicts during multi-device edits resolved via timestamped delta updates."
    ],
    whatILearned:
      "Designing for resource-constrained environments forces extreme clarity. Offline reliability is a core product feature, not an afterthought."
  }
];

export const skillCategories = [
  {
    title: "Product Strategy & Discovery",
    badge: "Discovery & Strategy",
    skills: [
      { name: "Product Discovery", projectIds: ["pathbyte", "convohub"] },
      { name: "Customer Interviews", projectIds: ["pathbyte", "convohub"] },
      { name: "PRDs & User Stories", projectIds: ["ai-copilot"] },
      { name: "Feature Prioritization (RICE)", projectIds: ["inventura", "pathbyte"] },
      { name: "Roadmapping & Scoping", projectIds: ["pathbyte", "ai-copilot"] },
      { name: "User Journey Mapping", projectIds: ["convohub", "pathbyte"] },
      { name: "MVP Definition", projectIds: ["ai-copilot", "inventura"] },
      { name: "Competitive Intelligence", projectIds: ["inventura", "pathbyte"] }
    ]
  },
  {
    title: "AI & Technical Systems",
    badge: "Technical Fluency",
    skills: [
      { name: "Prompt Engineering", projectIds: ["ai-copilot"] },
      { name: "LLM Evaluation & Alignment", projectIds: ["ai-copilot"] },
      { name: "AI Workflow Architecture", projectIds: ["ai-copilot", "inventura"] },
      { name: "Large Language Models (LLMs)", projectIds: ["ai-copilot"] },
      { name: "API Integrations", projectIds: ["ai-copilot"] },
      { name: "Data Pipelines & SQL", projectIds: ["inventura"] },
      { name: "Vercel & Supabase", projectIds: ["ai-copilot", "pathbyte"] },
      { name: "Git & GitHub", projectIds: ["ai-copilot", "pathbyte"] }
    ]
  },
  {
    title: "Agile & Delivery",
    badge: "Execution",
    skills: [
      { name: "Agile & Scrum Methodologies", projectIds: ["ai-copilot", "pathbyte"] },
      { name: "Sprint Planning & Retros", projectIds: ["ai-copilot"] },
      { name: "Backlog Refinement", projectIds: ["ai-copilot"] },
      { name: "Acceptance Criteria (Gherkin)", projectIds: ["ai-copilot", "convohub"] },
      { name: "Cross-Functional Leadership", projectIds: ["pathbyte", "convohub"] },
      { name: "Stakeholder Communication", projectIds: ["convohub"] }
    ]
  },
  {
    title: "Tools & Design Stack",
    badge: "Toolbox",
    skills: [
      { name: "Figma & Wireframing", projectIds: ["convohub", "pathbyte"] },
      { name: "Jira & Confluence", projectIds: ["ai-copilot"] },
      { name: "Notion", projectIds: ["pathbyte", "inventura"] },
      { name: "Linear", projectIds: ["ai-copilot"] },
      { name: "Miro & Whimsical", projectIds: ["convohub"] },
      { name: "Postman", projectIds: ["ai-copilot"] }
    ]
  }
];

export const productFrameworkSteps = [
  {
    step: "01",
    title: "Discover & Empathize",
    tagline: "Uncovering Root Friction",
    desc: "Conduct structured user interviews and telemetry analysis to isolate actual human friction points instead of addressing symptoms."
  },
  {
    step: "02",
    title: "Define & Scope",
    tagline: "Framing the Problem & Metrics",
    desc: "Draft rigorous PRDs, articulate user stories, define testable acceptance criteria, and establish north-star success metrics."
  },
  {
    step: "03",
    title: "Ruthlessly Prioritize",
    tagline: "Impact vs Effort Valuation",
    desc: "Apply RICE and MoSCoW prioritization to scope tight MVPs, separating high-leverage needles from low-impact scope creep."
  },
  {
    step: "04",
    title: "Design & Prototype",
    tagline: "Friction-Free User Journeys",
    desc: "Map interaction architecture in Figma, build clickable flows, and validate usability assumptions with users early."
  },
  {
    step: "05",
    title: "Execute in Sprints",
    tagline: "Cross-Functional Partnership",
    desc: "Partner closely with engineers and stakeholders, run agile ceremonies, resolve blockers, and drive high-velocity delivery."
  },
  {
    step: "06",
    title: "Measure & Iterate",
    tagline: "Closing the Feedback Loop",
    desc: "Analyze usage funnels, retention cohorts, and user feedback to drive systematic data-backed iterations post-launch."
  }
];

export const expSpecs = [
  {
    id: "dutient",
    code: "EXP-01",
    role: "Product Management Intern",
    company: "Dutient.ai",
    period: "Aug 2026 - Present",
    status: "CURRENT ROLE",
    statusColor: "bg-emerald-50 text-emerald-800 border-emerald-200",
    location: "Remote",
    focus: "PRDs, User Research, Scrum Sprints, B2B AI",
    summary: "Driving cross-functional product discovery, PRD drafting, sprint planning, and roadmap tracking for B2B AI features.",
    bullets: [
      "Driving product discovery, requirements definition, and execution across engineering and design teams.",
      "Authoring PRDs, user stories, acceptance criteria, and feature briefs for AI-driven B2B product initiatives.",
      "Conducting user research, usability evaluations, and competitive intelligence to identify high-leverage product opportunities.",
      "Leading backlog refinement, sprint planning, and roadmap tracking to ensure predictable and timely delivery.",
      "Collaborating on GTM positioning, customer onboarding funnels, and feature adoption metrics."
    ]
  },
  {
    id: "ethara",
    code: "EXP-02",
    role: "LLM Post-Training Intern",
    company: "Ethara AI",
    period: "Jan 2026 - Jun 2026",
    status: "COMPLETED",
    statusColor: "bg-slate-100 text-slate-700 border-slate-200",
    location: "Hybrid",
    focus: "Model Eval, SFT Alignment, Prompt Architecture",
    summary: "Evaluated LLM outputs for reasoning quality, factual reliability, and instruction following while supporting supervised fine-tuning workflows.",
    bullets: [
      "Evaluated large language model outputs for logical reasoning, factual ground truth, and strict instruction following.",
      "Supported supervised fine-tuning (SFT) workflows and curated specialized datasets to improve model alignment.",
      "Conducted prompt engineering benchmarks to enhance response consistency across edge cases and multi-turn dialogues."
    ]
  },
  {
    id: "igr",
    code: "EXP-03",
    role: "Product Research Intern",
    company: "Institute for Global Research (IGR & SDGs)",
    period: "Jan 2026 - Jun 2026",
    status: "COMPLETED",
    statusColor: "bg-slate-100 text-slate-700 border-slate-200",
    location: "Remote",
    focus: "Market Research, EdTech PM, Qualitative Discovery",
    summary: "Conducted qualitative and quantitative discovery for AI/EdTech initiatives, translating user insights into product roadmap recommendations.",
    bullets: [
      "Led market research and customer discovery for emerging AI and EdTech educational initiatives.",
      "Identified critical user pain points through structured qualitative interviews and secondary market analysis.",
      "Synthesized research findings into actionable product feature recommendations directly informing the roadmap."
    ]
  },
  {
    id: "santsai",
    code: "EXP-04",
    role: "Computer Science Faculty",
    company: "Sant Sai Shikshan Sansthan",
    period: "Jul 2025",
    status: "COMPLETED",
    statusColor: "bg-slate-100 text-slate-700 border-slate-200",
    location: "On-site",
    focus: "Technical Instruction & Programming Labs",
    summary: "Delivered hands-on computer science instruction and practical coding labs, fostering technical problem-solving among students.",
    bullets: [
      "Delivered structured, application-oriented Computer Science instruction and programming lab sessions.",
      "Designed engaging technical curricula to foster algorithmic thinking and practical coding fundamentals."
    ]
  }
];

export const contactLinks = [
  { label: "Email", value: "work.harshitpatel@gmail.com", href: "mailto:work.harshitpatel@gmail.com" },
  { label: "Phone", value: "+91 6386226495", href: "tel:+916386226495" },
  { label: "LinkedIn", value: "linkedin.com/in/harshit-patel-900729205", href: "https://www.linkedin.com/in/harshit-patel-900729205/" },
  { label: "GitHub", value: "github.com/Harhsit-Kumar-Patel", href: "https://github.com/Harhsit-Kumar-Patel" }
];
