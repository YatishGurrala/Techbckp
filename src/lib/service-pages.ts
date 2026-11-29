export type ServiceAudienceItem = {
  title: string;
  problem: string;
  outcome: string;
};

export type ServiceDeliverable = {
  icon: string;
  title: string;
  description: string;
};

export type ServiceUseCase = {
  title: string;
  description: string;
};

export type ServiceProcessStep = {
  step: string;
  title: string;
  duration: string;
  description: string;
};

export type ServiceTechItem = {
  name: string;
  role: string;
};

export type ServiceWorkExample = {
  name: string;
  workSlug: "citegpt" | "resumeloopai" | "techbckp-free-tools";
  label: "Internal Techbckp Product";
  summary: string;
  highlights: string[];
};

export type ServiceFaq = {
  q: string;
  a: string;
};

export type FutureToolSlot = {
  eyebrow: string;
  title: string;
  description: string;
  href: string;
  ctaLabel: string;
};

export type ServicePageData = {
  slug: string;
  shortName: string;
  navLabel: string;
  pillar: "Build" | "Automate" | "Grow";
  seoTitle: string;
  seoDescription: string;
  eyebrow: string;
  headline: string;
  valueProposition: string;
  contactServiceParam: string;
  primaryCtaLabel: string;
  secondaryCtaLabel: string;
  secondaryCtaHref: string;
  quickFacts: {
    typicalTimeline: string;
    startingBudget: string;
    engagementModel: string;
    regionsServed: string;
  };
  whoWeHelpIntro: string;
  whoWeHelp: ServiceAudienceItem[];
  deliverablesIntro: string;
  deliverables: ServiceDeliverable[];
  useCasesIntro: string;
  useCases: ServiceUseCase[];
  processIntro: string;
  processSteps: ServiceProcessStep[];
  techStackIntro: string;
  techStack: ServiceTechItem[];
  pricingSummary: string;
  pricingDrivers: string[];
  timelineNotes: string;
  workExamples: ServiceWorkExample[];
  relatedSlugs: string[];
  relatedPostSlugs: string[];
  faqs: ServiceFaq[];
  /** Reserved optional slot for Phase 3 interactive calculators — null until published. */
  futureToolSlot: FutureToolSlot | null;
};

export const SERVICE_PAGES: ServicePageData[] = [
  {
    slug: "mvp-development",
    shortName: "MVP Development",
    navLabel: "MVP Development",
    pillar: "Build",
    seoTitle: "MVP Development Services for Startups & Founders",
    seoDescription:
      "Launch a production-ready MVP without hiring a full engineering team. Techbckp designs, builds, and deploys lean web and mobile MVPs for founders across the US, UK, and Europe.",
    eyebrow: "MVP Development Services",
    headline: "Turn Your Startup Idea Into a Market-Ready MVP.",
    valueProposition:
      "We help early-stage founders and product teams scope, engineer, and ship a focused version one — fast enough to validate with real users, clean enough to scale after traction.",
    contactServiceParam: "mvp-development",
    primaryCtaLabel: "Discuss Your MVP",
    secondaryCtaLabel: "Explore Our Process",
    secondaryCtaHref: "/process",
    quickFacts: {
      typicalTimeline: "4 – 6 Weeks (scope-dependent)",
      startingBudget: "Indicative: Starting at $2,000+",
      engagementModel: "Scoped milestone delivery",
      regionsServed: "US, UK, Europe & Remote Worldwide",
    },
    whoWeHelpIntro:
      "Built for founders who need senior technical execution without spending months recruiting full-time engineers.",
    whoWeHelp: [
      {
        title: "Non-Technical & Solo Founders",
        problem:
          "You have domain expertise and early customer interest, but no engineering team to turn wireframes into a live product.",
        outcome:
          "We own architecture, UI implementation, deployment, and documentation so you can focus on customer discovery and sales.",
      },
      {
        title: "Pre-Seed & Bootstrapped Startups",
        problem:
          "Long six-month agency builds burn runway before you have tested whether users will actually adopt or pay for the product.",
        outcome:
          "We strip scope down to one core user loop, launch quickly, and give you real usage data before committing to v2.",
      },
      {
        title: "Established Businesses Testing New Products",
        problem:
          "Internal teams are tied up maintaining core operations, leaving new digital product ideas stuck in slide decks.",
        outcome:
          "A dedicated build sprint delivers a standalone working prototype or pilot application ready for early customers.",
      },
    ],
    deliverablesIntro:
      "Every MVP engagement ships a real, deployable codebase that you own completely — not throwaway mockups.",
    deliverables: [
      {
        icon: "architecture",
        title: "Core Scope & Technical Blueprint",
        description:
          "Prioritized v1 feature list separating must-have launch flows from v2 backlog, paired with a practical database and API design.",
      },
      {
        icon: "design_services",
        title: "Responsive Product UI",
        description:
          "Clean, accessible interfaces built for desktop and mobile browsers with clear onboarding, empty states, and error handling.",
      },
      {
        icon: "lock",
        title: "Auth, Billing & Core Workflows",
        description:
          "Production user authentication, role permissions, Stripe payments where needed, and the primary business workflows your users pay for.",
      },
      {
        icon: "cloud_upload",
        title: "Cloud Deployment & CI/CD",
        description:
          "Automated deployments on Vercel or DigitalOcean with PostgreSQL, environment separation, SSL, and basic monitoring.",
      },
      {
        icon: "analytics",
        title: "Launch Analytics & Feedback Hooks",
        description:
          "Event tracking on key activation steps so you can measure onboarding drop-off and real user behavior from day one.",
      },
      {
        icon: "inventory_2",
        title: "Full IP & Codebase Handoff",
        description:
          "Clean Git repository, setup README, architecture notes, and walkthrough so any future engineer can extend the product.",
      },
    ],
    useCasesIntro:
      "Common MVP architectures we design and launch for founders and operators.",
    useCases: [
      {
        title: "B2B Workflow & Client Portals",
        description:
          "Replace spreadsheets and manual client onboarding with a structured web portal, role-based dashboards, and automated billing.",
      },
      {
        title: "Two-Sided Niche Marketplaces",
        description:
          "Launch a focused directory, booking flow, or supply-and-demand platform with listing management and payment handoffs.",
      },
      {
        title: "AI-Assisted Vertical Tools",
        description:
          "Wrap domain-specific prompts, document extraction, or retrieval workflows into a reliable web product with usage controls.",
      },
      {
        title: "Internal Operational Pilots",
        description:
          "Validate a custom internal tool with a pilot team before investing in enterprise-wide software replacement.",
      },
    ],
    processIntro:
      "A four-stage build cadence designed to eliminate ambiguity and keep launches on schedule.",
    processSteps: [
      {
        step: "01",
        title: "Discovery & Scope Lock",
        duration: "Week 1",
        description:
          "Define the core user journey, cut non-essential features into v2, finalize wireframes, and lock fixed milestones.",
      },
      {
        step: "02",
        title: "Architecture & Core Foundations",
        duration: "Week 2",
        description:
          "Set up repository, database schema, authentication, design tokens, and continuous preview deployments.",
      },
      {
        step: "03",
        title: "Iterative Feature Sprints",
        duration: "Weeks 3 – 5",
        description:
          "Ship working features weekly to a live preview URL so you test real flows early and provide direct feedback.",
      },
      {
        step: "04",
        title: "QA, Launch & Handoff",
        duration: "Week 6",
        description:
          "End-to-end testing across devices, production domain cutover, documentation handoff, and post-launch stabilization.",
      },
    ],
    techStackIntro:
      "We choose proven, maintainable technologies so your MVP is fast to build today and straightforward to hire for later.",
    techStack: [
      { name: "Next.js & React", role: "Full-stack web app framework & SEO-ready frontend" },
      { name: "TypeScript", role: "Type-safe frontend and backend code" },
      { name: "Tailwind CSS", role: "Consistent, fast responsive UI styling" },
      { name: "PostgreSQL", role: "Reliable relational data storage" },
      { name: "Flutter", role: "Cross-platform mobile MVP when iOS/Android is required" },
      { name: "Stripe", role: "Subscriptions, checkout, and invoicing" },
      { name: "Vercel & DigitalOcean", role: "Managed cloud hosting and Docker deployments" },
      { name: "OpenAI & LLM APIs", role: "Structured AI features when core to the product" },
    ],
    pricingSummary:
      "Consistent with our MVP Launch System pricing, indicative web MVP scopes start around $2,000 and typically range from $2,000 to $10,000+ depending on user roles, integrations, and design depth. Final pricing and timelines depend on your written project scope.",
    pricingDrivers: [
      "Number of distinct user roles (e.g., admin, customer, vendor) and permission rules.",
      "Third-party integrations such as Stripe billing, calendars, CRMs, email, or AI APIs.",
      "Platform targets — web-first MVPs launch faster and at lower cost than simultaneous web, iOS, and Android apps.",
      "Custom data pipelines, real-time features, or complex compliance requirements.",
    ],
    timelineNotes:
      "Most web MVPs reach production launch in 4 to 6 weeks once scope is locked. Complex multi-platform or heavily integrated MVPs typically take 6 to 10 weeks.",
    workExamples: [
      {
        name: "CiteGPT",
        workSlug: "citegpt",
        label: "Internal Techbckp Product",
        summary:
          "An embeddable AI website assistant built and operated by Techbckp to ingest site content and answer visitor questions directly on customer websites.",
        highlights: [
          "Lightweight JavaScript embed architecture running live on Techbckp itself",
          "End-to-end product engineering from ingestion pipeline to widget UI",
        ],
      },
      {
        name: "Techbckp Free Tools",
        workSlug: "techbckp-free-tools",
        label: "Internal Techbckp Product",
        summary:
          "Zero-backend interactive calculators engineered with Next.js static generation and TypeScript—demonstrating lean MVP scoping without unnecessary cloud complexity.",
        highlights: [
          "Pure TypeScript calculation engines backed by deterministic unit tests",
          "Static SEO delivery paired with instant client-side interactivity",
        ],
      },
    ],
    relatedSlugs: ["saas-development", "mobile-app-development", "ai-automation"],
    relatedPostSlugs: [
      "how-much-does-it-cost-to-build-an-app-in-2027",
      "mvp-development-cost-guide-for-startup-founders",
      "30-day-mvp-development-system",
    ],
    faqs: [
      {
        q: "How much does it cost to build an MVP with Techbckp?",
        a: "Indicative scopes for focused web MVPs start around $2,000, with typical projects ranging from $2,000 to $10,000+ depending on features, integrations, and platforms. Exact pricing and delivery timelines are finalized in a written scope after discovery.",
      },
      {
        q: "Will I own 100% of the source code and intellectual property?",
        a: "Yes. Upon completion and payment, you receive full ownership of the Git repository, source code, cloud accounts, and documentation with no proprietary lock-in.",
      },
      {
        q: "Should I build a web MVP or a mobile app first?",
        a: "Unless your product strictly requires native device hardware, offline field usage, or mobile push habits, starting with a responsive web MVP is usually faster and more cost-effective to validate demand before investing in separate mobile apps.",
      },
      {
        q: "How do you prevent scope creep during an MVP sprint?",
        a: "We separate every feature into 'Essential for Launch' and 'Post-Validation v2' during Week 1. You review live preview builds weekly so trade-offs are transparent before they impact launch dates.",
      },
      {
        q: "Do you work with founders in the US, UK, and Europe?",
        a: "Yes. We work asynchronously with clear weekly demos, written progress updates, and overlapping strategy call windows suited to US, UK, and European time zones.",
      },
    ],
    futureToolSlot: {
      eyebrow: "Free Interactive Tool",
      title: "Estimate your MVP budget before booking a call",
      description:
        "Use our free App Development Cost Calculator to explore how platform, complexity, design, and core features affect your initial MVP budget and timeline.",
      href: "/tools/app-cost-calculator",
      ctaLabel: "Open Cost Calculator",
    },
  },
  {
    slug: "mobile-app-development",
    shortName: "Mobile App Development",
    navLabel: "Mobile App Development",
    pillar: "Build",
    seoTitle: "Custom Mobile App Development Services (Flutter & Android)",
    seoDescription:
      "Build reliable cross-platform Flutter and native Android mobile apps. Techbckp engineers production mobile applications with backend APIs, payments, and store launch support.",
    eyebrow: "Mobile App Development Services",
    headline: "Custom Mobile Apps Engineered for Speed & Reliability.",
    valueProposition:
      "We build cross-platform Flutter and native Android applications backed by clean cloud APIs — helping startups and growing businesses ship polished mobile products without maintaining two separate codebases unnecessarily.",
    contactServiceParam: "mobile-app-development",
    primaryCtaLabel: "Discuss Your Mobile App",
    secondaryCtaLabel: "See How We Work",
    secondaryCtaHref: "/process",
    quickFacts: {
      typicalTimeline: "6 – 12 Weeks (scope-dependent)",
      startingBudget: "Indicative: Custom scoped by platform",
      engagementModel: "Scoped milestone delivery",
      regionsServed: "US, UK, Europe & Remote Worldwide",
    },
    whoWeHelpIntro:
      "Designed for startups and operating businesses that need a dependable mobile experience their customers actually keep installed.",
    whoWeHelp: [
      {
        title: "Product Startups Launching on iOS & Android",
        problem:
          "Hiring separate iOS and Android engineers doubles early burn rate and slows down feature parity across platforms.",
        outcome:
          "Using Flutter for shared UI and business logic lets you ship smoothly on both iOS and Android from a single maintainable codebase.",
      },
      {
        title: "Businesses Extending Web Platforms to Mobile",
        problem:
          "Your web app works on desktop, but customers or field teams need fast mobile access, push notifications, and offline resilience.",
        outcome:
          "We connect a dedicated mobile client directly to your existing APIs or build a clean backend layer to synchronize data reliably.",
      },
      {
        title: "Android-First & Operational Apps",
        problem:
          "Consumer or operational workflows on Android require native hardware integration, smooth performance on mid-range devices, and Play Store compliance.",
        outcome:
          "We deliver tested native Android or Flutter builds tuned for battery efficiency, real-device responsiveness, and clean release pipelines.",
      },
    ],
    deliverablesIntro:
      "From interface architecture to store submission readiness, we handle the complete mobile engineering lifecycle.",
    deliverables: [
      {
        icon: "smartphone",
        title: "Flutter Cross-Platform or Native Android App",
        description:
          "Production mobile codebase structured for clean state management, smooth animations, and predictable performance across screen sizes.",
      },
      {
        icon: "api",
        title: "Backend APIs & Data Sync",
        description:
          "REST or real-time backend APIs, PostgreSQL data models, secure token authentication, and offline caching where workflows require it.",
      },
      {
        icon: "notifications_active",
        title: "Push Notifications & Deep Linking",
        description:
          "Targeted transactional alerts, universal/app links, and clean routing that bring users straight to the right screen.",
      },
      {
        icon: "credit_card",
        title: "Payments & Subscriptions",
        description:
          "Stripe checkout flows or compliant in-app purchase integration aligned with Apple App Store and Google Play billing rules.",
      },
      {
        icon: "verified",
        title: "Device Testing & Crash Monitoring",
        description:
          "Testing across physical and emulated iOS/Android viewports, automated unit checks, and crash reporting before release.",
      },
      {
        icon: "publish",
        title: "App Store & Play Store Release Setup",
        description:
          "Build signing, TestFlight / Play Console internal testing tracks, privacy declarations, and submission support.",
      },
    ],
    useCasesIntro:
      "Mobile application categories where clean architecture makes the biggest difference.",
    useCases: [
      {
        title: "Consumer & Membership Companion Apps",
        description:
          "Coaching, fitness, habit tracking, and community apps with personalized feeds, progress logs, and push reminders.",
      },
      {
        title: "On-Demand Booking & Service Apps",
        description:
          "Customer and provider mobile interfaces with live scheduling, location context, status updates, and digital receipts.",
      },
      {
        title: "Field Operations & Inventory Tools",
        description:
          "Mobile apps for technicians, delivery teams, or retail operators needing camera/QR scanning and intermittent connectivity support.",
      },
      {
        title: "SaaS Mobile Companions",
        description:
          "Focused mobile companion experiences for approvals, notifications, and quick reporting tied to an existing web SaaS platform.",
      },
    ],
    processIntro:
      "Structured mobile sprints with testable builds delivered to your device throughout development.",
    processSteps: [
      {
        step: "01",
        title: "Product Flow & Architecture",
        duration: "Weeks 1 – 2",
        description:
          "Map core user journeys, confirm Flutter vs native Android trade-offs, design screen flows, and define API contracts.",
      },
      {
        step: "02",
        title: "Core App & Backend Build",
        duration: "Weeks 3 – 6",
        description:
          "Implement authentication, core screens, API integration, and local state while shipping weekly TestFlight / APK builds.",
      },
      {
        step: "03",
        title: "Integrations & Device QA",
        duration: "Weeks 7 – 9",
        description:
          "Wire push notifications, payments, analytics, and run performance, edge-case, and offline/slow-network checks.",
      },
      {
        step: "04",
        title: "Store Submission & Handoff",
        duration: "Weeks 10 – 12",
        description:
          "Prepare release assets, submit to Google Play / App Store review, resolve reviewer feedback, and hand over full source code.",
      },
    ],
    techStackIntro:
      "Modern mobile and cloud tools chosen for cross-platform efficiency and long-term maintainability.",
    techStack: [
      { name: "Flutter & Dart", role: "Single-codebase iOS & Android engineering" },
      { name: "Android (Kotlin)", role: "Native Android modules and platform integrations" },
      { name: "Next.js / Node.js", role: "Fast backend APIs and admin web companions" },
      { name: "PostgreSQL", role: "Structured relational backend database" },
      { name: "Stripe & Store Billing", role: "Compliant checkout and subscription flows" },
      { name: "Docker & DigitalOcean", role: "Predictable API hosting and deployment" },
    ],
    pricingSummary:
      "Mobile app budgets depend heavily on whether you need a focused MVP or a full consumer release across iOS and Android, plus backend complexity. We break estimates clearly across design, mobile client, backend APIs, and store submission.",
    pricingDrivers: [
      "Single platform (Android only) vs cross-platform iOS & Android delivery.",
      "Whether a backend API and admin web panel already exist or need to be built from scratch.",
      "Native hardware features such as camera processing, maps/geolocation, Bluetooth, or offline sync.",
      "Real-time chat, media uploads, or multi-tier subscription billing.",
    ],
    timelineNotes:
      "A focused mobile MVP typically takes 6 to 8 weeks. Full-featured iOS and Android apps with custom backend APIs generally take 8 to 12+ weeks including store review.",
    workExamples: [
      {
        name: "ResumeLoopAI",
        workSlug: "resumeloopai",
        label: "Internal Techbckp Product",
        summary:
          "An internal Techbckp product uniting cross-platform Flutter mobile architecture with shared APIs for AI resume optimization and job tracking.",
        highlights: [
          "Shared REST API contracts serving both web and Flutter mobile clients",
          "Schema-validated document analysis and job-application tracking workflows",
        ],
      },
      {
        name: "CiteGPT",
        workSlug: "citegpt",
        label: "Internal Techbckp Product",
        summary:
          "Demonstrates Techbckp's end-to-end API architecture, cloud deployment, and real-time conversational UX engineering.",
        highlights: [
          "Clean API and client separation designed for multi-surface integration",
          "Production-hosted backend services engineered for low latency",
        ],
      },
    ],
    relatedSlugs: ["mvp-development", "saas-development", "ai-automation"],
    relatedPostSlugs: [
      "how-much-does-it-cost-to-build-an-app-in-2027",
      "mvp-development-cost-guide-for-startup-founders",
      "30-day-mvp-development-system",
    ],
    faqs: [
      {
        q: "Should we choose Flutter or native Android/iOS development?",
        a: "For most startups and business apps, Flutter is the strongest choice because one codebase delivers high-frame-rate performance on both iOS and Android at significantly lower cost. Native Android makes sense when your product is Android-only or deeply dependent on specialized OS hardware APIs.",
      },
      {
        q: "Do you handle Google Play and Apple App Store submissions?",
        a: "Yes. We help configure your developer accounts, signing keys, TestFlight / internal test tracks, and production submissions, and we address technical review feedback during launch.",
      },
      {
        q: "Can you build the backend API and web dashboard too?",
        a: "Yes. We build both the mobile application and the supporting cloud APIs, PostgreSQL database, and web admin dashboard so everything is architected cohesively.",
      },
      {
        q: "Can you integrate a mobile app with our existing web software?",
        a: "Yes. If you already have REST or GraphQL APIs, we can build a mobile client directly against them or add a clean mobile-optimized API layer without rewriting your core platform.",
      },
      {
        q: "What happens after the mobile app launches?",
        a: "You receive complete source code and build documentation. We also offer optional post-launch support for OS updates, performance monitoring, and v2 feature sprints.",
      },
    ],
    futureToolSlot: {
      eyebrow: "Free Interactive Tool",
      title: "Estimate your iOS & Android app development budget",
      description:
        "Compare Android-only vs cross-platform Flutter builds and see how notifications, billing, and backend features shape your budget range.",
      href: "/tools/app-cost-calculator",
      ctaLabel: "Open Cost Calculator",
    },
  },
  {
    slug: "ai-automation",
    shortName: "AI Automation",
    navLabel: "AI Automation",
    pillar: "Automate",
    seoTitle: "AI Automation Services & Business Workflow Automation",
    seoDescription:
      "Eliminate repetitive manual work with reliable AI workflow automation, CRM/API integrations, and custom operational pipelines built for growing businesses in the US, UK, and Europe.",
    eyebrow: "AI Workflow & Business Automation",
    headline: "Automate Repetitive Operations With Reliable AI Workflows.",
    valueProposition:
      "We connect your CRM, email, spreadsheets, billing, and AI models into maintainable, observable workflows — cutting operational bottlenecks without fragile no-code spaghetti.",
    contactServiceParam: "ai-automation",
    primaryCtaLabel: "Discuss Your Automation",
    secondaryCtaLabel: "View Pricing Overview",
    secondaryCtaHref: "/pricing",
    quickFacts: {
      typicalTimeline: "2 – 4 Weeks (scope-dependent)",
      startingBudget: "Indicative: Starting at $500+",
      engagementModel: "Scoped workflow sprint + handoff",
      regionsServed: "US, UK, Europe & Remote Worldwide",
    },
    whoWeHelpIntro:
      "Built for small and medium businesses whose teams lose hours every week copying data between tools and handling routine admin manually.",
    whoWeHelp: [
      {
        title: "Service Businesses & Agencies",
        problem:
          "Lead capture, proposal prep, client onboarding, and status reporting depend on manual copy-pasting across inbox, CRM, and project boards.",
        outcome:
          "Automated end-to-end onboarding and reporting pipelines that run consistently every time a lead books or signs.",
      },
      {
        title: "Operations & Support Teams",
        problem:
          "Staff spend hours triaging repetitive inquiries, summarizing documents, or reconciling records across disconnected SaaS tools.",
        outcome:
          "AI-assisted classification, extraction, and routing with human-in-the-loop approval steps where accuracy matters.",
      },
      {
        title: "Founders & Lean E-Commerce Brands",
        problem:
          "Growing order, content, or lead volume forces you to either hire admin headcount early or let follow-ups slip through the cracks.",
        outcome:
          "Connected backend workflows with clear error alerts so your lean team handles higher volume predictably.",
      },
    ],
    deliverablesIntro:
      "Every automation is engineered for reliability, visibility, and easy ownership by your team.",
    deliverables: [
      {
        icon: "account_tree",
        title: "Workflow Audit & Process Map",
        description:
          "We document your current manual steps first so we simplify the process before automating it — never automating broken chaos.",
      },
      {
        icon: "smart_toy",
        title: "AI Triage, Extraction & Drafting Pipelines",
        description:
          "Structured LLM workflows using strict schemas to parse emails, PDFs, leads, or support tickets with fallback validation.",
      },
      {
        icon: "settings_input_component",
        title: "Custom API & Webhook Integrations",
        description:
          "Direct integrations between CRMs, Stripe, Slack, Notion, Google Workspace, and internal databases without paying runaway per-task fees.",
      },
      {
        icon: "sync",
        title: "Automated Reporting & Data Sync",
        description:
          "Scheduled data aggregation and clean executive digests delivered to Slack, email, or dashboards automatically.",
      },
      {
        icon: "monitoring",
        title: "Error Handling & Observability",
        description:
          "Retry policies, dead-letter notifications, and clear logs so silent failures never go unnoticed.",
      },
      {
        icon: "menu_book",
        title: "Runbooks & Team Handoff",
        description:
          "Plain-English documentation and a walkthrough showing how to monitor, pause, or adjust each workflow safely.",
      },
    ],
    useCasesIntro:
      "High-ROI operational workflows we regularly automate for growing businesses.",
    useCases: [
      {
        title: "Lead Qualification & CRM Routing",
        description:
          "Enrich incoming inquiries, classify intent and service fit, create structured CRM records, and draft tailored follow-ups automatically.",
      },
      {
        title: "Client Onboarding & Billing Flows",
        description:
          "Trigger welcome emails, shared folders, project workspaces, and Stripe invoices automatically once a deal closes.",
      },
      {
        title: "Document & Invoice Data Extraction",
        description:
          "Extract structured fields from incoming PDFs, forms, or emails into your accounting, ERP, or operations database with human review.",
      },
      {
        title: "Website AI Assistant & Knowledge Q&A",
        description:
          "Deploy an embedded AI assistant grounded in your documentation to answer repetitive pre-sales or support questions 24/7.",
      },
    ],
    processIntro:
      "Fast, low-disruption delivery built around measurable time savings and operational safety.",
    processSteps: [
      {
        step: "01",
        title: "Process Audit & ROI Prioritization",
        duration: "Days 1 – 3",
        description:
          "Map bottlenecks, quantify hours spent weekly, verify tool APIs, and select the highest-leverage workflows first.",
      },
      {
        step: "02",
        title: "Architecture & Guardrails",
        duration: "Days 4 – 7",
        description:
          "Design data schemas, privacy boundaries, retry logic, and human-approval checkpoints for AI-assisted actions.",
      },
      {
        step: "03",
        title: "Build & Staging Validation",
        duration: "Weeks 2 – 3",
        description:
          "Implement workflows and test against realistic edge cases, malformed inputs, and API rate limits before touching live data.",
      },
      {
        step: "04",
        title: "Production Rollout & Training",
        duration: "Week 4",
        description:
          "Go live with alerting enabled, verify real runs alongside your team, and deliver concise operational runbooks.",
      },
    ],
    techStackIntro:
      "We build with clean code and open standards so you avoid fragile point-and-click chains and unpredictable automation bills.",
    techStack: [
      { name: "TypeScript & Node.js", role: "Reliable custom API workers and webhook handlers" },
      { name: "OpenAI & Structured LLMs", role: "Schema-validated classification, extraction, and drafting" },
      { name: "PostgreSQL", role: "Audit logs, state tracking, and workflow storage" },
      { name: "Stripe & CRM APIs", role: "Billing, lead routing, and customer lifecycle triggers" },
      { name: "Docker & DigitalOcean", role: "Low-cost dedicated workflow hosting" },
      { name: "CiteGPT", role: "Embedded website AI Q&A assistant" },
    ],
    pricingSummary:
      "Consistent with our Business Automation Setup pricing, targeted single-workflow automations start around $500+, with typical multi-workflow systems ranging from $500 to $3,000+ (or higher for complex custom AI infrastructure). Final pricing and timelines depend on your tools and workflow scope.",
    pricingDrivers: [
      "Number of external tools and whether clean APIs/webhooks exist.",
      "AI evaluation, structured output validation, and human-in-the-loop review requirements.",
      "Data privacy constraints and whether self-hosted workers are required.",
      "Volume, concurrency, and alerting/observability depth.",
    ],
    timelineNotes:
      "A single focused workflow typically ships in 1 to 2 weeks. Multi-workflow operational suites typically take 2 to 4 weeks end to end.",
    workExamples: [
      {
        name: "CiteGPT",
        workSlug: "citegpt",
        label: "Internal Techbckp Product",
        summary:
          "Techbckp's own AI website Q&A platform — built to automatically index site pages and answer visitor questions with grounded context.",
        highlights: [
          "Automated content ingestion and retrieval-backed AI responses",
          "Live production embed active on www.techbckp.com",
        ],
      },
      {
        name: "Techbckp Free Tools",
        workSlug: "techbckp-free-tools",
        label: "Internal Techbckp Product",
        summary:
          "Includes our AI Automation ROI Calculator—helping operations leaders model hours saved, payback periods, and negative-ROI edge cases before building.",
        highlights: [
          "Transparent capacity-vs-cash ROI modeling with zero backend overhead",
          "Direct non-PII handoff into the Project Brief Builder",
        ],
      },
    ],
    relatedSlugs: ["saas-development", "mvp-development", "mobile-app-development"],
    relatedPostSlugs: [
      "how-to-calculate-ai-automation-roi",
      "how-much-does-ai-automation-cost-small-business",
      "automation-for-niche-businesses",
    ],
    faqs: [
      {
        q: "How much does AI workflow automation cost for a small business?",
        a: "Indicative starting scopes for single workflows begin around $500+, with typical multi-tool setups ranging from $500 to $3,000+ depending on API complexity and AI validation requirements. Exact pricing is confirmed after auditing your workflow.",
      },
      {
        q: "Do we have to pay for expensive Zapier or Make plans forever?",
        a: "Not necessarily. Where lightweight custom TypeScript webhooks or scheduled jobs are cheaper and more reliable than per-task no-code tiers, we build direct integrations you own on minimal hosting.",
      },
      {
        q: "How do you keep AI workflows accurate and safe?",
        a: "We use strict structured outputs, deterministic validation rules, clear confidence checks, and human-in-the-loop approvals for high-stakes actions like sending customer emails or modifying billing records.",
      },
      {
        q: "What about data privacy when using AI APIs?",
        a: "We minimize personal data sent to models, configure zero-data-retention API settings where available, and align workflow design with your business privacy obligations across the US, UK, and EU.",
      },
      {
        q: "Will our team be able to manage these automations after launch?",
        a: "Yes. We avoid overly complex black-box setups, provide clear failure notifications, and hand over concise documentation so your team knows exactly how every workflow operates.",
      },
    ],
    futureToolSlot: {
      eyebrow: "Free Interactive Tool",
      title: "Calculate your potential AI automation ROI",
      description:
        "Model your team's weekly manual hours, hourly labor cost, and operating fees to see estimated monthly capacity reclaimed and payback period.",
      href: "/tools/automation-roi-calculator",
      ctaLabel: "Open ROI Calculator",
    },
  },
  {
    slug: "saas-development",
    shortName: "SaaS Development",
    navLabel: "SaaS Development",
    pillar: "Grow",
    seoTitle: "Custom SaaS Development Services for Founders & B2B Teams",
    seoDescription:
      "Partner with Techbckp to architect, build, and scale custom SaaS applications. Multi-tenant architecture, Stripe subscriptions, dashboards, and cloud infrastructure engineered cleanly.",
    eyebrow: "Custom SaaS Development Services",
    headline: "Build a Scalable SaaS Product Architected for Recurring Revenue.",
    valueProposition:
      "We design and engineer B2B and B2C SaaS applications from database architecture and multi-tenant permissions to Stripe billing, onboarding, and cloud deployment.",
    contactServiceParam: "saas-development",
    primaryCtaLabel: "Discuss Your SaaS Product",
    secondaryCtaLabel: "Explore Our Process",
    secondaryCtaHref: "/process",
    quickFacts: {
      typicalTimeline: "6 – 12+ Weeks (scope-dependent)",
      startingBudget: "Indicative: Starting at $4,000+",
      engagementModel: "Scoped milestone delivery",
      regionsServed: "US, UK, Europe & Remote Worldwide",
    },
    whoWeHelpIntro:
      "Built for founders and domain experts turning industry expertise or validated prototypes into durable subscription software.",
    whoWeHelp: [
      {
        title: "SaaS Founders Moving From Prototype to Production",
        problem:
          "An early no-code prototype or hacked-together v1 proved demand, but now hits performance limits, billing bugs, and customer security questions.",
        outcome:
          "A clean, typed Next.js and PostgreSQL SaaS foundation with proper tenant isolation, automated testing, and reliable deployments.",
      },
      {
        title: "Agencies & Consultants Productizing Services",
        problem:
          "Your revenue is capped by billable hours even though clients keep asking for the same repeatable audits, dashboards, or tools.",
        outcome:
          "Turn your proven methodology into a self-serve or hybrid SaaS platform that generates recurring subscription revenue.",
      },
      {
        title: "B2B Teams Replacing Legacy Software",
        problem:
          "Off-the-shelf SaaS tools force awkward workarounds or charge steep per-seat fees without fitting your core operational model.",
        outcome:
          "Purpose-built cloud software tailored to your workflows, permissions, and reporting with complete source-code ownership.",
      },
    ],
    deliverablesIntro:
      "Complete SaaS foundations covering the hard product plumbing so you don't pay technical debt later.",
    deliverables: [
      {
        icon: "domain",
        title: "Multi-Tenant Data & Access Architecture",
        description:
          "Clean workspace/organization isolation, role-based access control (RBAC), team invitations, and secure session handling.",
      },
      {
        icon: "payments",
        title: "Subscription Billing & Plan Enforcement",
        description:
          "Stripe Checkout, Customer Portal, webhook synchronization, trials, upgrades/downgrades, and usage or seat limits.",
      },
      {
        icon: "dashboard",
        title: "Core Product UI & Customer Dashboards",
        description:
          "Fast, responsive application interfaces built in React, Next.js, and Tailwind CSS with dark/light theme support and clear UX.",
      },
      {
        icon: "webhook",
        title: "APIs, Webhooks & Third-Party Integrations",
        description:
          "Well-documented internal and external APIs, background job queues, transactional emails, and third-party SaaS connectors.",
      },
      {
        icon: "security",
        title: "Security, Testing & Observability",
        description:
          "Input validation, rate limiting, automated test suites on critical billing/auth paths, structured logs, and error tracking.",
      },
      {
        icon: "rocket_launch",
        title: "Production Cloud Infrastructure",
        description:
          "Managed PostgreSQL, automated backups, staging/production environments, and CI/CD pipelines on Vercel, DigitalOcean, or AWS.",
      },
    ],
    useCasesIntro:
      "SaaS business models and architectures we engineer.",
    useCases: [
      {
        title: "Vertical B2B SaaS Platforms",
        description:
          "Industry-specific operating systems for coaching, healthcare admin, logistics, agencies, or niche e-commerce teams.",
      },
      {
        title: "AI-Powered SaaS Products",
        description:
          "Subscription web applications with token/usage metering, document processing, workspace knowledge bases, and prompt guardrails.",
      },
      {
        title: "Analytics & Reporting Portals",
        description:
          "Multi-client dashboards aggregating external APIs, automated weekly reports, and white-label client views.",
      },
      {
        title: "Embeddable Micro-SaaS Widgets",
        description:
          "Lightweight script-embedded tools and hosted control panels that customers install on their own websites in minutes.",
      },
    ],
    processIntro:
      "Iterative engineering sprints with transparent architecture decisions and full codebase visibility.",
    processSteps: [
      {
        step: "01",
        title: "Architecture & Product Spec",
        duration: "Weeks 1 – 2",
        description:
          "Define tenant model, billing plans, core workflows, database schema, and milestone roadmap.",
      },
      {
        step: "02",
        title: "SaaS Core & Auth/Billing",
        duration: "Weeks 3 – 4",
        description:
          "Build workspaces, authentication, roles, Stripe subscription sync, and UI component foundations.",
      },
      {
        step: "03",
        title: "Product Features & Integrations",
        duration: "Weeks 5 – 10",
        description:
          "Deliver core product modules, dashboards, background jobs, and external integrations in weekly reviewable sprints.",
      },
      {
        step: "04",
        title: "Hardening, Launch & Scale Handoff",
        duration: "Weeks 11 – 12",
        description:
          "Security review, load and edge-case testing, production launch, documentation, and post-launch support.",
      },
    ],
    techStackIntro:
      "A cohesive, modern TypeScript stack that keeps shipping velocity high as your SaaS grows.",
    techStack: [
      { name: "Next.js & React", role: "Unified web application, SSR marketing & dashboard" },
      { name: "TypeScript", role: "End-to-end type safety across UI, API, and DB" },
      { name: "PostgreSQL", role: "ACID-compliant multi-tenant relational storage" },
      { name: "Stripe Billing", role: "Subscriptions, metering, invoices, and customer portal" },
      { name: "Docker & Nginx", role: "Portable containerized background workers and APIs" },
      { name: "Vercel & DigitalOcean", role: "Fast global edge delivery and predictable cloud costs" },
      { name: "OpenAI APIs", role: "AI product capabilities with usage metering" },
    ],
    pricingSummary:
      "Indicative starting scopes for production multi-tenant SaaS products begin around $4,000+ (building beyond our $2,000+ MVP Launch System) and scale with workspace permissions, billing rules, and third-party integrations. Final pricing and timelines depend on your documented project scope.",
    pricingDrivers: [
      "Multi-tenant complexity, workspace roles, SSO, or audit-logging requirements.",
      "Billing model — flat subscriptions vs seat-based or usage-metered pricing.",
      "Background processing, AI pipelines, or heavy third-party API synchronization.",
      "Data migration from legacy tools or existing prototypes.",
    ],
    timelineNotes:
      "An initial production SaaS v1 typically takes 6 to 10 weeks. Larger multi-module B2B platforms typically span 10 to 16 weeks delivered in staged releases.",
    workExamples: [
      {
        name: "CiteGPT",
        workSlug: "citegpt",
        label: "Internal Techbckp Product",
        summary:
          "A multi-site SaaS widget platform engineered by Techbckp — combining a hosted management backend, content ingestion, and an embeddable customer script.",
        highlights: [
          "Multi-project token isolation and live embed delivery",
          "Built, deployed, and dogfooded directly on Techbckp's own production site",
        ],
      },
      {
        name: "ResumeLoopAI",
        workSlug: "resumeloopai",
        label: "Internal Techbckp Product",
        summary:
          "An AI-enabled SaaS web & mobile product created by Techbckp demonstrating clean onboarding, structured AI workflows, and scalable architecture.",
        highlights: [
          "Type-safe web architecture designed for rapid feature iteration",
          "Schema-validated AI document analysis and job-search workflow tooling",
        ],
      },
    ],
    relatedSlugs: ["mvp-development", "ai-automation", "mobile-app-development"],
    relatedPostSlugs: [
      "how-much-does-it-cost-to-build-an-app-in-2027",
      "mvp-development-cost-guide-for-startup-founders",
      "30-day-mvp-development-system",
    ],
    faqs: [
      {
        q: "What is the difference between MVP development and full SaaS development?",
        a: "MVP development focuses on the leanest working version to validate market demand in 4 to 6 weeks. SaaS development goes deeper into multi-tenant workspaces, role permissions, Stripe subscription lifecycle handling, usage limits, and long-term operational scalability.",
      },
      {
        q: "Can you take over or rebuild an existing prototype or no-code app?",
        a: "Yes. We frequently help founders transition validated no-code or early prototype apps onto a maintainable Next.js, TypeScript, and PostgreSQL stack while preserving existing user data.",
      },
      {
        q: "How do you handle SaaS hosting costs and scalability?",
        a: "We architect for predictable unit economics from day one — using managed PostgreSQL, stateless web apps, and clean caching so you do not overpay for enterprise cloud sprawl before you have enterprise revenue.",
      },
      {
        q: "Do we get full ownership of the codebase and cloud accounts?",
        a: "Yes. All repositories, cloud infrastructure, Stripe accounts, and intellectual property belong 100% to your company.",
      },
      {
        q: "Do you offer ongoing engineering after our SaaS launches?",
        a: "Yes. After launch, you can either take the codebase completely in-house or continue with Techbckp on scoped feature sprints or a flexible maintenance engagement.",
      },
    ],
    futureToolSlot: {
      eyebrow: "Free Interactive Tool",
      title: "Estimate your custom SaaS build cost & timeline",
      description:
        "Select SaaS Platform in our free App Development Cost Calculator to model billing, admin dashboards, integrations, and AI capabilities.",
      href: "/tools/app-cost-calculator",
      ctaLabel: "Open Cost Calculator",
    },
  },
];

export function getAllServicePages(): ServicePageData[] {
  return SERVICE_PAGES;
}

export function getServicePageBySlug(slug: string): ServicePageData | null {
  const normalized = decodeURIComponent(String(slug || "")).trim().toLowerCase();
  return SERVICE_PAGES.find((page) => page.slug === normalized) ?? null;
}

export function getRelatedServicePages(slugs: string[]): ServicePageData[] {
  return slugs
    .map((slug) => SERVICE_PAGES.find((page) => page.slug === slug))
    .filter((page): page is ServicePageData => Boolean(page));
}

export function getServicePagesForBlogPost(category: string, slug: string): ServicePageData[] {
  const text = `${category} ${slug}`.toLowerCase();
  if (text.includes("automation")) {
    return getRelatedServicePages(["ai-automation", "saas-development"]);
  }
  if (
    text.includes("mobile") ||
    text.includes("flutter") ||
    text.includes("android") ||
    text.includes("build-an-app")
  ) {
    return getRelatedServicePages(["mobile-app-development", "mvp-development"]);
  }
  if (text.includes("content") || text.includes("saas")) {
    return getRelatedServicePages(["saas-development", "ai-automation"]);
  }
  return getRelatedServicePages(["mvp-development", "saas-development"]);
}

export const OVERVIEW_TO_SERVICE_SLUG: Record<string, string> = {
  "MVP Launch System": "/services/mvp-development",
  "Business Automation Setup": "/services/ai-automation",
  "Conversion Website Setup": "/services/saas-development",
  "Content Growth System": "/services/ai-automation",
};

