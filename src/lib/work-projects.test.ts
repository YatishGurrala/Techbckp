import { describe, expect, it } from "vitest";

import sitemap from "@/app/sitemap";
import { getSortedPosts } from "@/lib/blog";
import { getAllServicePages } from "@/lib/service-pages";
import { getAllFreeTools } from "@/lib/tools/catalog";
import { getAllWorkProjects, getWorkProjectBySlug } from "@/lib/work-projects";

describe("work projects portfolio registry", () => {
  it("exposes all three internal Techbckp product showcases with truthful ownership labels", () => {
    const projects = getAllWorkProjects();
    expect(projects.map((p) => p.slug)).toEqual([
      "citegpt",
      "resumeloopai",
      "techbckp-free-tools",
    ]);

    for (const project of projects) {
      expect(project.productOwnershipLabel).toBe("Internal Techbckp Product");
      expect(project.releasedFeatures.length).toBeGreaterThanOrEqual(4);
      expect(project.plannedFeatures.length).toBeGreaterThanOrEqual(2);
      expect(project.architectureLayers.length).toBeGreaterThanOrEqual(3);
      expect(project.techStack.length).toBeGreaterThanOrEqual(4);
      expect(project.engineeringChallenges.length).toBeGreaterThanOrEqual(3);
      expect(project.engineeringLessons.length).toBeGreaterThanOrEqual(3);
      expect(getWorkProjectBySlug(project.slug)?.name).toBe(project.name);
    }

    expect(getWorkProjectBySlug("nonexistent-project")).toBeNull();
  });

  it("links every product showcase only to valid services, free tools, and blog articles", async () => {
    const serviceSlugs = new Set(getAllServicePages().map((s) => s.slug));
    const toolHrefs = new Set(getAllFreeTools().map((t) => t.href));
    const postSlugs = new Set((await getSortedPosts()).map((p) => p.slug));

    for (const project of getAllWorkProjects()) {
      for (const slug of project.relatedServiceSlugs) {
        expect(serviceSlugs.has(slug), `Missing service ${slug} in ${project.slug}`).toBe(true);
      }
      for (const href of project.relatedToolHrefs) {
        expect(toolHrefs.has(href), `Missing tool ${href} in ${project.slug}`).toBe(true);
      }
      for (const slug of project.relatedPostSlugs) {
        expect(postSlugs.has(slug), `Missing post ${slug} in ${project.slug}`).toBe(true);
      }
    }
  });

  it("includes /work and all three product showcases in sitemap.xml", async () => {
    const entries = await sitemap();
    const urls = entries.map((e) => e.url);

    expect(urls).toContain("https://www.techbckp.com/work");
    expect(urls).toContain("https://www.techbckp.com/work/citegpt");
    expect(urls).toContain("https://www.techbckp.com/work/resumeloopai");
    expect(urls).toContain("https://www.techbckp.com/work/techbckp-free-tools");
  });
});
