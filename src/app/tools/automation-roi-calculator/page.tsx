import type { Metadata } from "next";
import Link from "next/link";

import { CTASection } from "@/components/marketing/cta-section";
import { PageShell } from "@/components/marketing/page-shell";
import { JsonLd } from "@/components/seo/json-ld";
import { AutomationRoiCalculatorClient } from "@/components/tools/automation-roi-calculator-client";
import {
  buildBreadcrumbJsonLd,
  buildFaqJsonLd,
  buildPageMetadata,
  buildWebApplicationJsonLd,
} from "@/lib/seo";

export const metadata: Metadata = buildPageMetadata({
  title: "AI Automation ROI Calculator (Free Time & Cost Savings Estimator)",
  description:
    "Calculate monthly hours saved, net savings, payback period, and first-year ROI from automating repetitive business workflows with AI — free, instant, no signup required.",
  path: "/tools/automation-roi-calculator",
});

const ROI_CALC_FAQS = [
  {
    q: "How are monthly hours and savings calculated?",
    a: "We multiply employees × weekly hours × 4.333 weeks/month to get total monthly manual hours, then apply your estimated automation coverage percentage. Gross savings equal hours saved × average hourly labor cost; net monthly savings subtract recurring API, hosting, or automation tool costs.",
  },
  {
    q: "What is the difference between capacity savings and guaranteed cash savings?",
    a: "Automating 50 hours per month frees up existing team capacity valued at your hourly labor rate, rather than immediately removing payroll cash. Real financial return depends on redirecting those hours toward billable client work, faster sales follow-ups, or avoiding new hires as volume grows.",
  },
  {
    q: "What percentage of a repetitive workflow can realistically be automated?",
    a: "Most operational workflows (lead routing, onboarding, invoice extraction, reporting) realistically automate 60% to 85% of manual steps, keeping human review on exceptions and high-stakes decisions rather than chasing a fragile 100%.",
  },
  {
    q: "When is automation NOT worth building?",
    a: "If net monthly savings are negative or payback stretches beyond 12–18 months, the process is usually too low-volume or unstable to automate yet. Simplify the manual process first before writing code.",
  },
  {
    q: "What ongoing monthly operating costs should I include?",
    a: "Include estimated LLM/OpenAI API usage, cloud worker hosting (often $10–$50/mo for lightweight TypeScript workers), or third-party integration subscriptions. Custom code workflows often avoid steep per-task no-code bills.",
  },
];

const WORKED_EXAMPLES = [
  {
    title: "Agency Lead Intake & Onboarding",
    inputs: "2 team members · 5 hrs/wk · $45/hr · 75% automated · $1,500 setup · $40/mo ops",
    result: "32.5 hrs/mo saved · $1,423/mo net · ~1.1 mo payback",
    notes: "Automates CRM enrichment, proposal folder creation, Slack notifications, and Stripe invoicing.",
  },
  {
    title: "Invoice & Document Data Entry",
    inputs: "4 ops staff · 6 hrs/wk · $30/hr · 70% automated · $2,500 setup · $120/mo ops",
    result: "72.8 hrs/mo saved · $2,064/mo net · ~1.2 mo payback",
    notes: "Uses schema-validated LLM extraction with a quick human exception-review queue.",
  },
  {
    title: "Low-Volume Edge Case (Not Worth Automating Yet)",
    inputs: "1 person · 1 hr/wk · $25/hr · 50% automated · $2,000 setup · $150/mo ops",
    result: "2.2 hrs/mo saved · -$95/mo net · Payback not achieved",
    notes: "Honest negative-ROI example where manual execution remains cheaper than operating an automated pipeline.",
  },
];

export default function AutomationRoiCalculatorPage() {
  return (
    <PageShell>
      <JsonLd
        data={buildWebApplicationJsonLd({
          name: "Techbckp AI Automation ROI Calculator",
          description:
            "Free interactive calculator to estimate hours saved, payback period, and first-year ROI for business workflow automation.",
          path: "/tools/automation-roi-calculator",
        })}
      />
      <JsonLd data={buildFaqJsonLd(ROI_CALC_FAQS)} />
      <JsonLd
        data={buildBreadcrumbJsonLd([
          { name: "Home", path: "/" },
          { name: "Free Tools", path: "/tools" },
          { name: "AI Automation ROI Calculator", path: "/tools/automation-roi-calculator" },
        ])}
      />

      <section className="page-wrap py-12 md:py-16">
        <nav aria-label="Breadcrumb" className="mb-5 flex flex-wrap items-center gap-2 text-xs font-semibold uppercase tracking-wider text-tertiary">
          <Link href="/" className="hover:text-primary-container">Techbckp</Link>
          <span aria-hidden>/</span>
          <Link href="/tools" className="hover:text-primary-container">Free Tools</Link>
          <span aria-hidden>/</span>
          <span className="text-primary-container">AI Automation ROI Calculator</span>
        </nav>

        <div className="max-w-3xl">
          <h1 className="text-headline-xl text-on-background">
            AI Automation ROI Calculator
          </h1>
          <p className="mt-4 text-body-lg text-tertiary">
            Model potential time reclaimed, net monthly savings, payback period, and first-year ROI before investing in workflow automation.
          </p>
        </div>

        <div className="mt-10">
          <AutomationRoiCalculatorClient />
        </div>
      </section>

      {/* Server-rendered methodology & instructions */}
      <section className="bg-surface-container-low py-section-gap">
        <div className="page-wrap grid grid-cols-1 gap-10 lg:grid-cols-2">
          <div>
            <h2 className="text-headline-lg text-on-background">How to get a realistic estimate</h2>
            <ol className="mt-4 space-y-3 text-body-md text-tertiary">
              <li>
                <strong className="text-on-background">1. Focus on one concrete workflow:</strong> Model a specific recurring process (e.g., weekly reporting, lead triage, or client onboarding) rather than guessing across the whole company.
              </li>
              <li>
                <strong className="text-on-background">2. Use conservative automation coverage:</strong> 60%–80% is realistic for workflows with human-in-the-loop review on edge cases.
              </li>
              <li>
                <strong className="text-on-background">3. Include realistic operating costs:</strong> Factor in monthly LLM API spend, hosting, or connector subscriptions so net savings stay honest.
              </li>
              <li>
                <strong className="text-on-background">4. Check payback period first:</strong> Strong SMB automation projects typically recover setup cost within 1 to 4 months of reclaimed team capacity.
              </li>
            </ol>
          </div>

          <div>
            <h2 className="text-headline-lg text-on-background">Formulas &amp; assumptions</h2>
            <ul className="mt-4 space-y-2.5 text-sm text-tertiary">
              <li>
                <strong className="text-on-background">Hours saved / month:</strong>{" "}
                <code className="rounded bg-surface-container px-1.5 py-0.5 text-xs text-on-background">
                  Employees × Weekly Hours × (52 ÷ 12) × Automation %
                </code>
              </li>
              <li>
                <strong className="text-on-background">Gross monthly savings:</strong>{" "}
                <code className="rounded bg-surface-container px-1.5 py-0.5 text-xs text-on-background">
                  Hours Saved × Hourly Labor Cost
                </code>{" "}
                (capacity value)
              </li>
              <li>
                <strong className="text-on-background">Net monthly operating savings:</strong>{" "}
                <code className="rounded bg-surface-container px-1.5 py-0.5 text-xs text-on-background">
                  Gross Monthly Savings − Monthly Operating Cost
                </code>
              </li>
              <li>
                <strong className="text-on-background">Annual net operating savings:</strong>{" "}
                <code className="rounded bg-surface-container px-1.5 py-0.5 text-xs text-on-background">
                  Net Monthly Operating Savings × 12
                </code>{" "}
                (before one-time setup)
              </li>
              <li>
                <strong className="text-on-background">First-year net benefit (after setup):</strong>{" "}
                <code className="rounded bg-surface-container px-1.5 py-0.5 text-xs text-on-background">
                  Annual Net Operating Savings − Implementation Cost
                </code>
              </li>
              <li>
                <strong className="text-on-background">Payback period:</strong>{" "}
                <code className="rounded bg-surface-container px-1.5 py-0.5 text-xs text-on-background">
                  Implementation Cost ÷ Net Monthly Operating Savings
                </code>{" "}
                (not achieved if net monthly savings ≤ $0)
              </li>
              <li>
                <strong className="text-on-background">First-year ROI:</strong>{" "}
                <code className="rounded bg-surface-container px-1.5 py-0.5 text-xs text-on-background">
                  First-Year Net Benefit ÷ (Setup Cost + 12 × Monthly Operating Cost)
                </code>
              </li>
            </ul>
          </div>
        </div>
      </section>

      {/* Worked Examples */}
      <section className="page-wrap py-section-gap">
        <div className="mb-10 max-w-2xl">
          <h2 className="text-headline-lg text-on-background">Worked Automation Examples</h2>
          <p className="mt-2 text-body-md text-tertiary">
            Including both high-ROI workflows and a scenario where automation is not justified.
          </p>
        </div>
        <div className="grid grid-cols-1 gap-gutter md:grid-cols-3">
          {WORKED_EXAMPLES.map((ex) => (
            <article
              key={ex.title}
              className="ambient-shadow flex flex-col rounded-xl border border-outline-variant bg-surface-container-lowest p-6"
            >
              <h3 className="text-lg font-bold text-on-background">{ex.title}</h3>
              <p className="mt-2 text-xs text-tertiary">{ex.inputs}</p>
              <div className="mt-4 rounded-lg bg-surface-container-low p-3 text-xs font-bold text-primary-container">
                {ex.result}
              </div>
              <p className="mt-4 text-sm text-tertiary">{ex.notes}</p>
            </article>
          ))}
        </div>
      </section>

      {/* FAQs */}
      <section className="bg-surface-container-low py-section-gap">
        <div className="mx-auto max-w-4xl px-6 lg:px-8">
          <h2 className="text-headline-lg mb-8 text-center text-on-background">Frequently Asked Questions</h2>
          <div className="space-y-4">
            {ROI_CALC_FAQS.map((faq) => (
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
        title="Want to audit which workflows save the most time?"
        body="Explore our AI Automation Services or share your current bottleneck and we'll help you scope a reliable first workflow."
        primaryLabel="Explore AI Automation Services"
        primaryHref="/services/ai-automation"
        secondaryLabel="Try App Cost Calculator"
        secondaryHref="/tools/app-cost-calculator"
      />
    </PageShell>
  );
}

