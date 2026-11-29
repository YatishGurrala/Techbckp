export type WorkScreenshot = {
  src: string;
  alt: string;
  caption: string;
};

export type WorkProject = {
  slug: "citegpt" | "resumeloopai" | "techbckp-free-tools";
  name: string;
  shortName: string;
  productOwnershipLabel: "Internal Techbckp Product";
  statusLabel: string;
  category: string;
  icon: string;
  seoTitle: string;
  seoDescription: string;
  tagline: string;
  overview: string;
  problem: string;
  solution: string;
  releasedFeatures: string[];
  plannedFeatures: string[];
  engineeringChallenges: Array<{ title: string; detail: string }>;
  techStack: Array<{ name: string; role: string }>;
  architectureLayers: Array<{ layer: string; summary: string }>;
  engineeringLessons: string[];
  screenshots?: WorkScreenshot[];
  liveUrl?: string;
  liveLabel?: string;
  liveIsExternal?: boolean;
  liveNote?: string;
  relatedServiceSlugs: string[];
  relatedToolHrefs: string[];
  relatedPostSlugs: string[];
  contactServiceParam: string;
  applicationCategory: string;
};

export const WORK_PROJECTS: WorkProject[] = [
  {
    slug: "citegpt",
    name: "CiteGPT",
    shortName: "CiteGPT",
    productOwnershipLabel: "Internal Techbckp Product",
    statusLabel: "Live Product",
    category: "AI SaaS & Business Automation",
    icon: "smart_toy",
    seoTitle: "CiteGPT — AI Website Assistant & RAG Product Showcase",
    seoDescription:
      "Inside CiteGPT, an internal Techbckp AI SaaS product demonstrating website crawling, knowledge ingestion, retrieval-augmented chat, and embeddable script widgets.",
    tagline:
      "Embeddable AI website assistant engineered for grounded Q&A, content ingestion, and lightweight customer support.",
    overview:
      "CiteGPT is an internal AI SaaS product built and operated by Techbckp. It lets website owners ingest their existing public pages and embed a lightweight conversational widget so visitors can ask questions grounded in real site content rather than generic LLM guesses.",
    problem:
      "Founders and service teams repeatedly answer the same pre-sales and documentation questions already written across their website pages. Off-the-shelf chatbots either rely on brittle decision trees or hallucinate answers that contradict published pricing and scope.",
    solution:
      "We engineered a multi-project RAG (Retrieval-Augmented Generation) pipeline paired with a single-script website widget. CiteGPT crawls and indexes designated site pages, isolates knowledge per project token, retrieves relevant passages at query time, and renders a non-blocking chat launcher directly inside the host website—including live on www.techbckp.com.",
    releasedFeatures: [
      "Automated website page crawling and text chunking for knowledge ingestion",
      "Retrieval-augmented conversational responses grounded in indexed page context",
      "Single-tag JavaScript embed widget (embed.js) isolated via per-project tokens",
      "Live production dogfooding active on Techbckp's own marketing website",
      "Lead capture and inquiry handoff workflows inside the chat surface",
    ],
    plannedFeatures: [
      "Expanded ingestion connectors for structured PDFs and external help-center docs",
      "Granular citation highlighting and self-serve conversation analytics dashboards",
      "Automated re-crawl scheduling and webhook notifications for captured inquiries",
    ],
    engineeringChallenges: [
      {
        title: "Non-Blocking Embed Delivery",
        detail:
          "Third-party chat scripts can easily slow down host websites or clash with host CSS. The embed loader is initialized asynchronously after page hydration so it does not degrade Core Web Vitals or inherit host typography/style collisions.",
      },
      {
        title: "Grounded Retrieval Over Hallucination",
        detail:
          "Service businesses cannot afford a chatbot inventing pricing or promises. Prompt orchestration and retrieval boundaries keep responses tied to indexed site passages and defer to human contact when information is missing.",
      },
      {
        title: "Multi-Project Tenant Isolation",
        detail:
          "Each embedded site connects using a scoped project token so crawled documents, widget configuration, and conversation sessions remain cleanly separated per tenant.",
      },
    ],
    techStack: [
      { name: "TypeScript & Node.js", role: "Backend ingestion, retrieval APIs, and widget loader" },
      { name: "Next.js & React", role: "Web application interface and management surfaces" },
      { name: "LLM & Embedding APIs", role: "Semantic indexing and grounded response generation" },
      { name: "PostgreSQL / Vector Storage", role: "Tenant metadata and indexed document chunks" },
      { name: "Docker & Cloud Hosting", role: "Containerized production runtime and TLS delivery" },
    ],
    architectureLayers: [
      {
        layer: "1. Crawler & Ingestion Pipeline",
        summary:
          "Fetches target website pages, strips navigation noise, splits clean text into chunks, and generates embeddings scoped to a project ID.",
      },
      {
        layer: "2. Retrieval & Prompt Guardrails",
        summary:
          "Matches visitor queries against the project's indexed passages and constrains LLM responses to retrieved context.",
      },
      {
        layer: "3. Embeddable Client Script",
        summary:
          "Single async script snippet attaches an isolated floating widget without breaking host layouts or blocking initial SSR paint.",
      },
    ],
    engineeringLessons: [
      "Clean HTML extraction matters more than switching to a larger LLM—removing navbars, footers, and boilerplate dramatically improves retrieval relevance.",
      "Dogfooding our own embed directly on www.techbckp.com immediately exposes UX friction, dark/light contrast issues, and latency regressions.",
      "Keeping widget integration down to a single script tag removes setup friction for non-technical website owners.",
    ],
    liveUrl: "https://citegpt.xyz",
    liveLabel: "Visit CiteGPT",
    liveIsExternal: true,
    liveNote: "Also live right now in the bottom-right corner of www.techbckp.com.",
    relatedServiceSlugs: ["ai-automation", "saas-development"],
    relatedToolHrefs: ["/tools/automation-roi-calculator", "/tools/app-cost-calculator"],
    relatedPostSlugs: [
      "how-much-does-ai-automation-cost-small-business",
      "how-to-calculate-ai-automation-roi",
    ],
    contactServiceParam: "ai-automation",
    applicationCategory: "BusinessApplication",
  },
  {
    slug: "resumeloopai",
    name: "ResumeLoopAI",
    shortName: "ResumeLoopAI",
    productOwnershipLabel: "Internal Techbckp Product",
    statusLabel: "Active Internal Product",
    category: "Web & Mobile Product Engineering",
    icon: "description",
    seoTitle: "ResumeLoopAI — AI SaaS & Cross-Platform Mobile Showcase",
    seoDescription:
      "Inside ResumeLoopAI, an internal Techbckp web and mobile engineering product focused on structured AI resume optimization, ATS feedback, and job application workflows.",
    tagline:
      "AI-assisted resume optimization, ATS feedback, cover letter drafting, and job-search workflow tooling engineered across web and mobile.",
    overview:
      "ResumeLoopAI is an internal product engineered by Techbckp to explore and validate real-world AI SaaS workflows, structured document processing, and cross-platform mobile product architecture.",
    problem:
      "Job seekers spend hours manually rewriting resumes and cover letters for each role while struggling to understand how applicant tracking systems (ATS) parse formatting, keywords, and experience summaries—often juggling disconnected documents and spreadsheets.",
    solution:
      "We designed a unified workflow that parses structured resume content against target job descriptions, surfaces actionable ATS alignment feedback, drafts tailored cover letters, and tracks application status—sharing core API contracts across web and cross-platform mobile clients.",
    releasedFeatures: [
      "Structured resume content ingestion and role-targeted optimization workflows",
      "ATS alignment analysis comparing resume sections against job descriptions",
      "AI-assisted tailored cover letter generation grounded in the user's real history",
      "Application tracking workspace for organizing active roles and tailored versions",
      "Shared API architecture designed to serve both web and cross-platform mobile clients",
    ],
    plannedFeatures: [
      "Public self-serve release packaging and expanded export templates",
      "Broader mobile offline-draft syncing and notification reminders",
      "Iterative prompt evaluation tooling for stricter factual preservation across edits",
    ],
    engineeringChallenges: [
      {
        title: "Preventing Fabricated Resume Claims",
        detail:
          "Unconstrained LLM rewriting can invent skills or job titles a candidate never held. Structured JSON schemas and strict system prompts constrain suggestions to reorganizing and clarifying existing experience rather than fabricating credentials.",
      },
      {
        title: "Document Parsing Reliability",
        detail:
          "Real-world resumes arrive in inconsistent multi-column PDFs and Word files. Separating text extraction, structured normalization, and downstream AI evaluation makes parsing bugs far easier to isolate and fix.",
      },
      {
        title: "Shared Backend for Web & Cross-Platform Mobile",
        detail:
          "Designing clean typed REST contracts upfront prevents duplicating business logic across web and Flutter mobile clients as features evolve.",
      },
    ],
    techStack: [
      { name: "Flutter & Dart", role: "Cross-platform mobile application architecture" },
      { name: "Next.js & TypeScript", role: "Web client and type-safe application layer" },
      { name: "Node.js APIs", role: "Document processing, AI orchestration, and job-tracking endpoints" },
      { name: "Structured LLM Workflows", role: "Schema-validated ATS analysis and cover letter drafting" },
      { name: "PostgreSQL", role: "User profiles, resume versions, and application state" },
    ],
    architectureLayers: [
      {
        layer: "1. Document Normalization Layer",
        summary:
          "Extracts raw text from uploaded resumes into structured sections (experience, skills, education) before any AI prompt runs.",
      },
      {
        layer: "2. Schema-Validated AI Evaluation",
        summary:
          "Compares normalized resume sections against target role criteria and outputs structured ATS suggestions and tailored drafts.",
      },
      {
        layer: "3. Multi-Client Application Surface",
        summary:
          "Consistent API layer serving both web workflows and cross-platform Flutter mobile screens from one backend.",
      },
    ],
    engineeringLessons: [
      "Always validate AI document workflows against deterministic schemas before rendering output in the UI.",
      "Separating extraction from generation cuts token usage and makes debugging edge-case PDFs straightforward.",
      "Building shared API contracts early keeps mobile and web feature parity manageable for small engineering teams.",
    ],
    liveNote:
      "Internal product under active development—public link and product screenshots will be published once the public release is finalized.",
    relatedServiceSlugs: ["mobile-app-development", "saas-development", "mvp-development"],
    relatedToolHrefs: ["/tools/app-cost-calculator"],
    relatedPostSlugs: [
      "how-much-does-it-cost-to-build-an-app-in-2027",
      "mvp-development-cost-guide-for-startup-founders",
    ],
    contactServiceParam: "mobile-app-development",
    applicationCategory: "ProductivityApplication",
  },
  {
    slug: "techbckp-free-tools",
    name: "Techbckp Free Tools",
    shortName: "Techbckp Free Tools",
    productOwnershipLabel: "Internal Techbckp Product",
    statusLabel: "Live on techbckp.com",
    category: "Interactive Applications & SEO Engineering",
    icon: "calculate",
    seoTitle: "Techbckp Free Tools — Interactive Calculators & Static SEO Showcase",
    seoDescription:
      "Inside Techbckp Free Tools, our internal engineering-as-marketing suite of zero-backend interactive calculators built with Next.js static generation, TypeScript, and Tailwind CSS.",
    tagline:
      "Zero-backend interactive planning calculators and static SEO architecture designed to attract and qualify software buyers.",
    overview:
      "Techbckp Free Tools is an internal engineering-as-marketing product hosted directly inside www.techbckp.com. Instead of adding separate SaaS tools, forms, or database backends, it delivers instant client-side calculators wrapped in statically prerendered SEO documentation and direct Project Brief Builder conversion flows.",
    problem:
      "Service websites often struggle to earn organic traffic because generic service pages alone rarely answer early-stage buyer questions around project budgets, timelines, or automation payback—while gated PDF calculators create friction and require backend maintenance.",
    solution:
      "We built a searchable /tools hub housing pure TypeScript calculation engines—starting with the App Development Cost Calculator and AI Automation ROI Calculator—paired with deterministic unit tests, transparent disclaimers, zero-PII URL pre-filling into /contact, and full static HTML prerendering.",
    releasedFeatures: [
      "Searchable and category-filterable Free Tools Hub (/tools) with zero unpublished placeholder links",
      "App Development Cost Calculator (/tools/app-cost-calculator) with live USD breakdown, exact dollar-for-dollar totals, and copyable scope summary",
      "AI Automation ROI Calculator (/tools/automation-roi-calculator) clearly separating Annual Net Operating Savings from Year-1 Net Benefit after setup, with honest zero/negative payback alerts",
      "Zero-PII query-parameter handoff pre-filling the /contact Project Brief Builder",
      "Static SSG generation, WebApplication/FAQPage/CollectionPage JSON-LD, light/dark themes, and opt-in non-PII GA4 tracking",
    ],
    plannedFeatures: [
      "Additional focused calculators (such as MVP Feature Planner and SaaS Cost Estimator) prioritized based on Search Console demand",
      "Expanded supporting SEO guides cross-linked into each calculator",
    ],
    engineeringChallenges: [
      {
        title: "Zero Backend, Zero Database, Zero Runtime Cost",
        detail:
          "Keeping every calculator 100% client-side with pure TypeScript math eliminates API latency, server maintenance, auth friction, and monthly infrastructure overhead while preserving instant interactivity.",
      },
      {
        title: "Mathematical Precision & Honest Edge Cases",
        detail:
          "Naive calculators round totals inconsistently or show misleading 'Immediate' payback when savings are negative. Pure calculation modules covered by Vitest unit tests guarantee breakdown totals match exact sums and handle zero/negative scenarios honestly.",
      },
      {
        title: "Privacy-First Conversion Handoff",
        detail:
          "Passing calculator scope into /contact without storing data on a server requires strict URL hygiene—only non-PII scope tokens (service, budget, timeline, estimate, source) are passed, and anything resembling an email address is stripped automatically.",
      },
    ],
    techStack: [
      { name: "Next.js 16 (App Router)", role: "Static site generation (SSG) and metadata/sitemap APIs" },
      { name: "React 19 & TypeScript", role: "Pure calculation engines and instant interactive controls" },
      { name: "Tailwind CSS v4", role: "Responsive mobile-first UI and light/dark theme tokens" },
      { name: "Vitest", role: "Deterministic unit tests for pricing, ROI edge cases, and SEO invariants" },
      { name: "Vercel Edge Delivery", role: "Global prerendered HTML delivery with preview indexing protection" },
    ],
    architectureLayers: [
      {
        layer: "1. Pure Domain Calculation Engines",
        summary:
          "Framework-free TypeScript modules (app-cost-calculator.ts and automation-roi-calculator.ts) validated by deterministic unit tests.",
      },
      {
        layer: "2. Static SEO Shell + Interactive Client Islands",
        summary:
          "Server-rendered methodology, worked examples, FAQs, and JSON-LD paired with lightweight client calculator components.",
      },
      {
        layer: "3. Stateless Conversion Flow",
        summary:
          "Copyable scope summaries and non-PII query links pre-fill the browser-only Project Brief Builder for direct email or Calendly booking.",
      },
    ],
    engineeringLessons: [
      "Removing unnecessary backends and CMS dependencies cuts build times, maintenance burden, and failure modes dramatically.",
      "Separating pure calculation logic from React components makes edge-case testing fast and keeps blog worked examples synchronized with live tool outputs.",
      "Honest caveats (illustrative ranges, capacity vs. cash savings, negative-ROI warnings) build more credibility with founders than inflated marketing numbers.",
    ],
    liveUrl: "/tools",
    liveLabel: "Explore Free Tools Live",
    liveIsExternal: false,
    liveNote: "Try both live calculators immediately—no signup required.",
    relatedServiceSlugs: ["mvp-development", "saas-development", "ai-automation"],
    relatedToolHrefs: ["/tools/app-cost-calculator", "/tools/automation-roi-calculator"],
    relatedPostSlugs: [
      "how-much-does-it-cost-to-build-an-app-in-2027",
      "how-to-calculate-ai-automation-roi",
    ],
    contactServiceParam: "mvp-development",
    applicationCategory: "WebApplication",
  },
];

export function getAllWorkProjects(): WorkProject[] {
  return WORK_PROJECTS;
}

export function getWorkProjectBySlug(slug: string): WorkProject | null {
  const normalized = decodeURIComponent(String(slug || "")).trim().toLowerCase();
  return WORK_PROJECTS.find((item) => item.slug === normalized) ?? null;
}
