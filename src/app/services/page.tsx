import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";

import { CTASection } from "@/components/marketing/cta-section";
import { PageShell } from "@/components/marketing/page-shell";
import { ServiceCards } from "@/components/marketing/service-cards";
import { JsonLd } from "@/components/seo/json-ld";
import { buildBreadcrumbJsonLd, buildPageMetadata, buildServicesJsonLd } from "@/lib/seo";
import { getAllServicePages } from "@/lib/service-pages";
import { services } from "@/lib/site-data";

export const metadata: Metadata = buildPageMetadata({
  title: "Services",
  description:
    "Execution-focused systems for MVP development, custom mobile apps, SaaS platforms, AI workflow automation, and conversion websites.",
  path: "/services",
});

export default function ServicesPage() {
  const dedicatedPages = getAllServicePages();

  return (
    <PageShell>
      <JsonLd data={buildServicesJsonLd(services)} />
      <JsonLd
        data={buildBreadcrumbJsonLd([
          { name: "Home", path: "/" },
          { name: "Services", path: "/services" },
        ])}
      />
      <section className="page-wrap py-16 md:py-20">
        <h1 className="text-headline-xl max-w-3xl text-on-background">Our Execution Systems</h1>
        <p className="mt-4 max-w-2xl text-body-lg text-tertiary">
          Specialized frameworks designed to launch and scale your digital presence with engineering precision and
          surgical speed.
        </p>
      </section>

      {/* Dedicated Commercial Service Pages */}
      <section className="page-wrap pb-8">
        <div className="mb-6">
          <p className="mb-2 text-xs font-semibold uppercase tracking-widest text-primary-container">
            Explore by Capability
          </p>
          <h2 className="text-headline-lg text-on-background">Dedicated Engineering Services</h2>
        </div>
        <div className="grid grid-cols-1 gap-gutter sm:grid-cols-2 lg:grid-cols-4">
          {dedicatedPages.map((page) => (
            <Link
              key={page.slug}
              href={`/services/${page.slug}`}
              className="group ambient-shadow flex flex-col justify-between rounded-xl border border-outline-variant bg-surface-container-lowest p-6 transition-colors hover:border-primary-container"
            >
              <div>
                <span className="inline-block rounded-full bg-primary-fixed px-3 py-0.5 text-xs font-semibold text-on-primary-fixed-variant">
                  {page.pillar}
                </span>
                <h3 className="mt-3 text-lg font-bold text-on-background transition-colors group-hover:text-primary-container">
                  {page.shortName}
                </h3>
                <p className="mt-2 line-clamp-3 text-sm text-tertiary">{page.valueProposition}</p>
              </div>
              <div className="mt-5 flex items-center justify-between border-t border-outline-variant pt-4 text-xs font-semibold text-on-surface-variant">
                <span>{page.quickFacts.typicalTimeline}</span>
                <span className="inline-flex items-center gap-1 text-primary-container">
                  Explore
                  <span className="material-symbols-outlined transition-transform group-hover:translate-x-1" style={{ fontSize: 16 }} aria-hidden>
                    arrow_forward
                  </span>
                </span>
              </div>
            </Link>
          ))}
        </div>
      </section>

      <ServiceCards services={services} />

      <section className="page-wrap pb-section-gap">
        <div className="grid grid-cols-1 gap-gutter rounded-xl border border-outline-variant bg-surface-container-low p-gutter md:grid-cols-3">
          <div className="md:col-span-2">
            <h2 className="text-headline-lg mb-stack-sm text-on-background">Why our systems work</h2>
            <p className="mb-stack-lg max-w-2xl text-body-md text-tertiary">
              We do not just build websites; we engineer revenue-generating engines using a battle-tested tech stack
              that prioritizes reliability and scalability above all else.
            </p>
            <div className="grid grid-cols-1 gap-stack-md sm:grid-cols-2">
              <div className="rounded-lg border border-outline-variant bg-surface-container-lowest p-stack-md">
                <h3 className="text-label-bold text-on-background">Uptime</h3>
                <p className="text-label-sm text-tertiary">99.99% guaranteed via AWS architecture.</p>
              </div>
              <div className="rounded-lg border border-outline-variant bg-surface-container-lowest p-stack-md">
                <h3 className="text-label-bold text-on-background">Speed</h3>
                <p className="text-label-sm text-tertiary">Sub-second page loads across the globe.</p>
              </div>
            </div>
          </div>
          <div className="overflow-hidden rounded-lg">
            <Image
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuBX3r_Kin-P1o3bCBDjDwaBq9cUj5SXiP9mBAtsCSCqFQvJiAEOuMdOFdyLaC5faorofrxr1VnoyMU-FmHImvSs5kpYWCY3jc78iyCYFswdIO9HrSb-aXq_hYdPly4_2GV_MeS8SjJ4mljIo4eShAHFx6vHc2S6e9b8ilRAwZw68c56muSr2jgE1rVjvGkn4REDPTWjwpijpv1CWDV61CNQ-UfsjRh1j8topcJ_3E_SEHF8KijZsjO5OepHnRHU4lHtRnJGe9Q-YhRx"
              alt="Server room with blue lighting"
              width={1000}
              height={700}
              sizes="(min-width: 768px) 33vw, 100vw"
              className="h-full w-full object-cover"
            />
          </div>
        </div>
      </section>

      <CTASection
        title="Ready to implement a system?"
        body="Skip the guesswork and deploy a framework that has already scaled dozens of businesses. Your strategy call is the first step."
        primaryLabel="Book a Strategy Call"
      />
    </PageShell>
  );
}
