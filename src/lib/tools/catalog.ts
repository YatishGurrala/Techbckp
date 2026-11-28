export type FreeToolItem = {
  slug: string;
  href: string;
  name: string;
  shortName: string;
  category: "Product & Engineering" | "AI & Operations";
  tagline: string;
  description: string;
  targetUseCase: string;
  relatedServiceSlug: string;
  relatedServiceLabel: string;
  icon: string;
  estimatedTime: string;
};

/**
 * Only implemented, live tools belong here.
 * Never add unpublished or placeholder URLs to this catalog.
 */
export const FREE_TOOLS: FreeToolItem[] = [
  {
    slug: "app-cost-calculator",
    href: "/tools/app-cost-calculator",
    name: "App Development Cost Calculator",
    shortName: "App Cost Calculator",
    category: "Product & Engineering",
    tagline: "Estimate your web app, mobile app, MVP, or SaaS budget in under two minutes.",
    description:
      "Select project type, target platforms, complexity, design depth, and core features to generate a transparent USD budget range, timeline estimate, and copyable scope summary.",
    targetUseCase: "Founders and product leads planning an MVP, mobile app, or SaaS build.",
    relatedServiceSlug: "mvp-development",
    relatedServiceLabel: "MVP & App Development",
    icon: "calculate",
    estimatedTime: "1–2 min",
  },
  {
    slug: "automation-roi-calculator",
    href: "/tools/automation-roi-calculator",
    name: "AI Automation ROI Calculator",
    shortName: "Automation ROI Calculator",
    category: "AI & Operations",
    tagline: "Estimate monthly hours reclaimed, payback period, and first-year ROI from automating repetitive workflows.",
    description:
      "Model team size, weekly manual hours, hourly labor cost, automation coverage, and operating costs to see net capacity savings and payback timelines before investing.",
    targetUseCase: "Operations leaders and business owners evaluating AI workflow automation.",
    relatedServiceSlug: "ai-automation",
    relatedServiceLabel: "AI Automation Services",
    icon: "trending_up",
    estimatedTime: "1–2 min",
  },
];

export function getAllFreeTools(): FreeToolItem[] {
  return FREE_TOOLS;
}

export function getToolForBlogPost(category: string, slug: string): FreeToolItem {
  const text = `${category} ${slug}`.toLowerCase();
  if (text.includes("automation")) {
    return FREE_TOOLS[1];
  }
  return FREE_TOOLS[0];
}

