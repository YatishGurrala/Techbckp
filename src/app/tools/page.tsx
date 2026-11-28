import type { Metadata } from "next";
import Link from "next/link";

import { CTASection } from "@/components/marketing/cta-section";
import { PageShell } from "@/components/marketing/page-shell";
import { JsonLd } from "@/components/seo/json-ld";
import { ToolsDirectory } from "@/components/tools/tools-directory";
import {
  buildBreadcrumbJsonLd,
  buildCollectionPageJsonLd,
  buildPageMetadata,
} from "@/lib/seo";
import { getAllServicePages } from "@/lib/service-pages";
import { getAllFreeTools } from "@/lib/tools/catalog";

export const metadata: Metadata = buildPageMetadata({
  title: "Free Software & AI Planning Tools",
  description:
    "Free interactive calculators for founders and operators — estimate app development budgets and model AI workflow automation ROI with no signup required.",
  path: "/tools",
});

export default function ToolsHubPage() {
  const tools = getAllFreeTools();
  const servicePages = getAllServicePages();

  return (
    <PageShell>
      <JsonLd
        data={buildCollectionPageJsonLd({
          name: "Techbckp Free Software & AI Planning Tools",
          description:
            "Interactive calculators built by Techbckp to help founders and businesses estimate software development budgets and AI automation ROI.",
          path: "/tools",
          items: tools.map((t) => ({
            name: t.name,
            description: t.description,
            path: t.href,
          })),
        })}
      />
      <JsonLd
        data={buildBreadcrumbJsonLd([
          { name: "Home", path: "/" },
          { name: "Free Tools", path: "/tools" },
        ])}
      />

      <section className="page-wrap py-16 md:py-20">
        <p className="mb-3 text-xs font-semibold uppercase tracking-widest text-primary-container">
          Free Planning Tools · No Signup Required
        </p>
        <h1 className="text-headline-xl max-w-3xl text-on-background">
          Practical Calculators for Founders &amp; Operators.
        </h1>
        <p className="mt-4 max-w-2xl text-body-lg text-tertiary">
          Estimate software development budgets and model workflow automation ROI directly in your browser. Transparent assumptions, copyable summaries, and zero paywalls.
        </p>
      </section>

      <ToolsDirectory tools={tools} />

      <section className="bg-surface-container-low py-section-gap">
        <div className="page-wrap">
          <div className="mb-8 max-w-2xl">
            <h2 className="text-headline-lg text-on-background">Turn your plan into shipped software</h2>
            <p className="mt-2 text-body-md text-tertiary">
              Explore the engineering services behind these calculators when you are ready to build or automate.
            </p>
          </div>
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {servicePages.map((service) => (
              <Link
                key={service.slug}
                href={`/services/${service.slug}`}
                className="group rounded-xl border border-outline-variant bg-surface-container-lowest p-5 transition-colors hover:border-primary-container"
              >
                <p className="text-xs font-semibold uppercase tracking-wider text-primary-container">
                  {service.pillar}
                </p>
                <h3 className="mt-1 text-base font-bold text-on-background group-hover:text-primary-container">
                  {service.shortName}
                </h3>
                <p className="mt-1 text-xs text-tertiary">{service.quickFacts.typicalTimeline}</p>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <CTASection
        title="Want a tailored scope for your exact product?"
        body="Bring your calculator estimate into our Project Brief Builder or schedule a 30-minute strategy call with our engineering team."
        primaryLabel="Discuss Your Project"
        primaryHref="/contact?source=tools_hub"
        secondaryLabel="Explore Services"
        secondaryHref="/services"
      />
    </PageShell>
  );
}

