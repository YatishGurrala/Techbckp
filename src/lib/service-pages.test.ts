import { describe, expect, it } from "vitest";

import sitemap from "@/app/sitemap";
import { getSortedPosts } from "@/lib/blog";
import { normalizeServiceSelection } from "@/lib/contact";
import { buildServiceDetailJsonLd } from "@/lib/seo";
import {
  getAllServicePages,
  getRelatedServicePages,
  getServicePageBySlug,
  getServicePagesForBlogPost,
} from "@/lib/service-pages";
import { getAllFreeTools } from "@/lib/tools/catalog";

describe("commercial SEO service pages", () => {
  it("defines all four Phase 2 priority service pages with unique SEO metadata", () => {
    const pages = getAllServicePages();
    const slugs = pages.map((p) => p.slug);

    expect(slugs).toEqual([
      "mvp-development",
      "mobile-app-development",
      "ai-automation",
      "saas-development",
    ]);

    const titles = new Set(pages.map((p) => p.seoTitle));
    const descriptions = new Set(pages.map((p) => p.seoDescription));
    expect(titles.size).toBe(4);
    expect(descriptions.size).toBe(4);

    for (const page of pages) {
      expect(page.whoWeHelp.length).toBeGreaterThanOrEqual(3);
      expect(page.deliverables.length).toBeGreaterThanOrEqual(4);
      expect(page.processSteps.length).toBe(4);
      expect(page.faqs.length).toBeGreaterThanOrEqual(4);
      // Pre-fill parameter must resolve cleanly in Project Brief Builder.
      expect(normalizeServiceSelection(page.contactServiceParam)).toBeTruthy();
      // Every linked tool slot must point to an implemented tool in catalog.
      const toolHrefs = new Set(getAllFreeTools().map((t) => t.href));
      if (page.futureToolSlot) {
        expect(toolHrefs.has(page.futureToolSlot.href)).toBe(true);
      }
    }
  });

  it("resolves slugs, related services, and related local blog posts cleanly", async () => {
    const posts = await getSortedPosts();
    const postSlugs = new Set(posts.map((p) => p.slug));

    for (const page of getAllServicePages()) {
      expect(getServicePageBySlug(page.slug)?.slug).toBe(page.slug);
      const related = getRelatedServicePages(page.relatedSlugs);
      expect(related.length).toBe(page.relatedSlugs.length);

      for (const postSlug of page.relatedPostSlugs) {
        expect(postSlugs.has(postSlug)).toBe(true);
      }
    }

    expect(getServicePageBySlug("nonexistent-service")).toBeNull();
    expect(getServicePagesForBlogPost("Automation", "automation-for-niche-businesses")[0]?.slug).toBe(
      "ai-automation",
    );
  });

  it("includes all four service pages in sitemap.xml and generates factual Service JSON-LD", async () => {
    const entries = await sitemap();
    const urls = entries.map((e) => e.url);

    expect(urls).toContain("https://www.techbckp.com/services/mvp-development");
    expect(urls).toContain("https://www.techbckp.com/services/mobile-app-development");
    expect(urls).toContain("https://www.techbckp.com/services/ai-automation");
    expect(urls).toContain("https://www.techbckp.com/services/saas-development");
    expect(urls).toContain("https://www.techbckp.com/tools");
    expect(urls).toContain("https://www.techbckp.com/tools/app-cost-calculator");
    expect(urls).toContain("https://www.techbckp.com/tools/automation-roi-calculator");

    const mvp = getServicePageBySlug("mvp-development")!;
    const jsonLd = buildServiceDetailJsonLd(mvp);
    expect(jsonLd["@type"]).toBe("Service");
    expect(jsonLd.url).toBe("https://www.techbckp.com/services/mvp-development");
    expect(jsonLd.provider.name).toBe("Techbckp");
  });
});

