import type { Metadata } from "next";
import Link from "next/link";

import { CTASection } from "@/components/marketing/cta-section";
import { PageShell } from "@/components/marketing/page-shell";
import { JsonLd } from "@/components/seo/json-ld";
import { AppCostCalculatorClient } from "@/components/tools/app-cost-calculator-client";
import {
  buildBreadcrumbJsonLd,
  buildFaqJsonLd,
  buildPageMetadata,
  buildWebApplicationJsonLd,
} from "@/lib/seo";

export const metadata: Metadata = buildPageMetadata({
  title: "App Development Cost Calculator (Free Budget & Timeline Estimator)",
  description:
    "Estimate how much it costs to build a web app, MVP, mobile app, or SaaS product. Interactive USD budget breakdown, timeline range, and copyable scope summary — no signup required.",
  path: "/tools/app-cost-calculator",
});

const APP_CALC_FAQS = [
  {
    q: "How accurate is this app development cost calculator?",
    a: "It provides a realistic preliminary planning range based on common Techbckp delivery scopes (lean web MVPs starting around $2,000+ up to multi-platform apps and SaaS products). It is not a binding quotation — final pricing depends on detailed feature flows, integrations, and design depth.",
  },
  {
    q: "Why does the calculator show a price range instead of a single fixed number?",
    a: "Early software ideas naturally contain unknowns around edge cases, third-party APIs, and design polish. Showing a transparent low-to-high range (with a 1.45× discovery variance) gives founders a safer budget expectation than an artificially precise figure.",
  },
  {
    q: "What increases app development cost the most?",
    a: "Supporting multiple platforms simultaneously (web + iOS + Android), complex multi-role permissions, custom real-time features, and bespoke AI or third-party data pipelines have the largest impact on engineering effort.",
  },
  {
    q: "Can I reduce my initial budget by launching an MVP first?",
    a: "Yes. Starting with a focused web MVP covering one core user journey typically cuts initial build cost and time by 40% to 60% compared to building a full multi-platform product upfront.",
  },
  {
    q: "Do I need to enter my email to see my estimate?",
    a: "No. All calculations run instantly in your browser with no mandatory signup or paywall. You can copy your estimate or pre-fill our Project Brief Builder only if you decide to discuss your project with Techbckp.",
  },
];

const EXAMPLE_BUDGETS = [
  {
    title: "Lean Founder Web MVP",
    config: "Web App / MVP · Basic · Clean Component UI · Auth + Payments",
    budget: "$3,100 – $4,500",
    timeline: "5 – 7 weeks",
    notes: "Ideal for validating demand and collecting early customer revenue before investing in native mobile apps.",
  },
  {
    title: "B2B SaaS Platform v1",
    config: "SaaS Platform · Medium · Custom UX · Auth + Payments + Admin Dashboard + Integrations",
    budget: "$9,100 – $13,200",
    timeline: "11 – 16 weeks",
    notes: "Multi-tenant workspaces, Stripe subscription lifecycle, reporting dashboard, and external CRM/API sync.",
  },
  {
    title: "Cross-Platform Mobile App",
    config: "Mobile App · Flutter iOS & Android · Medium · Custom UX · Auth + Notifications + Testing",
    budget: "$9,000 – $13,100",
    timeline: "11 – 15 weeks",
    notes: "Single Flutter codebase targeting both iOS and Android alongside backend APIs and store submission prep.",
  },
];

export default function AppCostCalculatorPage() {
  return (
    <PageShell>
      <JsonLd
        data={buildWebApplicationJsonLd({
          name: "Techbckp App Development Cost Calculator",
          description:
            "Free interactive software cost estimator for web apps, MVPs, mobile apps, and SaaS products.",
          path: "/tools/app-cost-calculator",
        })}
      />
      <JsonLd data={buildFaqJsonLd(APP_CALC_FAQS)} />
      <JsonLd
        data={buildBreadcrumbJsonLd([
          { name: "Home", path: "/" },
          { name: "Free Tools", path: "/tools" },
          { name: "App Development Cost Calculator", path: "/tools/app-cost-calculator" },
        ])}
      />

      <section className="page-wrap py-12 md:py-16">
        <nav aria-label="Breadcrumb" className="mb-5 flex flex-wrap items-center gap-2 text-xs font-semibold uppercase tracking-wider text-tertiary">
          <Link href="/" className="hover:text-primary-container">Techbckp</Link>
          <span aria-hidden>/</span>
          <Link href="/tools" className="hover:text-primary-container">Free Tools</Link>
          <span aria-hidden>/</span>
          <span className="text-primary-container">App Cost Calculator</span>
        </nav>

        <div className="max-w-3xl">
          <h1 className="text-headline-xl text-on-background">
            App Development Cost Calculator
          </h1>
          <p className="mt-4 text-body-lg text-tertiary">
            Estimate a realistic USD budget range and delivery timeline for your MVP, web app, mobile app, or SaaS product. Instant browser calculation — no signup required.
          </p>
        </div>

        <div className="mt-10">
          <AppCostCalculatorClient />
        </div>
      </section>

      {/* Server-rendered educational content & methodology */}
      <section className="bg-surface-container-low py-section-gap">
        <div className="page-wrap grid grid-cols-1 gap-10 lg:grid-cols-2">
          <div>
            <h2 className="text-headline-lg text-on-background">How to use this calculator</h2>
            <ol className="mt-4 space-y-3 text-body-md text-tertiary">
              <li>
                <strong className="text-on-background">1. Pick your core product type:</strong> Start with Web App / MVP if you are validating an early idea, or select SaaS or Mobile if multi-tenancy or native store presence is essential for v1.
              </li>
              <li>
                <strong className="text-on-background">2. Match complexity to version one:</strong> Choose <em>Basic</em> for a tight single-workflow launch, <em>Medium</em> for multi-role apps, or <em>Advanced</em> for complex custom logic.
              </li>
              <li>
                <strong className="text-on-background">3. Select only launch-critical features:</strong> Toggle authentication, billing, dashboards, integrations, or AI capabilities to see how each addition affects both cost and timeline.
              </li>
              <li>
                <strong className="text-on-background">4. Copy or scope your estimate:</strong> Copy the plain-text scope summary for internal planning, or click <em>Discuss Your Project</em> to pre-fill our Project Brief Builder.
              </li>
            </ol>
          </div>

          <div>
            <h2 className="text-headline-lg text-on-background">Calculation methodology</h2>
            <p className="mt-4 text-body-md text-tertiary">
              This estimator uses a transparent additive model calibrated to Techbckp&apos;s published starting prices:
            </p>
            <ul className="mt-4 space-y-2.5 text-sm text-tertiary">
              <li>
                <strong className="text-on-background">Foundation + Design:</strong> Starts at $2,000 minimum for a lean web MVP with clean component UI, scaling for multi-tenant SaaS, Flutter mobile, or custom design systems.
              </li>
              <li>
                <strong className="text-on-background">Feature Modules:</strong> Each selected capability (auth, Stripe payments, dashboards, notifications, APIs, AI, real-time chat, automated testing) adds a realistic engineering increment.
              </li>
              <li>
                <strong className="text-on-background">Complexity &amp; Variance:</strong> Medium (1.35×) and Advanced (1.8×) multipliers account for cross-feature edge cases, while the upper bound applies a 1.45× discovery buffer.
              </li>
            </ul>
          </div>
        </div>
      </section>

      {/* Realistic Example Budgets */}
      <section className="page-wrap py-section-gap">
        <div className="mb-10 max-w-2xl">
          <h2 className="text-headline-lg text-on-background">Realistic Example Budgets</h2>
          <p className="mt-2 text-body-md text-tertiary">
            Three common starting configurations to benchmark your own estimate.
          </p>
        </div>
        <div className="grid grid-cols-1 gap-gutter md:grid-cols-3">
          {EXAMPLE_BUDGETS.map((ex) => (
            <article
              key={ex.title}
              className="ambient-shadow flex flex-col rounded-xl border border-outline-variant bg-surface-container-lowest p-6"
            >
              <h3 className="text-lg font-bold text-on-background">{ex.title}</h3>
              <p className="mt-2 text-xs font-medium text-tertiary">{ex.config}</p>
              <div className="mt-4 rounded-lg bg-surface-container-low p-3">
                <p className="text-lg font-extrabold text-primary-container">{ex.budget}</p>
                <p className="text-xs font-semibold text-on-surface-variant">Est. {ex.timeline}</p>
              </div>
              <p className="mt-4 text-sm text-tertiary">{ex.notes}</p>
            </article>
          ))}
        </div>
      </section>

      {/* Related Services */}
      <section className="bg-surface-container-low py-section-gap">
        <div className="page-wrap">
          <h2 className="text-headline-lg mb-6 text-on-background">Explore Related Engineering Services</h2>
          <div className="grid grid-cols-1 gap-gutter md:grid-cols-3">
            {[
              { href: "/services/mvp-development", title: "MVP Development Services", desc: "Launch a lean v1 web product in 4–6 weeks without hiring a full team." },
              { href: "/services/mobile-app-development", title: "Mobile App Development", desc: "Cross-platform Flutter and native Android apps backed by clean APIs." },
              { href: "/services/saas-development", title: "SaaS Development Services", desc: "Multi-tenant workspaces, Stripe billing, and scalable cloud architecture." },
            ].map((s) => (
              <Link
                key={s.href}
                href={s.href}
                className="group rounded-xl border border-outline-variant bg-surface-container-lowest p-6 transition-colors hover:border-primary-container"
              >
                <h3 className="text-base font-bold text-on-background group-hover:text-primary-container">{s.title}</h3>
                <p className="mt-2 text-sm text-tertiary">{s.desc}</p>
                <span className="mt-4 inline-block text-xs font-semibold text-primary-container">Learn more →</span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* FAQs */}
      <section className="page-wrap py-section-gap">
        <div className="mx-auto max-w-4xl">
          <h2 className="text-headline-lg mb-8 text-center text-on-background">Frequently Asked Questions</h2>
          <div className="space-y-4">
            {APP_CALC_FAQS.map((faq) => (
              <div
                key={faq.q}
                className="ambient-shadow rounded-xl border border-outline-variant bg-surface-container-lowest p-6"
              >
                <h3 className="text-lg font-bold text-on-background">{faq.q}</h3>
                <p className="mt-2 text-body-md text-tertiary">{faq.a}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <CTASection
        title="Ready to validate your estimate with an engineer?"
        body="Share your requirements and we'll review scope trade-offs, technical architecture, and realistic launch milestones."
        primaryLabel="Discuss Your Project"
        primaryHref="/contact?service=mvp-development&source=app_cost_calculator_footer"
        secondaryLabel="Try Automation ROI Calculator"
        secondaryHref="/tools/automation-roi-calculator"
      />
    </PageShell>
  );
}

