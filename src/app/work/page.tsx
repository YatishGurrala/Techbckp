import type { Metadata } from "next";
import Link from "next/link";

import { CTASection } from "@/components/marketing/cta-section";
import { PageShell } from "@/components/marketing/page-shell";
import { JsonLd } from "@/components/seo/json-ld";
import {
  buildBreadcrumbJsonLd,
  buildCollectionPageJsonLd,
  buildPageMetadata,
} from "@/lib/seo";
import { getAllWorkProjects } from "@/lib/work-projects";

export const metadata: Metadata = buildPageMetadata({
  title: "Our Work & Internal Products",
  description:
    "Explore software products engineered by Techbckp—including CiteGPT, ResumeLoopAI, and Techbckp Free Tools—covering AI SaaS, mobile development, and static SEO engineering.",
  path: "/work",
});

export default function WorkPage() {
  const projects = getAllWorkProjects();

  return (
    <PageShell>
      <JsonLd
        data={buildCollectionPageJsonLd({
          name: "Techbckp Engineering Portfolio & Internal Products",
          description:
            "Internal software products engineered by Techbckp demonstrating AI SaaS, cross-platform mobile, and interactive web engineering capabilities.",
          path: "/work",
          items: projects.map((project) => ({
            name: project.name,
            description: project.tagline,
            path: `/work/${project.slug}`,
          })),
        })}
      />
      <JsonLd
        data={buildBreadcrumbJsonLd([
          { name: "Home", path: "/" },
          { name: "Our Work", path: "/work" },
        ])}
      />

      <section className="page-wrap py-14 md:py-20">
        <p className="mb-3 text-xs font-semibold uppercase tracking-widest text-primary-container">
          Our Work · Product Engineering Showcase
        </p>
        <h1 className="text-headline-xl max-w-3xl text-on-background">
          Products Engineered by Techbckp.
        </h1>
        <p className="mt-4 max-w-2xl text-body-lg text-tertiary">
          Rather than publishing fabricated client case studies, we showcase the real internal products we design, build, and operate—so you can inspect our architecture, stack choices, and live execution firsthand.
        </p>
      </section>

      <section className="page-wrap pb-section-gap">
        <div className="grid grid-cols-1 gap-gutter lg:grid-cols-3">
          {projects.map((project) => (
            <article
              key={project.slug}
              className="ambient-shadow flex flex-col justify-between rounded-2xl border border-outline-variant bg-surface-container-lowest p-stack-lg transition-colors hover:border-primary-container"
            >
              <div>
                <div className="mb-5 flex items-center justify-between gap-3">
                  <div className="inline-flex h-12 w-12 items-center justify-center rounded-lg bg-primary-fixed text-on-primary-fixed-variant">
                    <span className="material-symbols-outlined" aria-hidden>
                      {project.icon}
                    </span>
                  </div>
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="rounded-full bg-surface-container px-3 py-1 text-xs font-semibold text-on-surface-variant">
                      {project.statusLabel}
                    </span>
                  </div>
                </div>

                <p className="text-xs font-semibold uppercase tracking-wider text-primary-container">
                  {project.category}
                </p>
                <h2 className="text-headline-md mt-1 text-on-background">{project.name}</h2>
                <p className="mt-2 text-body-md text-tertiary">{project.tagline}</p>

                <div className="mt-4 rounded-lg bg-surface-container-low p-3.5 text-xs text-on-surface-variant">
                  <span className="font-semibold text-on-background">Ownership: </span>
                  {project.productOwnershipLabel}
                </div>

                <ul className="mt-4 space-y-2">
                  {project.releasedFeatures.slice(0, 3).map((feat) => (
                    <li key={feat} className="flex items-start gap-2 text-xs text-tertiary">
                      <span
                        className="material-symbols-outlined mt-0.5 text-primary-container"
                        style={{ fontSize: 16 }}
                        aria-hidden
                      >
                        check_circle
                      </span>
                      <span>{feat}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-outline-variant pt-5">
                <Link
                  href={`/work/${project.slug}`}
                  className="inline-flex items-center gap-2 rounded-lg bg-primary-container px-4 py-2.5 text-xs font-bold text-on-primary-container transition-opacity hover:opacity-90"
                >
                  Inspect Architecture
                  <span className="material-symbols-outlined" style={{ fontSize: 16 }} aria-hidden>
                    arrow_forward
                  </span>
                </Link>

                {project.liveUrl ? (
                  project.liveIsExternal ? (
                    <a
                      href={project.liveUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="text-xs font-semibold text-tertiary transition-colors hover:text-primary-container"
                    >
                      {project.liveLabel ?? "Visit Product"} ↗
                    </a>
                  ) : (
                    <Link
                      href={project.liveUrl}
                      className="text-xs font-semibold text-tertiary transition-colors hover:text-primary-container"
                    >
                      {project.liveLabel ?? "Open Live"} →
                    </Link>
                  )
                ) : null}
              </div>
            </article>
          ))}
        </div>
      </section>

      <CTASection
        title="Ready to build your own product or AI workflow?"
        body="Bring us your MVP, SaaS roadmap, mobile app, or operational bottleneck and we'll scope a pragmatic delivery plan."
        primaryLabel="Discuss Your Project"
        primaryHref="/contact?source=work_hub"
        secondaryLabel="Try Free Calculators"
        secondaryHref="/tools"
      />
    </PageShell>
  );
}
