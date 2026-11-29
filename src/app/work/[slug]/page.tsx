import type { Metadata } from "next";
import { notFound } from "next/navigation";

import { PageShell } from "@/components/marketing/page-shell";
import { WorkDetailView } from "@/components/marketing/work-detail-view";
import { JsonLd } from "@/components/seo/json-ld";
import { getSortedPosts } from "@/lib/blog";
import {
  buildBreadcrumbJsonLd,
  buildPageMetadata,
  buildSoftwareApplicationJsonLd,
} from "@/lib/seo";
import { getRelatedServicePages } from "@/lib/service-pages";
import { getAllFreeTools } from "@/lib/tools/catalog";
import { getAllWorkProjects, getWorkProjectBySlug } from "@/lib/work-projects";

type WorkProjectPageProps = {
  params: Promise<{ slug: string }>;
};

export const dynamicParams = false;

export async function generateStaticParams() {
  return getAllWorkProjects().map((project) => ({ slug: project.slug }));
}

export async function generateMetadata({
  params,
}: WorkProjectPageProps): Promise<Metadata> {
  const { slug } = await params;
  const project = getWorkProjectBySlug(slug);

  if (!project) {
    return {
      title: "Project Not Found",
      robots: { index: false, follow: false },
    };
  }

  return buildPageMetadata({
    title: project.seoTitle,
    description: project.seoDescription,
    path: `/work/${project.slug}`,
  });
}

export default async function WorkProjectPage({ params }: WorkProjectPageProps) {
  const { slug } = await params;
  const project = getWorkProjectBySlug(slug);

  if (!project) {
    notFound();
  }

  const allPosts = await getSortedPosts();
  const relatedServices = getRelatedServicePages(project.relatedServiceSlugs);
  const relatedTools = getAllFreeTools().filter((t) =>
    project.relatedToolHrefs.includes(t.href),
  );
  const relatedPosts = project.relatedPostSlugs
    .map((postSlug) => allPosts.find((p) => p.slug === postSlug))
    .filter((p): p is (typeof allPosts)[number] => Boolean(p));
  const otherProjects = getAllWorkProjects().filter((item) => item.slug !== project.slug);

  return (
    <PageShell>
      <JsonLd
        data={buildSoftwareApplicationJsonLd({
          name: project.name,
          description: project.seoDescription,
          path: `/work/${project.slug}`,
          applicationCategory: project.applicationCategory,
          liveUrl: project.liveUrl,
        })}
      />
      <JsonLd
        data={buildBreadcrumbJsonLd([
          { name: "Home", path: "/" },
          { name: "Our Work", path: "/work" },
          { name: project.name, path: `/work/${project.slug}` },
        ])}
      />
      <WorkDetailView
        project={project}
        relatedServices={relatedServices}
        relatedTools={relatedTools}
        relatedPosts={relatedPosts}
        otherProjects={otherProjects}
      />
    </PageShell>
  );
}
