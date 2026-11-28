import type { BUDGET_OPTIONS, TIMELINE_OPTIONS } from "@/lib/contact";

export type AppProjectType = "web" | "mobile" | "saas" | "web_mobile";
export type AppPlatformOption = "web" | "android" | "ios" | "ios_android";
export type AppComplexity = "basic" | "medium" | "advanced";
export type AppDesignLevel = "template" | "custom" | "brand_system";

export type AppFeatureId =
  | "auth"
  | "payments"
  | "admin_dashboard"
  | "notifications"
  | "integrations"
  | "ai_capabilities"
  | "realtime_chat"
  | "testing_cicd";

export type AppCostInput = {
  projectType: AppProjectType;
  platform: AppPlatformOption;
  complexity: AppComplexity;
  design: AppDesignLevel;
  features: AppFeatureId[];
};

export type AppCostBreakdownItem = {
  label: string;
  category: "Base" | "Platform" | "Design" | "Feature" | "Complexity";
  minUsd: number;
  maxUsd: number;
};

export type AppCostResult = {
  minCostUsd: number;
  maxCostUsd: number;
  minWeeks: number;
  maxWeeks: number;
  breakdown: AppCostBreakdownItem[];
  recommendedServiceSlug: "mvp-development" | "mobile-app-development" | "saas-development";
  recommendedServiceLabel: string;
  recommendedBudgetOption: (typeof BUDGET_OPTIONS)[number];
  recommendedTimelineOption: (typeof TIMELINE_OPTIONS)[number];
  estimateParam: string;
  scopeSummary: string;
};

/**
 * Centralized, transparent pricing assumptions aligned with Techbckp's
 * indicative starting prices ($2,000+ MVP web, $4,000+ multi-tenant SaaS / mobile).
 * Upper range applies a 1.45x variance multiplier to reflect real-world scope discovery.
 */
export const RANGE_VARIANCE_MULTIPLIER = 1.45;

export const PROJECT_TYPE_OPTIONS: Array<{
  id: AppProjectType;
  label: string;
  shortDesc: string;
  baseMinUsd: number;
  baseWeeks: number;
}> = [
  {
    id: "web",
    label: "Web App / MVP",
    shortDesc: "Focused responsive web product or startup v1",
    baseMinUsd: 1600,
    baseWeeks: 3,
  },
  {
    id: "saas",
    label: "SaaS Platform",
    shortDesc: "Multi-tenant workspaces, roles & subscription foundation",
    baseMinUsd: 3200,
    baseWeeks: 5,
  },
  {
    id: "mobile",
    label: "Mobile App",
    shortDesc: "Flutter cross-platform or native Android app + APIs",
    baseMinUsd: 3000,
    baseWeeks: 5,
  },
  {
    id: "web_mobile",
    label: "Web + Mobile App",
    shortDesc: "Shared backend serving both web and mobile clients",
    baseMinUsd: 4800,
    baseWeeks: 7,
  },
];

export const PLATFORM_OPTIONS: Array<{
  id: AppPlatformOption;
  label: string;
  addonMinUsd: number;
  addonWeeks: number;
  applicableTo: AppProjectType[];
}> = [
  {
    id: "web",
    label: "Web Browser (Desktop & Mobile)",
    addonMinUsd: 0,
    addonWeeks: 0,
    applicableTo: ["web", "saas"],
  },
  {
    id: "android",
    label: "Android Only",
    addonMinUsd: 0,
    addonWeeks: 0,
    applicableTo: ["mobile", "web_mobile"],
  },
  {
    id: "ios",
    label: "iOS Only",
    addonMinUsd: 300,
    addonWeeks: 0.5,
    applicableTo: ["mobile", "web_mobile"],
  },
  {
    id: "ios_android",
    label: "iOS & Android (Cross-Platform Flutter)",
    addonMinUsd: 1100,
    addonWeeks: 1.5,
    applicableTo: ["mobile", "web_mobile"],
  },
];

export const COMPLEXITY_OPTIONS: Array<{
  id: AppComplexity;
  label: string;
  description: string;
  multiplier: number;
  weekMultiplier: number;
}> = [
  {
    id: "basic",
    label: "Basic (Lean v1)",
    description: "Core user loop, clean workflows, minimal edge cases",
    multiplier: 1.0,
    weekMultiplier: 1.0,
  },
  {
    id: "medium",
    label: "Medium (Production)",
    description: "Multiple user roles, custom logic, external APIs",
    multiplier: 1.35,
    weekMultiplier: 1.25,
  },
  {
    id: "advanced",
    label: "Advanced (Scale)",
    description: "Complex permissions, high concurrency, custom pipelines",
    multiplier: 1.8,
    weekMultiplier: 1.55,
  },
];

export const DESIGN_OPTIONS: Array<{
  id: AppDesignLevel;
  label: string;
  description: string;
  addonMinUsd: number;
  addonWeeks: number;
}> = [
  {
    id: "template",
    label: "Clean Component UI",
    description: "Fast, accessible UI built on proven design tokens",
    addonMinUsd: 400,
    addonWeeks: 0.5,
  },
  {
    id: "custom",
    label: "Custom Product UX",
    description: "Tailored wireframes, visual hierarchy, and custom views",
    addonMinUsd: 1100,
    addonWeeks: 1,
  },
  {
    id: "brand_system",
    label: "Full Design System",
    description: "Bespoke design system, dark/light themes, polished interactions",
    addonMinUsd: 2000,
    addonWeeks: 1.5,
  },
];

export const FEATURE_OPTIONS: Array<{
  id: AppFeatureId;
  label: string;
  description: string;
  minUsd: number;
  weeks: number;
}> = [
  {
    id: "auth",
    label: "User Authentication & Roles",
    description: "Email/OAuth sign-in, password reset, role permissions",
    minUsd: 400,
    weeks: 0.5,
  },
  {
    id: "payments",
    label: "Payments & Subscriptions",
    description: "Stripe Checkout, billing portal, invoices, or store billing",
    minUsd: 650,
    weeks: 0.75,
  },
  {
    id: "admin_dashboard",
    label: "Admin & Analytics Dashboard",
    description: "User management, operational metrics, and content controls",
    minUsd: 750,
    weeks: 1,
  },
  {
    id: "notifications",
    label: "Email & Push Notifications",
    description: "Transactional emails, digests, or mobile push alerts",
    minUsd: 450,
    weeks: 0.5,
  },
  {
    id: "integrations",
    label: "Third-Party API & CRM Integrations",
    description: "Webhooks, calendars, CRMs, or external data sync",
    minUsd: 700,
    weeks: 0.75,
  },
  {
    id: "ai_capabilities",
    label: "AI Capabilities (LLM / Automation)",
    description: "Structured AI workflows, search/Q&A, or document extraction",
    minUsd: 1100,
    weeks: 1.25,
  },
  {
    id: "realtime_chat",
    label: "Real-Time Chat & Live Updates",
    description: "Messaging, presence, or live collaborative state",
    minUsd: 950,
    weeks: 1,
  },
  {
    id: "testing_cicd",
    label: "Automated Testing & CI/CD Hardening",
    description: "Automated E2E/unit test coverage, staging env, monitoring",
    minUsd: 550,
    weeks: 0.5,
  },
];

export const DEFAULT_APP_COST_INPUT: AppCostInput = {
  projectType: "web",
  platform: "web",
  complexity: "basic",
  design: "template",
  features: ["auth", "payments"],
};

function roundToNearestHundred(value: number): number {
  return Math.max(0, Math.round(value / 100) * 100);
}

export function formatUsd(amount: number): string {
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
    maximumFractionDigits: 0,
  }).format(amount);
}

export function getValidPlatformsForProjectType(projectType: AppProjectType) {
  return PLATFORM_OPTIONS.filter((opt) => opt.applicableTo.includes(projectType));
}

export function normalizeAppCostInput(input: AppCostInput): AppCostInput {
  const validPlatforms = getValidPlatformsForProjectType(input.projectType);
  const platformValid = validPlatforms.some((p) => p.id === input.platform);
  const normalizedPlatform = platformValid
    ? input.platform
    : validPlatforms[0]?.id ?? "web";

  const allowedFeatureIds = new Set(FEATURE_OPTIONS.map((f) => f.id));
  const uniqueFeatures = Array.from(
    new Set(input.features.filter((f) => allowedFeatureIds.has(f))),
  );

  return {
    ...input,
    platform: normalizedPlatform,
    features: uniqueFeatures,
  };
}

function mapBudgetOption(minCostUsd: number, maxCostUsd: number): (typeof BUDGET_OPTIONS)[number] {
  const midpoint = (minCostUsd + maxCostUsd) / 2;
  if (midpoint < 2000) return "Under $2k";
  if (midpoint < 5000) return "$2k - $5k";
  if (midpoint < 10000) return "$5k - $10k";
  return "$10k+";
}

function mapTimelineOption(maxWeeks: number): (typeof TIMELINE_OPTIONS)[number] {
  if (maxWeeks <= 4) return "2-4 weeks";
  if (maxWeeks <= 9) return "1-2 months";
  return "3+ months";
}

export function calculateAppCost(rawInput: AppCostInput): AppCostResult {
  const input = normalizeAppCostInput(rawInput);

  const projectTypeMeta =
    PROJECT_TYPE_OPTIONS.find((o) => o.id === input.projectType) ?? PROJECT_TYPE_OPTIONS[0];
  const platformMeta =
    PLATFORM_OPTIONS.find((o) => o.id === input.platform) ?? PLATFORM_OPTIONS[0];
  const complexityMeta =
    COMPLEXITY_OPTIONS.find((o) => o.id === input.complexity) ?? COMPLEXITY_OPTIONS[0];
  const designMeta =
    DESIGN_OPTIONS.find((o) => o.id === input.design) ?? DESIGN_OPTIONS[0];

  const breakdown: AppCostBreakdownItem[] = [];

  const baseMax = roundToNearestHundred(projectTypeMeta.baseMinUsd * RANGE_VARIANCE_MULTIPLIER);
  breakdown.push({
    label: `${projectTypeMeta.label} Foundation`,
    category: "Base",
    minUsd: projectTypeMeta.baseMinUsd,
    maxUsd: baseMax,
  });

  if (platformMeta.addonMinUsd > 0) {
    breakdown.push({
      label: platformMeta.label,
      category: "Platform",
      minUsd: platformMeta.addonMinUsd,
      maxUsd: roundToNearestHundred(platformMeta.addonMinUsd * RANGE_VARIANCE_MULTIPLIER),
    });
  }

  breakdown.push({
    label: designMeta.label,
    category: "Design",
    minUsd: designMeta.addonMinUsd,
    maxUsd: roundToNearestHundred(designMeta.addonMinUsd * RANGE_VARIANCE_MULTIPLIER),
  });

  let featureWeeks = 0;
  for (const featureId of input.features) {
    const feature = FEATURE_OPTIONS.find((f) => f.id === featureId);
    if (!feature) continue;
    featureWeeks += feature.weeks;
    breakdown.push({
      label: feature.label,
      category: "Feature",
      minUsd: feature.minUsd,
      maxUsd: roundToNearestHundred(feature.minUsd * RANGE_VARIANCE_MULTIPLIER),
    });
  }

  const subtotalMin = breakdown.reduce((sum, item) => sum + item.minUsd, 0);
  const subtotalMax = breakdown.reduce((sum, item) => sum + item.maxUsd, 0);

  if (complexityMeta.multiplier > 1) {
    const complexityMin = roundToNearestHundred(
      subtotalMin * (complexityMeta.multiplier - 1),
    );
    const complexityMax = roundToNearestHundred(
      subtotalMax * (complexityMeta.multiplier - 1),
    );
    breakdown.push({
      label: `${complexityMeta.label} Complexity Adjustment`,
      category: "Complexity",
      minUsd: complexityMin,
      maxUsd: complexityMax,
    });
  }

  const minCostUsd = roundToNearestHundred(
    breakdown.reduce((sum, item) => sum + item.minUsd, 0),
  );
  const maxCostUsd = roundToNearestHundred(
    breakdown.reduce((sum, item) => sum + item.maxUsd, 0),
  );

  const rawWeeks =
    (projectTypeMeta.baseWeeks +
      platformMeta.addonWeeks +
      designMeta.addonWeeks +
      featureWeeks) *
    complexityMeta.weekMultiplier;

  const minWeeks = Math.max(2, Math.round(rawWeeks));
  const maxWeeks = Math.max(minWeeks + 2, Math.round(rawWeeks * 1.4));

  const recommendedServiceSlug =
    input.projectType === "mobile" || input.projectType === "web_mobile"
      ? "mobile-app-development"
      : input.projectType === "saas"
        ? "saas-development"
        : "mvp-development";

  const recommendedServiceLabel =
    recommendedServiceSlug === "mobile-app-development"
      ? "Mobile App Development"
      : recommendedServiceSlug === "saas-development"
        ? "SaaS Development"
        : "MVP Development";

  const selectedFeatureLabels = input.features
    .map((id) => FEATURE_OPTIONS.find((f) => f.id === id)?.label)
    .filter((label): label is string => Boolean(label));

  const estimateParam = `${formatUsd(minCostUsd)} - ${formatUsd(maxCostUsd)} (${minWeeks}-${maxWeeks} wks)`;

  const scopeSummary = [
    "Techbckp App Development Cost Estimate (Preliminary)",
    `Project Type: ${projectTypeMeta.label}`,
    `Target Platform: ${platformMeta.label}`,
    `Complexity: ${complexityMeta.label}`,
    `Design Level: ${designMeta.label}`,
    `Selected Features: ${selectedFeatureLabels.length > 0 ? selectedFeatureLabels.join(", ") : "Core scope only"}`,
    `Estimated Budget Range: ${formatUsd(minCostUsd)} – ${formatUsd(maxCostUsd)} USD`,
    `Estimated Timeline: ${minWeeks} – ${maxWeeks} weeks`,
    "",
    "Note: Preliminary planning estimate only — not a binding quotation. Final pricing and timeline depend on written project scope.",
  ].join("\n");

  return {
    minCostUsd,
    maxCostUsd,
    minWeeks,
    maxWeeks,
    breakdown,
    recommendedServiceSlug,
    recommendedServiceLabel,
    recommendedBudgetOption: mapBudgetOption(minCostUsd, maxCostUsd),
    recommendedTimelineOption: mapTimelineOption(maxWeeks),
    estimateParam,
    scopeSummary,
  };
}

