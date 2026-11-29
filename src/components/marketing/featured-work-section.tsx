import Link from "next/link";

import type { WorkProject } from "@/lib/work-projects";

type FeaturedWorkSectionProps = {
  projects: WorkProject[];
};

export function FeaturedWorkSection({ projects }: FeaturedWorkSectionProps) {
  return (
    <section className="bg-surface-container-low py-section-gap">
      <div className="page-wrap">
        <div className="mb-10 flex flex-wrap items-end justify-between gap-4">
          <div className="max-w-2xl">
            <p className="mb-2 text-xs font-semibold uppercase tracking-widest text-primary-container">
              Our Work · Internal Products
            </p>
            <h2 className="text-headline-lg text-on-background">
              Software engineered and operated by Techbckp
            </h2>
            <p className="mt-2 text-body-md text-tertiary">
              Inspect our own production AI, web, and interactive software products—demonstrating how we architect and ship before you hire us.
            </p>
          </div>
          <Link
            href="/work"
            className="text-label-bold text-primary-container hover:underline"
          >
            Explore all work →
          </Link>
        </div>

        <div className="grid grid-cols-1 gap-gutter md:grid-cols-3">
          {projects.map((project) => (
            <article
              key={project.slug}
              className="ambient-shadow flex flex-col justify-between rounded-xl border border-outline-variant bg-surface-container-lowest p-6 transition-colors hover:border-primary-container"
            >
              <div>
                <div className="mb-4 flex items-center justify-between gap-2">
                  <div className="inline-flex h-10 w-10 items-center justify-center rounded-lg bg-primary-fixed text-on-primary-fixed-variant">
                    <span className="material-symbols-outlined" style={{ fontSize: 20 }} aria-hidden>
                      {project.icon}
                    </span>
                  </div>
                  <span className="rounded-full bg-surface-container px-2.5 py-1 text-[11px] font-semibold text-on-surface-variant">
                    {project.statusLabel}
                  </span>
                </div>

                <p className="text-xs font-semibold uppercase tracking-wider text-primary-container">
                  {project.category}
                </p>
                <h3 className="text-headline-md mt-1 text-on-background">{project.name}</h3>
                <p className="mt-2 text-sm leading-relaxed text-tertiary">{project.tagline}</p>
              </div>

              <div className="mt-6 flex items-center justify-between gap-3 border-t border-outline-variant pt-4">
                <Link
                  href={`/work/${project.slug}`}
                  className="inline-flex items-center gap-1 text-sm font-semibold text-on-background transition-colors hover:text-primary-container"
                >
                  View Showcase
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
                      className="text-xs font-semibold text-primary-container hover:underline"
                    >
                      Live Site ↗
                    </a>
                  ) : (
                    <Link
                      href={project.liveUrl}
                      className="text-xs font-semibold text-primary-container hover:underline"
                    >
                      Try Live →
                    </Link>
                  )
                ) : null}
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
