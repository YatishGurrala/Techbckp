import { describe, expect, it } from "vitest";

import {
  calculateAppCost,
  DEFAULT_APP_COST_INPUT,
  normalizeAppCostInput,
} from "@/lib/tools/app-cost-calculator";

describe("app-cost-calculator", () => {
  it("calculates baseline lean web MVP estimate aligned with Techbckp pricing", () => {
    const result = calculateAppCost({
      projectType: "web",
      platform: "web",
      complexity: "basic",
      design: "template",
      features: [],
    });

    // Base $1,600 + Clean UI $400 = $2,000 minimum (matches MVP Launch System $2,000+ starting price)
    expect(result.minCostUsd).toBe(2000);
    expect(result.maxCostUsd).toBeGreaterThan(result.minCostUsd);
    expect(result.minWeeks).toBeGreaterThanOrEqual(3);
    expect(result.recommendedServiceSlug).toBe("mvp-development");
    expect(result.recommendedBudgetOption).toBe("$2k - $5k");
    expect(result.scopeSummary).toContain("not a binding quotation");
  });

  it("scales cost and timeline cleanly with platforms, complexity, design, and features", () => {
    const basic = calculateAppCost(DEFAULT_APP_COST_INPUT);
    const advanced = calculateAppCost({
      projectType: "web_mobile",
      platform: "ios_android",
      complexity: "advanced",
      design: "brand_system",
      features: ["auth", "payments", "admin_dashboard", "ai_capabilities", "realtime_chat"],
    });

    expect(advanced.minCostUsd).toBeGreaterThan(basic.minCostUsd * 2);
    expect(advanced.maxWeeks).toBeGreaterThan(basic.maxWeeks);
    expect(advanced.recommendedServiceSlug).toBe("mobile-app-development");
    expect(advanced.recommendedBudgetOption).toBe("$10k+");
    expect(advanced.breakdown.some((b) => b.category === "Complexity")).toBe(true);
    expect(advanced.breakdown.some((b) => b.category === "Platform")).toBe(true);
  });

  it("normalizes incompatible platform selections and deduplicates features", () => {
    const normalized = normalizeAppCostInput({
      projectType: "saas",
      platform: "ios_android",
      complexity: "medium",
      design: "custom",
      features: ["auth", "auth", "payments"],
    });

    expect(normalized.platform).toBe("web");
    expect(normalized.features).toEqual(["auth", "payments"]);

    const saasResult = calculateAppCost(normalized);
    expect(saasResult.recommendedServiceSlug).toBe("saas-development");
  });

  it("keeps breakdown items summing exactly to final min/max range and copied summary", () => {
    const scenarios = [
      DEFAULT_APP_COST_INPUT,
      {
        projectType: "mobile" as const,
        platform: "ios_android" as const,
        complexity: "medium" as const,
        design: "custom" as const,
        features: ["auth" as const, "notifications" as const, "testing_cicd" as const],
      },
      {
        projectType: "saas" as const,
        platform: "web" as const,
        complexity: "advanced" as const,
        design: "brand_system" as const,
        features: ["auth" as const, "payments" as const, "admin_dashboard" as const, "ai_capabilities" as const],
      },
    ];

    for (const scenario of scenarios) {
      const result = calculateAppCost(scenario);
      const sumMin = result.breakdown.reduce((acc, item) => acc + item.minUsd, 0);
      const sumMax = result.breakdown.reduce((acc, item) => acc + item.maxUsd, 0);
      expect(sumMin).toBe(result.minCostUsd);
      expect(sumMax).toBe(result.maxCostUsd);
      expect(result.scopeSummary).toContain(
        `$${result.minCostUsd.toLocaleString("en-US")} – $${result.maxCostUsd.toLocaleString("en-US")} USD`,
      );
      expect(result.estimateParam).not.toMatch(/@/);
    }
  });
});

