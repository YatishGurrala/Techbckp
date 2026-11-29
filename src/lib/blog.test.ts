import { describe, expect, it } from "vitest";

import { getPostBySlug, getSortedPosts, renderMarkdownWithTables } from "@/lib/blog";
import { getAllServicePages } from "@/lib/service-pages";
import { calculateAppCost, DEFAULT_APP_COST_INPUT } from "@/lib/tools/app-cost-calculator";
import {
  calculateAutomationRoi,
  DEFAULT_AUTOMATION_ROI_INPUT,
} from "@/lib/tools/automation-roi-calculator";
import { getAllFreeTools } from "@/lib/tools/catalog";

describe("local markdown blog loader", () => {
  it("loads all 9 published local markdown posts sorted by date desc with normalized dates", async () => {
    const posts = await getSortedPosts();
    expect(posts).toHaveLength(9);

    const slugs = posts.map((p) => p.slug);
    expect(slugs).toContain("30-day-mvp-development-system");
    expect(slugs).toContain("automation-for-niche-businesses");
    expect(slugs).toContain("high-converting-content-systems");
    expect(slugs).toContain("scalable-mvp-30-days");
    expect(slugs).toContain("why-most-startups-fail-before-launch");
    expect(slugs).toContain("how-much-does-it-cost-to-build-an-app-in-2027");
    expect(slugs).toContain("mvp-development-cost-guide-for-startup-founders");
    expect(slugs).toContain("how-to-calculate-ai-automation-roi");
    expect(slugs).toContain("how-much-does-ai-automation-cost-small-business");

    for (const post of posts) {
      expect(post.date).toMatch(/^\d{4}-\d{2}-\d{2}$/);
    }
  });

  it("renders Markdown comparison tables, internal links, verified dates, and FAQ frontmatter cleanly", async () => {
    const newSlugs = [
      "how-much-does-it-cost-to-build-an-app-in-2027",
      "mvp-development-cost-guide-for-startup-founders",
      "how-to-calculate-ai-automation-roi",
      "how-much-does-ai-automation-cost-small-business",
    ];

    for (const slug of newSlugs) {
      const post = await getPostBySlug(slug);
      expect(post.date).toBe("2026-11-29");
      expect(post.contentHtml).toContain('<div class="blog-table-wrap"><table>');
      expect(post.contentHtml).toContain("<thead>");
      expect(post.contentHtml).toContain("<tbody>");
      expect(post.contentHtml).toContain("Verified November 29, 2026");
      expect(post.contentHtml).toContain("/tools/");
      expect(post.contentHtml).toContain("/services/");
      expect(post.faqs && post.faqs.length).toBeGreaterThanOrEqual(4);
      expect(post.author).toBe("Techbckp Team");
    }
  });

  it("ensures custom Markdown table renderer sanitizes raw HTML and unsafe URLs", async () => {
    const sample = [
      "| Col A | Col B |",
      "| --- | --- |",
      '| <script>alert(1)</script>Safe | [Bad](javascript:alert(1)) and [Good](/tools/app-cost-calculator) |',
      "",
      '<img src=x onerror="alert(1)" />',
    ].join("\n");

    const rendered = await renderMarkdownWithTables(sample);
    expect(rendered).toContain('<div class="blog-table-wrap"><table>');
    expect(rendered).not.toContain("<script");
    expect(rendered).not.toContain("onerror");
    expect(rendered).not.toContain("javascript:");
    expect(rendered).toContain('href="/tools/app-cost-calculator"');
  });

  it("verifies all internal links across all 9 blog posts resolve to valid routes", async () => {
    const posts = await getSortedPosts();
    const validPaths = new Set<string>([
      "/",
      "/about",
      "/blog",
      "/contact",
      "/pricing",
      "/privacy-policy",
      "/process",
      "/services",
      "/terms-of-service",
      "/tools",
      ...getAllServicePages().map((s) => `/services/${s.slug}`),
      ...getAllFreeTools().map((t) => t.href),
      ...posts.map((p) => `/blog/${p.slug}`),
    ]);

    for (const meta of posts) {
      const post = await getPostBySlug(meta.slug);
      const hrefMatches = [...post.contentHtml.matchAll(/href="(\/[^"]*)"/g)];
      for (const match of hrefMatches) {
        const cleanPath = match[1].split("?")[0].split("#")[0];
        expect(validPaths.has(cleanPath), `Broken internal link ${cleanPath} in ${meta.slug}`).toBe(true);
      }
    }
  });

  it("keeps worked calculator examples in SEO articles synchronized with calculator engines", async () => {
    const defaultMvp = calculateAppCost(DEFAULT_APP_COST_INPUT);
    const flutterMedium = calculateAppCost({
      projectType: "mobile",
      platform: "ios_android",
      complexity: "medium",
      design: "custom",
      features: ["auth", "payments", "notifications"],
    });
    const appCostPost = await getPostBySlug("how-much-does-it-cost-to-build-an-app-in-2027");
    expect(appCostPost.contentHtml).toContain(
      `$${defaultMvp.minCostUsd.toLocaleString("en-US")} – $${defaultMvp.maxCostUsd.toLocaleString("en-US")}`,
    );
    expect(appCostPost.contentHtml).toContain(
      `$${flutterMedium.minCostUsd.toLocaleString("en-US")} – $${flutterMedium.maxCostUsd.toLocaleString("en-US")}`,
    );

    const defaultRoi = calculateAutomationRoi(DEFAULT_AUTOMATION_ROI_INPUT);
    const roiPost = await getPostBySlug("how-to-calculate-ai-automation-roi");
    expect(roiPost.contentHtml).toContain(`$${defaultRoi.annualNetSavingsUsd.toLocaleString("en-US")}/yr`);
    expect(roiPost.contentHtml).toContain(`$${defaultRoi.firstYearNetBenefitUsd.toLocaleString("en-US")}`);
    expect(roiPost.contentHtml).toContain(`${defaultRoi.firstYearRoiPercent}%`);
  });

  it("preserves legacy slug alias and renders HTML content", async () => {
    const aliased = await getPostBySlug("from-idea-to-mvp-in-45-days");
    expect(aliased.slug).toBe("30-day-mvp-development-system");
    expect(aliased.contentHtml).toContain("<p>");
  });

  it("throws for unknown blog slugs so the route returns 404", async () => {
    await expect(getPostBySlug("does-not-exist-xyz")).rejects.toThrow("Post not found");
  });
});
