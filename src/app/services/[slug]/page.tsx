import type { Metadata } from "next";
import { notFound } from "next/navigation";

import { PageShell } from "@/components/marketing/page-shell";
import { ServiceDetailView } from "@/components/marketing/service-detail-view";
import { JsonLd } from "@/components/seo/json-ld";
import { getSortedPosts } from "@/lib/blog";
import {
  buildBreadcrumbJsonLd,
  buildFaqJsonLd,
  buildPageMetadata,
  buildServiceDetailJsonLd,
} from "@/lib/seo";
import {
  getAllServicePages,
  getRelatedServicePages,
  getServicePageBySlug,
} from "@/lib/service-pages";

type ServiceDetailPageProps = {
  params: Promise<{ slug: string }>;
};

export const dynamicParams = false;

export function generateStaticParams() {
  return getAllServicePages().map((service) => ({ slug: service.slug }));
}

export async function generateMetadata({ params }: ServiceDetailPageProps): Promise<Metadata> {
  const { slug } = await params;
  const service = getServicePageBySlug(slug);

  if (!service) {
    return {
      title: "Service Not Found",
      robots: { index: false, follow: false },
    };
  }

  return buildPageMetadata({
    title: service.seoTitle,
    description: service.seoDescription,
    path: `/services/${service.slug}`,
  });
}

export default async function ServiceDetailPage({ params }: ServiceDetailPageProps) {
  const { slug } = await params;
  const service = getServicePageBySlug(slug);

  if (!service) {
    notFound();
  }

  const allPosts = await getSortedPosts();
  const relatedPosts = service.relatedPostSlugs
    .map((postSlug) => allPosts.find((post) => post.slug === postSlug))
    .filter((post): post is NonNullable<typeof post> => Boolean(post));

  const relatedServices = getRelatedServicePages(service.relatedSlugs);

  return (
    <PageShell>
      <JsonLd data={buildServiceDetailJsonLd(service)} />
      <JsonLd data={buildFaqJsonLd(service.faqs)} />
      <JsonLd
        data={buildBreadcrumbJsonLd([
          { name: "Home", path: "/" },
          { name: "Services", path: "/services" },
          { name: service.shortName, path: `/services/${service.slug}` },
        ])}
      />
      <ServiceDetailView
        service={service}
        relatedServices={relatedServices}
        relatedPosts={relatedPosts}
      />
    </PageShell>
  );
}

