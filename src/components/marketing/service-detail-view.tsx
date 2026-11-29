import Link from "next/link";

import { TrackedLink } from "@/components/analytics/tracked-link";
import { CTASection } from "@/components/marketing/cta-section";
import type { BlogMeta } from "@/lib/blog";
import { getContactEmail } from "@/lib/seo";
import type { ServicePageData } from "@/lib/service-pages";
import { externalLinks } from "@/lib/site-data";

type ServiceDetailViewProps = {
  service: ServicePageData;
  relatedServices: ServicePageData[];
  relatedPosts: BlogMeta[];
};

export function ServiceDetailView({
  service,
  relatedServices,
  relatedPosts,
}: ServiceDetailViewProps) {
  const contactHref = `/contact?service=${encodeURIComponent(service.contactServiceParam)}&source=service_${service.slug}`;
  const contactEmail = getContactEmail();

  return (
    <>
      {/* Hero */}
      <section className="page-wrap py-14 md:py-20">
        <nav aria-label="Breadcrumb" className="mb-6 flex flex-wrap items-center gap-2 text-xs font-semibold uppercase tracking-wider text-tertiary">
          <Link href="/" className="transition-colors hover:text-primary-container">
            Techbckp
          </Link>
          <span aria-hidden>/</span>
          <Link href="/services" className="transition-colors hover:text-primary-container">
            Services
          </Link>
          <span aria-hidden>/</span>
          <span className="text-primary-container">{service.shortName}</span>
        </nav>

        <div className="max-w-4xl">
          <span className="mb-4 inline-flex items-center gap-2 rounded-full bg-primary-fixed px-3.5 py-1 text-xs font-semibold uppercase tracking-wider text-on-primary-fixed-variant">
            {service.pillar} · {service.eyebrow}
          </span>
          <h1 className="text-headline-xl text-on-background md:text-[54px] md:leading-[62px]">
            {service.headline}
          </h1>
          <p className="mt-6 max-w-2xl text-body-lg text-tertiary">
            {service.valueProposition}
          </p>

          <div className="mt-8 flex flex-wrap gap-4">
            <TrackedLink
              href={contactHref}
              eventName="cta_click"
              eventParams={{ location: `service_hero_${service.slug}`, service: service.shortName }}
              className="rounded-lg bg-primary-container px-8 py-4 text-label-bold text-on-primary-container shadow transition-all hover:opacity-90 active:scale-95"
            >
              {service.primaryCtaLabel}
            </TrackedLink>
            <TrackedLink
              href={externalLinks.calendly}
              external
              target="_blank"
              rel="noreferrer"
              eventName="booking_click"
              eventParams={{ location: `service_hero_${service.slug}`, service: service.shortName }}
              className="rounded-lg border border-on-background bg-surface-container-lowest px-8 py-4 text-label-bold text-on-background transition-all hover:bg-surface-container"
            >
              Book a Strategy Call
            </TrackedLink>
            <Link
              href={service.secondaryCtaHref}
              className="inline-flex items-center px-3 py-4 text-label-bold text-tertiary transition-colors hover:text-on-background"
            >
              {service.secondaryCtaLabel} →
            </Link>
          </div>
        </div>

        {/* Quick facts */}
        <div className="mt-12 grid grid-cols-1 gap-4 rounded-xl border border-outline-variant bg-surface-container-low p-6 sm:grid-cols-2 lg:grid-cols-4">
          <div>
            <p className="text-xs font-semibold uppercase tracking-wider text-tertiary">Typical Timeline</p>
            <p className="mt-1 text-base font-bold text-on-background">{service.quickFacts.typicalTimeline}</p>
          </div>
          <div>
            <p className="text-xs font-semibold uppercase tracking-wider text-tertiary">Starting Scope</p>
            <p className="mt-1 text-base font-bold text-on-background">{service.quickFacts.startingBudget}</p>
          </div>
          <div>
            <p className="text-xs font-semibold uppercase tracking-wider text-tertiary">Delivery Model</p>
            <p className="mt-1 text-base font-bold text-on-background">{service.quickFacts.engagementModel}</p>
          </div>
          <div>
            <p className="text-xs font-semibold uppercase tracking-wider text-tertiary">Clients Served</p>
            <p className="mt-1 text-base font-bold text-on-background">{service.quickFacts.regionsServed}</p>
          </div>
        </div>
      </section>

      {/* Who we help */}
      <section className="bg-surface-container-low py-section-gap">
        <div className="page-wrap">
          <div className="mb-12 max-w-2xl">
            <p className="mb-2 text-xs font-semibold uppercase tracking-widest text-primary-container">Who We Help</p>
            <h2 className="text-headline-lg text-on-background">Built for teams ready to ship</h2>
            <p className="mt-3 text-body-md text-tertiary">{service.whoWeHelpIntro}</p>
          </div>
          <div className="grid grid-cols-1 gap-gutter md:grid-cols-3">
            {service.whoWeHelp.map((item) => (
              <article
                key={item.title}
                className="ambient-shadow flex flex-col rounded-xl border border-outline-variant bg-surface-container-lowest p-stack-lg"
              >
                <h3 className="text-headline-md mb-4 text-xl text-on-background">{item.title}</h3>
                <p className="mb-4 text-sm text-tertiary">
                  <span className="font-semibold text-on-background">Challenge: </span>
                  {item.problem}
                </p>
                <p className="mt-auto border-t border-outline-variant pt-4 text-sm text-on-surface-variant">
                  <span className="font-semibold text-primary">Outcome: </span>
                  {item.outcome}
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Deliverables */}
      <section className="page-wrap py-section-gap">
        <div className="mb-12 max-w-2xl">
          <p className="mb-2 text-xs font-semibold uppercase tracking-widest text-primary-container">What We Deliver</p>
          <h2 className="text-headline-lg text-on-background">End-to-end engineering deliverables</h2>
          <p className="mt-3 text-body-md text-tertiary">{service.deliverablesIntro}</p>
        </div>
        <div className="grid grid-cols-1 gap-gutter md:grid-cols-2 lg:grid-cols-3">
          {service.deliverables.map((item) => (
            <div
              key={item.title}
              className="ambient-shadow rounded-xl border border-outline-variant bg-surface-container-lowest p-stack-lg"
            >
              <span className="material-symbols-outlined mb-4 text-primary-container" style={{ fontSize: 30 }} aria-hidden>
                {item.icon}
              </span>
              <h3 className="text-headline-md mb-2 text-lg text-on-background">{item.title}</h3>
              <p className="text-sm leading-relaxed text-tertiary">{item.description}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Use Cases */}
      <section className="bg-surface-container-low py-section-gap">
        <div className="page-wrap">
          <div className="mb-12 max-w-2xl">
            <p className="mb-2 text-xs font-semibold uppercase tracking-widest text-primary-container">Common Use Cases</p>
            <h2 className="text-headline-lg text-on-background">Where this service creates the most leverage</h2>
            <p className="mt-3 text-body-md text-tertiary">{service.useCasesIntro}</p>
          </div>
          <div className="grid grid-cols-1 gap-gutter md:grid-cols-2">
            {service.useCases.map((uc) => (
              <div
                key={uc.title}
                className="rounded-xl border border-outline-variant bg-surface-container-lowest p-stack-lg"
              >
                <h3 className="text-headline-md mb-2 text-lg text-on-background">{uc.title}</h3>
                <p className="text-body-md text-tertiary">{uc.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Process */}
      <section className="page-wrap py-section-gap">
        <div className="mb-12 max-w-2xl">
          <p className="mb-2 text-xs font-semibold uppercase tracking-widest text-primary-container">Engineering Process</p>
          <h2 className="text-headline-lg text-on-background">How we take you from brief to production</h2>
          <p className="mt-3 text-body-md text-tertiary">{service.processIntro}</p>
        </div>
        <div className="grid grid-cols-1 gap-gutter md:grid-cols-2 lg:grid-cols-4">
          {service.processSteps.map((ps) => (
            <div
              key={ps.step}
              className="flex flex-col rounded-xl border border-outline-variant bg-surface-container-lowest p-stack-lg"
            >
              <div className="mb-4 flex items-center justify-between">
                <span className="text-2xl font-extrabold text-primary-container">{ps.step}</span>
                <span className="rounded-full bg-surface-container px-3 py-1 text-xs font-semibold text-on-surface-variant">
                  {ps.duration}
                </span>
              </div>
              <h3 className="text-headline-md mb-2 text-lg text-on-background">{ps.title}</h3>
              <p className="text-sm leading-relaxed text-tertiary">{ps.description}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Tech Stack + Pricing & Timelines */}
      <section className="bg-surface-container-low py-section-gap">
        <div className="page-wrap grid grid-cols-1 gap-10 lg:grid-cols-12">
          <div className="lg:col-span-6">
            <p className="mb-2 text-xs font-semibold uppercase tracking-widest text-primary-container">Technology Stack</p>
            <h2 className="text-headline-lg text-on-background">Proven tools built for maintainability</h2>
            <p className="mt-3 text-body-md text-tertiary">{service.techStackIntro}</p>
            <div className="mt-6 grid grid-cols-1 gap-3 sm:grid-cols-2">
              {service.techStack.map((tech) => (
                <div
                  key={tech.name}
                  className="rounded-lg border border-outline-variant bg-surface-container-lowest p-4"
                >
                  <p className="text-sm font-bold text-on-background">{tech.name}</p>
                  <p className="mt-1 text-xs text-tertiary">{tech.role}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="lg:col-span-6">
            <div className="ambient-shadow h-full rounded-xl border border-outline-variant bg-surface-container-lowest p-stack-lg">
              <p className="mb-2 text-xs font-semibold uppercase tracking-widest text-primary-container">
                Pricing &amp; Timelines
              </p>
              <h2 className="text-headline-lg text-on-background">Transparent scope considerations</h2>
              <p className="mt-3 text-body-md text-tertiary">{service.pricingSummary}</p>

              <h3 className="mt-6 text-sm font-bold uppercase tracking-wider text-on-background">
                What shapes your project budget
              </h3>
              <ul className="mt-3 space-y-2.5">
                {service.pricingDrivers.map((driver) => (
                  <li key={driver} className="flex items-start gap-2.5 text-sm text-tertiary">
                    <span className="material-symbols-outlined mt-0.5 text-primary-container" style={{ fontSize: 18 }} aria-hidden>
                      check_circle
                    </span>
                    <span>{driver}</span>
                  </li>
                ))}
              </ul>

              <p className="mt-6 rounded-lg bg-surface-container-low p-4 text-sm text-on-surface-variant">
                <span className="font-semibold text-on-background">Timeline &amp; scope note: </span>
                {service.timelineNotes} All starting prices and timelines shown are indicative planning ranges — final pricing and schedules are confirmed in writing after discovery and depend on your project scope.
              </p>

              <div className="mt-6 flex flex-wrap items-center gap-3">
                <TrackedLink
                  href={contactHref}
                  eventName="cta_click"
                  eventParams={{ location: `service_pricing_${service.slug}`, service: service.shortName }}
                  className="rounded-lg bg-primary-container px-6 py-3 text-label-bold text-on-primary-container transition-all hover:opacity-90"
                >
                  Build a Project Brief
                </TrackedLink>
                <TrackedLink
                  href={`mailto:${contactEmail}?subject=${encodeURIComponent(`${service.shortName} Inquiry`)}`}
                  external
                  eventName="email_click"
                  eventParams={{ location: `service_pricing_${service.slug}`, service: service.shortName }}
                  className="text-sm font-semibold text-on-background underline"
                >
                  Email {contactEmail}
                </TrackedLink>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Optional Phase 3 Free Tool Slot (renders only when a live tool is attached) */}
      {service.futureToolSlot ? (
        <section className="page-wrap pt-section-gap">
          <div className="flex flex-col items-start justify-between gap-6 rounded-xl border border-primary-container/40 bg-primary-fixed/25 p-stack-lg md:flex-row md:items-center">
            <div className="max-w-2xl">
              <p className="mb-1 text-xs font-semibold uppercase tracking-widest text-primary">
                {service.futureToolSlot.eyebrow}
              </p>
              <h2 className="text-headline-md text-on-background">{service.futureToolSlot.title}</h2>
              <p className="mt-2 text-body-md text-tertiary">{service.futureToolSlot.description}</p>
            </div>
            <TrackedLink
              href={service.futureToolSlot.href}
              eventName="cta_click"
              eventParams={{ location: `service_tool_slot_${service.slug}`, service: service.shortName }}
              className="whitespace-nowrap rounded-lg bg-primary-container px-6 py-3 text-label-bold text-on-primary-container transition-opacity hover:opacity-90"
            >
              {service.futureToolSlot.ctaLabel}
            </TrackedLink>
          </div>
        </section>
      ) : null}

      {/* Engineering Proof / Internal Products */}
      <section className="page-wrap py-section-gap">
        <div className="mb-10 flex flex-wrap items-end justify-between gap-4">
          <div className="max-w-2xl">
            <p className="mb-2 text-xs font-semibold uppercase tracking-widest text-primary-container">Our Work</p>
            <h2 className="text-headline-lg text-on-background">Product engineering built by Techbckp</h2>
            <p className="mt-3 text-body-md text-tertiary">
              Alongside client engagements, we build and operate our own software products — keeping our engineering standards sharp in real production environments.
            </p>
          </div>
          <Link href="/work" className="text-sm font-semibold text-primary-container hover:underline">
            Explore all work →
          </Link>
        </div>
        <div className="grid grid-cols-1 gap-gutter md:grid-cols-2">
          {service.workExamples.map((work) => (
            <article
              key={work.name}
              className="ambient-shadow flex flex-col justify-between rounded-xl border border-outline-variant bg-surface-container-lowest p-stack-lg transition-colors hover:border-primary-container"
            >
              <div>
                <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
                  <h3 className="text-headline-md text-on-background">{work.name}</h3>
                  <span className="rounded-full bg-surface-container px-3 py-1 text-xs font-semibold text-on-surface-variant">
                    {work.label}
                  </span>
                </div>
                <p className="text-body-md text-tertiary">{work.summary}</p>
                <ul className="mt-4 space-y-2">
                  {work.highlights.map((h) => (
                    <li key={h} className="flex items-start gap-2 text-sm text-on-surface-variant">
                      <span className="material-symbols-outlined mt-0.5 text-primary" style={{ fontSize: 18 }} aria-hidden>
                        check_circle
                      </span>
                      <span>{h}</span>
                    </li>
                  ))}
                </ul>
              </div>
              <div className="mt-6 border-t border-outline-variant pt-4">
                <Link
                  href={`/work/${work.workSlug}`}
                  className="inline-flex items-center gap-1 text-sm font-semibold text-primary-container hover:underline"
                >
                  Inspect {work.name} Showcase
                  <span className="material-symbols-outlined" style={{ fontSize: 16 }} aria-hidden>
                    arrow_forward
                  </span>
                </Link>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* FAQs */}
      <section className="bg-surface-container-low py-section-gap">
        <div className="mx-auto max-w-4xl px-6 lg:px-8">
          <div className="mb-10 text-center">
            <p className="mb-2 text-xs font-semibold uppercase tracking-widest text-primary-container">FAQ</p>
            <h2 className="text-headline-lg text-on-background">Frequently asked questions</h2>
          </div>
          <div className="space-y-4">
            {service.faqs.map((faq) => (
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

      {/* Related Services & Guides */}
      <section className="page-wrap py-section-gap">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-2">
          <div>
            <h2 className="text-headline-md mb-4 text-on-background">Related Services</h2>
            <div className="space-y-3">
              {relatedServices.map((rel) => (
                <Link
                  key={rel.slug}
                  href={`/services/${rel.slug}`}
                  className="group flex items-center justify-between rounded-xl border border-outline-variant bg-surface-container-lowest p-5 transition-colors hover:border-primary-container"
                >
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-wider text-primary-container">
                      {rel.pillar}
                    </p>
                    <h3 className="mt-1 text-base font-bold text-on-background transition-colors group-hover:text-primary-container">
                      {rel.shortName}
                    </h3>
                    <p className="mt-1 text-sm text-tertiary">{rel.quickFacts.typicalTimeline}</p>
                  </div>
                  <span className="material-symbols-outlined text-tertiary transition-transform group-hover:translate-x-1 group-hover:text-primary-container" aria-hidden>
                    arrow_forward
                  </span>
                </Link>
              ))}
            </div>
          </div>

          {relatedPosts.length > 0 ? (
            <div>
              <div className="mb-4 flex items-center justify-between">
                <h2 className="text-headline-md text-on-background">Related Reading</h2>
                <Link href="/blog" className="text-sm font-semibold text-primary-container hover:underline">
                  All articles
                </Link>
              </div>
              <div className="space-y-3">
                {relatedPosts.map((post) => (
                  <Link
                    key={post.slug}
                    href={`/blog/${encodeURIComponent(post.slug)}`}
                    className="group block rounded-xl border border-outline-variant bg-surface-container-lowest p-5 transition-colors hover:border-primary-container"
                  >
                    <p className="text-xs font-semibold uppercase tracking-wider text-tertiary">
                      {post.category} · {post.readTime}
                    </p>
                    <h3 className="mt-1 text-base font-bold text-on-background transition-colors group-hover:text-primary-container">
                      {post.title}
                    </h3>
                    <p className="mt-1 line-clamp-2 text-sm text-tertiary">{post.excerpt}</p>
                  </Link>
                ))}
              </div>
            </div>
          ) : null}
        </div>
      </section>

      <CTASection
        title={`Ready to scope your ${service.shortName.toLowerCase()} project?`}
        body="Share your goals through our Project Brief Builder or book a 30-minute strategy call — no pressure, just clear engineering advice."
        primaryLabel={service.primaryCtaLabel}
        primaryHref={contactHref}
        secondaryLabel="View Pricing"
        secondaryHref="/pricing"
      />
    </>
  );
}

