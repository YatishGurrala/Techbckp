import Image from "next/image";
import Link from "next/link";

import { TrackedLink } from "@/components/analytics/tracked-link";
import { CTASection } from "@/components/marketing/cta-section";
import type { BlogMeta } from "@/lib/blog";
import type { ServicePageData } from "@/lib/service-pages";
import type { FreeToolItem } from "@/lib/tools/catalog";
import type { WorkProject } from "@/lib/work-projects";

type WorkDetailViewProps = {
  project: WorkProject;
  relatedServices: ServicePageData[];
  relatedTools: FreeToolItem[];
  relatedPosts: BlogMeta[];
  otherProjects: WorkProject[];
};

export function WorkDetailView({
  project,
  relatedServices,
  relatedTools,
  relatedPosts,
  otherProjects,
}: WorkDetailViewProps) {
  const contactHref = `/contact?service=${encodeURIComponent(project.contactServiceParam)}&source=work_${project.slug}`;

  return (
    <>
      {/* Hero */}
      <section className="page-wrap py-12 md:py-16">
        <nav
          aria-label="Breadcrumb"
          className="mb-6 flex flex-wrap items-center gap-2 text-xs font-semibold uppercase tracking-wider text-tertiary"
        >
          <Link href="/" className="hover:text-primary-container">
            Techbckp
          </Link>
          <span aria-hidden>/</span>
          <Link href="/work" className="hover:text-primary-container">
            Our Work
          </Link>
          <span aria-hidden>/</span>
          <span className="text-primary-container">{project.name}</span>
        </nav>

        <div className="flex flex-wrap items-center gap-2.5">
          <span className="inline-flex items-center gap-1.5 rounded-full bg-primary-fixed px-3 py-1 text-xs font-semibold text-on-primary-fixed-variant">
            {project.productOwnershipLabel}
          </span>
          <span className="rounded-full bg-surface-container px-3 py-1 text-xs font-semibold text-on-surface-variant">
            {project.category}
          </span>
          <span className="rounded-full bg-tertiary-fixed px-3 py-1 text-xs font-semibold text-on-tertiary-fixed">
            {project.statusLabel}
          </span>
        </div>

        <h1 className="text-headline-xl mt-5 max-w-3xl text-on-background">{project.name}</h1>
        <p className="mt-4 max-w-3xl text-body-lg text-tertiary">{project.tagline}</p>

        <div className="mt-8 flex flex-wrap items-center gap-3">
          {project.liveUrl ? (
            project.liveIsExternal ? (
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 rounded-lg bg-primary-container px-6 py-3 text-label-bold text-on-primary-container shadow-sm transition-opacity hover:opacity-90"
              >
                {project.liveLabel ?? `Visit ${project.name}`}
                <span className="material-symbols-outlined" style={{ fontSize: 18 }} aria-hidden>
                  open_in_new
                </span>
              </a>
            ) : (
              <Link
                href={project.liveUrl}
                className="inline-flex items-center gap-2 rounded-lg bg-primary-container px-6 py-3 text-label-bold text-on-primary-container shadow-sm transition-opacity hover:opacity-90"
              >
                {project.liveLabel ?? `Open ${project.name}`}
                <span className="material-symbols-outlined" style={{ fontSize: 18 }} aria-hidden>
                  arrow_forward
                </span>
              </Link>
            )
          ) : null}

          <TrackedLink
            href={contactHref}
            eventName="cta_click"
            eventParams={{ location: `work_hero_${project.slug}`, service: project.category }}
            className={
              project.liveUrl
                ? "inline-flex items-center justify-center rounded-lg border border-on-background px-6 py-3 text-label-bold text-on-background transition-colors hover:bg-surface-container"
                : "inline-flex items-center justify-center rounded-lg bg-primary-container px-6 py-3 text-label-bold text-on-primary-container shadow-sm transition-opacity hover:opacity-90"
            }
          >
            Discuss a Similar Project
          </TrackedLink>
        </div>

        {project.liveNote ? (
          <p className="mt-4 text-xs font-medium text-tertiary">{project.liveNote}</p>
        ) : null}

        <div className="mt-8 rounded-xl border border-outline-variant bg-surface-container-low p-5 text-sm text-tertiary">
          <strong className="text-on-background">Transparency note: </strong>
          {project.name} is an <strong className="text-on-background">internal product engineered by Techbckp</strong>—not
          an external client engagement. We showcase our own software so prospective clients can inspect real architecture decisions and live engineering quality directly.
        </div>
      </section>

      {/* Product Overview + Problem & Solution */}
      <section className="bg-surface-container-low py-section-gap">
        <div className="page-wrap space-y-8">
          <div className="max-w-3xl">
            <p className="mb-2 text-xs font-semibold uppercase tracking-widest text-primary-container">
              Product Overview
            </p>
            <h2 className="text-headline-lg text-on-background">What {project.name} does</h2>
            <p className="mt-3 text-body-md leading-relaxed text-tertiary">{project.overview}</p>
          </div>

          <div className="grid grid-cols-1 gap-gutter md:grid-cols-2">
            <div className="ambient-shadow rounded-xl border border-outline-variant bg-surface-container-lowest p-stack-lg">
              <p className="text-xs font-semibold uppercase tracking-widest text-primary-container">
                Problem Addressed
              </p>
              <h3 className="text-headline-md mt-2 text-on-background">Why we built it</h3>
              <p className="mt-3 text-body-md leading-relaxed text-tertiary">{project.problem}</p>
            </div>

            <div className="ambient-shadow rounded-xl border border-outline-variant bg-surface-container-lowest p-stack-lg">
              <p className="text-xs font-semibold uppercase tracking-widest text-primary-container">
                Engineering Solution
              </p>
              <h3 className="text-headline-md mt-2 text-on-background">How it works</h3>
              <p className="mt-3 text-body-md leading-relaxed text-tertiary">{project.solution}</p>
            </div>
          </div>
        </div>
      </section>

      {/* Genuine Screenshots (only renders when verified product screenshots are provided) */}
      {project.screenshots && project.screenshots.length > 0 ? (
        <section className="page-wrap py-section-gap">
          <div className="mb-8 max-w-2xl">
            <p className="mb-2 text-xs font-semibold uppercase tracking-widest text-primary-container">
              Product Screenshots
            </p>
            <h2 className="text-headline-lg text-on-background">Inside {project.name}</h2>
          </div>
          <div className="grid grid-cols-1 gap-gutter md:grid-cols-2">
            {project.screenshots.map((shot) => (
              <figure
                key={shot.src}
                className="ambient-shadow overflow-hidden rounded-xl border border-outline-variant bg-surface-container-lowest"
              >
                <Image
                  src={shot.src}
                  alt={shot.alt}
                  width={1280}
                  height={800}
                  className="h-auto w-full object-cover"
                />
                <figcaption className="border-t border-outline-variant px-5 py-3 text-xs text-tertiary">
                  {shot.caption}
                </figcaption>
              </figure>
            ))}
          </div>
        </section>
      ) : null}

      {/* Released vs. Planned Features */}
      <section className="page-wrap py-section-gap">
        <div className="mb-10 max-w-2xl">
          <p className="mb-2 text-xs font-semibold uppercase tracking-widest text-primary-container">
            Verified Capabilities
          </p>
          <h2 className="text-headline-lg text-on-background">
            Released functionality vs. planned roadmap
          </h2>
          <p className="mt-2 text-body-md text-tertiary">
            We separate implemented engineering work from planned iterations so scope stays factual and transparent.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-gutter md:grid-cols-2">
          <div className="ambient-shadow rounded-xl border border-outline-variant bg-surface-container-lowest p-stack-lg">
            <div className="mb-4 flex items-center justify-between gap-2">
              <h3 className="text-headline-md text-on-background">Implemented &amp; Released</h3>
              <span className="rounded-full bg-primary-fixed px-3 py-1 text-xs font-semibold text-on-primary-fixed-variant">
                Verified
              </span>
            </div>
            <ul className="space-y-3">
              {project.releasedFeatures.map((feat) => (
                <li key={feat} className="flex items-start gap-2.5 text-sm text-tertiary">
                  <span
                    className="material-symbols-outlined mt-0.5 text-primary-container"
                    style={{ fontSize: 18 }}
                    aria-hidden
                  >
                    check_circle
                  </span>
                  <span>{feat}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="rounded-xl border border-outline-variant bg-surface-container-low p-stack-lg">
            <div className="mb-4 flex items-center justify-between gap-2">
              <h3 className="text-headline-md text-on-background">Planned Iterations</h3>
              <span className="rounded-full bg-surface-container px-3 py-1 text-xs font-semibold text-on-surface-variant">
                Roadmap
              </span>
            </div>
            <ul className="space-y-3">
              {project.plannedFeatures.map((feat) => (
                <li key={feat} className="flex items-start gap-2.5 text-sm text-tertiary">
                  <span
                    className="material-symbols-outlined mt-0.5 text-tertiary"
                    style={{ fontSize: 18 }}
                    aria-hidden
                  >
                    schedule
                  </span>
                  <span>{feat}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* Architecture Overview + Tech Stack */}
      <section className="bg-surface-container-low py-section-gap">
        <div className="page-wrap space-y-12">
          <div>
            <p className="mb-2 text-xs font-semibold uppercase tracking-widest text-primary-container">
              Architecture Overview
            </p>
            <h2 className="text-headline-lg text-on-background">How the system is structured</h2>
            <div className="mt-6 grid grid-cols-1 gap-gutter md:grid-cols-3">
              {project.architectureLayers.map((item) => (
                <div
                  key={item.layer}
                  className="ambient-shadow rounded-xl border border-outline-variant bg-surface-container-lowest p-6"
                >
                  <h3 className="text-base font-bold text-on-background">{item.layer}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-tertiary">{item.summary}</p>
                </div>
              ))}
            </div>
          </div>

          <div>
            <p className="mb-2 text-xs font-semibold uppercase tracking-widest text-primary-container">
              Technology Stack
            </p>
            <h2 className="text-headline-lg text-on-background">Core technologies used</h2>
            <div className="mt-6 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
              {project.techStack.map((tech) => (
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
        </div>
      </section>

      {/* Key Engineering Challenges & Engineering Lessons */}
      <section className="page-wrap py-section-gap">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <p className="mb-2 text-xs font-semibold uppercase tracking-widest text-primary-container">
              Key Engineering Challenges
            </p>
            <h2 className="text-headline-lg text-on-background">Hard problems solved cleanly</h2>
            <div className="mt-6 space-y-4">
              {project.engineeringChallenges.map((challenge) => (
                <div
                  key={challenge.title}
                  className="ambient-shadow rounded-xl border border-outline-variant bg-surface-container-lowest p-6"
                >
                  <h3 className="text-base font-bold text-on-background">{challenge.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-tertiary">{challenge.detail}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="lg:col-span-5">
            <div className="ambient-shadow h-full rounded-xl border border-outline-variant bg-surface-container-lowest p-stack-lg">
              <p className="mb-2 text-xs font-semibold uppercase tracking-widest text-primary-container">
                Engineering Decisions &amp; Lessons
              </p>
              <h2 className="text-headline-md text-on-background">What we apply to client builds</h2>
              <ul className="mt-5 space-y-4">
                {project.engineeringLessons.map((lesson) => (
                  <li key={lesson} className="flex items-start gap-2.5 text-sm leading-relaxed text-tertiary">
                    <span
                      className="material-symbols-outlined mt-0.5 text-primary-container"
                      style={{ fontSize: 18 }}
                      aria-hidden
                    >
                      lightbulb
                    </span>
                    <span>{lesson}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Related Services, Tools & Articles */}
      <section className="bg-surface-container-low py-section-gap">
        <div className="page-wrap space-y-10">
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-2">
            <div>
              <h2 className="text-headline-md mb-4 text-on-background">Related Techbckp Services</h2>
              <div className="space-y-3">
                {relatedServices.map((service) => (
                  <Link
                    key={service.slug}
                    href={`/services/${service.slug}`}
                    className="group flex items-center justify-between rounded-xl border border-outline-variant bg-surface-container-lowest p-5 transition-colors hover:border-primary-container"
                  >
                    <div>
                      <p className="text-xs font-semibold uppercase tracking-wider text-primary-container">
                        {service.pillar} · {service.quickFacts.typicalTimeline}
                      </p>
                      <h3 className="mt-1 text-base font-bold text-on-background transition-colors group-hover:text-primary-container">
                        {service.shortName} Services
                      </h3>
                      <p className="mt-1 line-clamp-2 text-xs text-tertiary">
                        {service.valueProposition}
                      </p>
                    </div>
                    <span
                      className="material-symbols-outlined text-tertiary transition-transform group-hover:translate-x-1 group-hover:text-primary-container"
                      aria-hidden
                    >
                      arrow_forward
                    </span>
                  </Link>
                ))}
              </div>
            </div>

            <div className="space-y-8">
              {relatedTools.length > 0 ? (
                <div>
                  <h2 className="text-headline-md mb-4 text-on-background">Related Free Tools</h2>
                  <div className="space-y-3">
                    {relatedTools.map((tool) => (
                      <Link
                        key={tool.slug}
                        href={tool.href}
                        className="group flex items-center justify-between rounded-xl border border-outline-variant bg-surface-container-lowest p-5 transition-colors hover:border-primary-container"
                      >
                        <div>
                          <p className="text-xs font-semibold uppercase tracking-wider text-primary-container">
                            Free Tool · {tool.estimatedTime}
                          </p>
                          <h3 className="mt-1 text-base font-bold text-on-background transition-colors group-hover:text-primary-container">
                            {tool.name}
                          </h3>
                        </div>
                        <span
                          className="material-symbols-outlined text-tertiary transition-transform group-hover:translate-x-1 group-hover:text-primary-container"
                          aria-hidden
                        >
                          arrow_forward
                        </span>
                      </Link>
                    ))}
                  </div>
                </div>
              ) : null}

              {relatedPosts.length > 0 ? (
                <div>
                  <h2 className="text-headline-md mb-4 text-on-background">Related Guides</h2>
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
                      </Link>
                    ))}
                  </div>
                </div>
              ) : null}
            </div>
          </div>

          {otherProjects.length > 0 ? (
            <div className="border-t border-outline-variant pt-8">
              <div className="mb-4 flex items-center justify-between gap-4">
                <h2 className="text-headline-md text-on-background">More Techbckp Products</h2>
                <Link
                  href="/work"
                  className="text-sm font-semibold text-primary-container hover:underline"
                >
                  View all work →
                </Link>
              </div>
              <div className="grid grid-cols-1 gap-gutter md:grid-cols-2">
                {otherProjects.map((other) => (
                  <Link
                    key={other.slug}
                    href={`/work/${other.slug}`}
                    className="group rounded-xl border border-outline-variant bg-surface-container-lowest p-5 transition-colors hover:border-primary-container"
                  >
                    <p className="text-xs font-semibold uppercase tracking-wider text-primary-container">
                      {other.category}
                    </p>
                    <h3 className="mt-1 text-lg font-bold text-on-background transition-colors group-hover:text-primary-container">
                      {other.name}
                    </h3>
                    <p className="mt-1.5 text-sm text-tertiary">{other.tagline}</p>
                  </Link>
                ))}
              </div>
            </div>
          ) : null}
        </div>
      </section>

      <CTASection
        title={`Want to build something like ${project.name}?`}
        body="Share your product idea or operational bottleneck through our Project Brief Builder, and we'll help you scope a pragmatic v1."
        primaryLabel="Discuss Your Project"
        primaryHref={contactHref}
        secondaryLabel="Try Free Calculators"
        secondaryHref="/tools"
      />
    </>
  );
}
