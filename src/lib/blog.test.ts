import { describe, expect, it } from "vitest";

import { getPostBySlug, getSortedPosts } from "@/lib/blog";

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

  it("renders Markdown comparison tables, internal links, and FAQ frontmatter cleanly", async () => {
    const newSlugs = [
      "how-much-does-it-cost-to-build-an-app-in-2027",
      "mvp-development-cost-guide-for-startup-founders",
      "how-to-calculate-ai-automation-roi",
      "how-much-does-ai-automation-cost-small-business",
    ];

    for (const slug of newSlugs) {
      const post = await getPostBySlug(slug);
      expect(post.contentHtml).toContain('<div class="blog-table-wrap"><table>');
      expect(post.contentHtml).toContain("<thead>");
      expect(post.contentHtml).toContain("<tbody>");
      expect(post.contentHtml).toContain("/tools/");
      expect(post.contentHtml).toContain("/services/");
      expect(post.faqs && post.faqs.length).toBeGreaterThanOrEqual(4);
      expect(post.author).toBe("Techbckp Team");
    }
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
