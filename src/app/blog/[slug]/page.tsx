import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound, permanentRedirect } from "next/navigation";

import { CTASection } from "@/components/marketing/cta-section";
import { PageShell } from "@/components/marketing/page-shell";
import { JsonLd } from "@/components/seo/json-ld";
import { getPostBySlug, getSortedPosts } from "@/lib/blog";
import {
  buildBlogPostingJsonLd,
  buildBreadcrumbJsonLd,
  buildFaqJsonLd,
  buildPageMetadata,
} from "@/lib/seo";
import { getServicePagesForBlogPost } from "@/lib/service-pages";
import { getToolForBlogPost } from "@/lib/tools/catalog";

type BlogPostPageProps = {
  params: Promise<{ slug: string }>;
};

export const dynamicParams = true;

export async function generateStaticParams() {
  const posts = await getSortedPosts();
  return posts.map((post) => ({ slug: post.slug }));
}

export async function generateMetadata({ params }: BlogPostPageProps): Promise<Metadata> {
  const { slug } = await params;

  try {
    const post = await getPostBySlug(slug);
    return buildPageMetadata({
      title: post.seoTitle || post.title,
      description: post.excerpt || `Read ${post.title} on the Techbckp blog.`,
      path: `/blog/${encodeURIComponent(post.slug)}`,
      type: "article",
      publishedTime: post.date || undefined,
      authors: post.author ? [post.author] : undefined,
    });
  } catch {
    return {
      title: "Post Not Found",
      description: "The requested blog post could not be found.",
      robots: {
        index: false,
        follow: false,
      },
    };
  }
}

export default async function BlogPostPage({ params }: BlogPostPageProps) {
  const { slug } = await params;
  const normalizedSlug = decodeURIComponent(slug);
  const [post, allPosts] = await Promise.all([
    getPostBySlug(normalizedSlug).catch(() => null),
    getSortedPosts(),
  ]);

  if (!post) {
    notFound();
  }

  if (post.slug !== normalizedSlug) {
    permanentRedirect(`/blog/${encodeURIComponent(post.slug)}`);
  }

  const otherPosts = allPosts.filter((candidate) => candidate.slug !== post.slug);
  const sameCategory = otherPosts.filter(
    (candidate) => candidate.category.toLowerCase() === post.category.toLowerCase(),
  );
  const differentCategory = otherPosts.filter(
    (candidate) => candidate.category.toLowerCase() !== post.category.toLowerCase(),
  );
  const related = [...sameCategory, ...differentCategory].slice(0, 2);
  const relatedServices = getServicePagesForBlogPost(post.category, post.slug);
  const primaryService = relatedServices[0];
  const recommendedTool = getToolForBlogPost(post.category, post.slug);

  return (
    <PageShell footerVariant="dark">
      <JsonLd data={buildBlogPostingJsonLd(post)} />
      {post.faqs && post.faqs.length > 0 ? <JsonLd data={buildFaqJsonLd(post.faqs)} /> : null}
      <JsonLd
        data={buildBreadcrumbJsonLd([
          { name: "Home", path: "/" },
          { name: "Blog", path: "/blog" },
          { name: post.title, path: `/blog/${encodeURIComponent(post.slug)}` },
        ])}
      />
      <article className="page-wrap max-w-4xl py-14 md:py-20">
        <div className="mb-6 flex items-center gap-3 text-xs font-semibold uppercase tracking-wide text-zinc-500 dark:text-zinc-400">
          <span className="rounded-full bg-primary/10 px-3 py-1 text-primary">{post.category}</span>
          <span>•</span>
          <span>{post.date}</span>
          <span>•</span>
          <span>{post.readTime}</span>
        </div>

        <h1 className="text-4xl font-extrabold leading-tight tracking-tight text-zinc-900 dark:text-white md:text-6xl">{post.title}</h1>

        <div className="mt-8 flex items-center gap-4 border-y border-zinc-100 py-6 dark:border-zinc-800">
          <Image
            src="https://lh3.googleusercontent.com/aida-public/AB6AXuCikNLvZglalrRYclmzZSLdkAeIQFF095UUyz96bhud_iz5JVpZwuAMtGMe1UX0rqE7sPxbxjDPOxRnim7SpiBRCTG50H8y3wGfqb5Du1IV0KZUM_HXwnjCD0bZ1UIL6ePjVYRuT2dP9l5TYvF4Eyh9gvBA-EklzLvcXNWcfHDxq-iZF6VfUYotPAXclF2PLztrfP9JYqp20ckdOfpcgV34E03wH6BqmrWK8nK3sDOaur9PFUiwewBoZzOqcvtg13w0sNjmr9rd_qA_"
            alt={`${post.author} avatar`}
            width={48}
            height={48}
            sizes="48px"
            className="h-12 w-12 rounded-full object-cover grayscale"
          />
          <div className="flex flex-col">
            <span className="text-sm font-semibold text-zinc-900 dark:text-white">{post.author}</span>
            <span className="text-xs text-zinc-500">Techbckp Engineering</span>
          </div>
        </div>

        <div className="ambient-shadow mt-10 overflow-hidden rounded-xl border border-zinc-100 dark:border-zinc-800">
          <Image
            src="https://lh3.googleusercontent.com/aida-public/AB6AXuBSbQNWrJnGoNlYWVtcdF9cO9A_veBi25d1Q3IiHe-y2uKJgRr3w-4JZ8Nk_a0V1aw7q_TKuAkJ22WSPueEn5-3Ru87exrtme9PiTDv2T8nVJ_8NL5wXgP5zcMt8tcNhu3yYC0cp_5eMtQ6CJJDx5YZChD3x2NI466OtswO_wr-kEm-27SWW51_OUSFL_WTl2sozBK1NNlT-IumPkAJUzUndRYg-CIzuRuuHr4E8WAvnO0c75Hebb9i_fMPoWh76OrgKNl9jHz318ub"
            alt={post.title}
            width={1600}
            height={900}
            sizes="(min-width: 1024px) 896px, 100vw"
            className="h-[360px] w-full object-cover md:h-[500px]"
            priority
          />
        </div>

        <div
          className="blog-prose mt-12 max-w-none"
          dangerouslySetInnerHTML={{ __html: post.contentHtml }}
        />

        <Link href="/blog" className="mt-8 inline-flex text-sm font-semibold text-[#ff8400]">
          ← Back to Blog
        </Link>

        {/* Contextual Free Tool Promo */}
        <section className="mt-10 rounded-xl border border-primary-container/35 bg-primary-fixed/20 p-6">
          <div className="flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-center">
            <div>
              <p className="text-xs font-semibold uppercase tracking-widest text-primary">
                Free Planning Tool
              </p>
              <h2 className="mt-1 text-lg font-bold text-zinc-900 dark:text-white">
                {recommendedTool.name}
              </h2>
              <p className="mt-1 text-sm text-zinc-600 dark:text-zinc-400">
                {recommendedTool.tagline}
              </p>
            </div>
            <Link
              href={recommendedTool.href}
              className="whitespace-nowrap rounded-lg bg-primary-container px-5 py-2.5 text-sm font-semibold text-on-primary-container transition-opacity hover:opacity-90"
            >
              Try Free Tool →
            </Link>
          </div>
        </section>

        {relatedServices.length > 0 ? (
          <section className="mt-14 border-t border-zinc-100 pt-10 dark:border-zinc-800">
            <div className="mb-6 flex items-center justify-between gap-4">
              <h2 className="text-xl font-bold tracking-tight text-zinc-900 dark:text-white">
                How Techbckp Can Help
              </h2>
              <Link href="/services" className="text-sm font-semibold text-[#ff8400] hover:underline">
                All services →
              </Link>
            </div>
            <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
              {relatedServices.map((service) => (
                <Link
                  key={service.slug}
                  href={`/services/${service.slug}`}
                  className="group rounded-xl border border-zinc-200 bg-white p-5 transition hover:border-[#ff8400] hover:shadow-md dark:border-zinc-800 dark:bg-zinc-900"
                >
                  <p className="text-xs font-semibold uppercase tracking-wider text-[#ff8400]">
                    {service.pillar} · {service.quickFacts.typicalTimeline}
                  </p>
                  <h3 className="mt-2 text-lg font-semibold tracking-tight text-zinc-900 transition-colors group-hover:text-[#ff8400] dark:text-white">
                    {service.shortName} Services
                  </h3>
                  <p className="mt-2 line-clamp-2 text-sm text-zinc-600 dark:text-zinc-400">
                    {service.valueProposition}
                  </p>
                </Link>
              ))}
            </div>
          </section>
        ) : null}

        {related.length > 0 ? (
          <section className="mt-16 border-t border-zinc-100 pt-12 dark:border-zinc-800">
            <div className="mb-8 flex items-center justify-between gap-4">
              <h2 className="text-2xl font-bold tracking-tight text-zinc-900 dark:text-white">Continue Reading</h2>
              <Link href="/blog" className="inline-flex items-center gap-1 text-sm font-semibold text-[#ff8400]">
                View all posts
                <span className="material-symbols-outlined" style={{ fontSize: 18 }} aria-hidden>
                  arrow_forward
                </span>
              </Link>
            </div>
            <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
              {related.map((item) => (
                <Link
                  key={item.slug}
                  href={`/blog/${encodeURIComponent(item.slug)}`}
                  className="group overflow-hidden rounded-xl border border-zinc-100 bg-white p-5 transition hover:shadow-md dark:border-zinc-800 dark:bg-zinc-900"
                >
                  <p className="text-xs font-semibold uppercase tracking-wider text-zinc-500">
                    {item.category || "Article"}
                  </p>
                  <h3 className="mt-2 text-lg font-semibold tracking-tight text-zinc-900 transition-colors group-hover:text-[#ff8400] dark:text-white">
                    {item.title}
                  </h3>
                  <p className="mt-2 line-clamp-3 text-sm text-zinc-600 dark:text-zinc-400">{item.excerpt}</p>
                </Link>
              ))}
            </div>
          </section>
        ) : null}
      </article>

      <CTASection
        title="Need help shipping faster?"
        body="If this article is close to what you are building, we can help you execute it end-to-end."
        primaryLabel="Start Your Project"
        primaryHref={
          primaryService
            ? `/contact?service=${encodeURIComponent(primaryService.contactServiceParam)}&source=blog_${post.slug}`
            : "/contact"
        }
      />
    </PageShell>
  );
}
