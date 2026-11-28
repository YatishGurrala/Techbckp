import { describe, expect, it } from "vitest";

import {
  calculateAutomationRoi,
  DEFAULT_AUTOMATION_ROI_INPUT,
} from "@/lib/tools/automation-roi-calculator";

describe("automation-roi-calculator", () => {
  it("computes positive monthly savings, payback period, and first-year ROI accurately", () => {
    const res = calculateAutomationRoi(DEFAULT_AUTOMATION_ROI_INPUT);

    // 3 * 6 * (52/12) = 78 hrs/mo manual; 70% = 54.6 hrs/mo saved
    expect(res.monthlyManualHours).toBe(78);
    expect(res.monthlyHoursSaved).toBe(54.6);
    // 54.6 * $35 = $1,911 gross; - $100 operating = $1,811 net/month
    expect(res.grossMonthlySavingsUsd).toBe(1911);
    expect(res.netMonthlySavingsUsd).toBe(1811);
    expect(res.annualNetSavingsUsd).toBe(21732);
    expect(res.firstYearNetBenefitUsd).toBe(19732);
    expect(res.paybackAchievable).toBe(true);
    expect(res.paybackMonths).toBe(1.1);
    expect(res.firstYearRoiPercent).toBeGreaterThan(500);
    expect(res.status).toBe("positive");
    expect(res.summaryText).toContain("capacity value reclaimed");
    expect(res.summaryText).toContain("Annual Net Operating Savings (before setup): $21,732/year");
    expect(res.summaryText).toContain("First-Year Net Benefit (after setup cost): $19,732");
    expect(res.estimateParam).not.toMatch(/@/);
  });

  it("handles zero inputs cleanly without NaN or Infinity", () => {
    const res = calculateAutomationRoi({
      employees: 0,
      hoursPerEmployeePerWeek: 0,
      hourlyLaborCostUsd: 0,
      automationPercent: 0,
      implementationCostUsd: 0,
      monthlyOperatingCostUsd: 0,
    });

    expect(res.monthlyHoursSaved).toBe(0);
    expect(res.netMonthlySavingsUsd).toBe(0);
    expect(res.paybackAchievable).toBe(false);
    expect(res.paybackMonths).toBeNull();
    expect(res.firstYearRoiPercent).toBeNull();
    expect(res.status).toBe("no_savings");
  });

  it("handles negative returns and non-achievable payback honestly", () => {
    const res = calculateAutomationRoi({
      employees: 1,
      hoursPerEmployeePerWeek: 1,
      hourlyLaborCostUsd: 20,
      automationPercent: 50,
      implementationCostUsd: 3000,
      monthlyOperatingCostUsd: 250,
    });

    // ~2.2 hrs/mo * $20 = $44 gross - $250 operating = -$206 net/month
    expect(res.netMonthlySavingsUsd).toBeLessThan(0);
    expect(res.annualNetSavingsUsd).toBeLessThan(0);
    expect(res.paybackAchievable).toBe(false);
    expect(res.paybackMonths).toBeNull();
    expect(res.status).toBe("negative");
    expect(res.summaryText).toContain("Not achieved");
  });

  it("handles zero implementation cost with positive net monthly savings", () => {
    const res = calculateAutomationRoi({
      employees: 2,
      hoursPerEmployeePerWeek: 5,
      hourlyLaborCostUsd: 40,
      automationPercent: 50,
      implementationCostUsd: 0,
      monthlyOperatingCostUsd: 50,
    });

    expect(res.paybackAchievable).toBe(true);
    expect(res.paybackMonths).toBe(0);
    expect(res.status).toBe("positive");
    expect(res.summaryText).toContain("Immediate");
  });

  it("never reports immediate payback when implementation cost is zero and net monthly savings are zero or negative", () => {
    const zeroSavings = calculateAutomationRoi({
      employees: 2,
      hoursPerEmployeePerWeek: 0,
      hourlyLaborCostUsd: 40,
      automationPercent: 50,
      implementationCostUsd: 0,
      monthlyOperatingCostUsd: 0,
    });
    expect(zeroSavings.netMonthlySavingsUsd).toBe(0);
    expect(zeroSavings.paybackAchievable).toBe(false);
    expect(zeroSavings.paybackMonths).toBeNull();
    expect(zeroSavings.summaryText).not.toContain("Immediate");
    expect(zeroSavings.summaryText).toContain("Not achieved");

    const negativeSavings = calculateAutomationRoi({
      employees: 1,
      hoursPerEmployeePerWeek: 1,
      hourlyLaborCostUsd: 20,
      automationPercent: 50,
      implementationCostUsd: 0,
      monthlyOperatingCostUsd: 200,
    });
    expect(negativeSavings.netMonthlySavingsUsd).toBeLessThan(0);
    expect(negativeSavings.paybackAchievable).toBe(false);
    expect(negativeSavings.paybackMonths).toBeNull();
    expect(negativeSavings.status).toBe("negative");
    expect(negativeSavings.summaryText).not.toContain("Immediate");
    expect(negativeSavings.summaryText).toContain("Not achieved");
  });

  it("clamps negative and out-of-range inputs safely", () => {
    const res = calculateAutomationRoi({
      employees: -5,
      hoursPerEmployeePerWeek: 999,
      hourlyLaborCostUsd: -10,
      automationPercent: 180,
      implementationCostUsd: Number.NaN,
      monthlyOperatingCostUsd: -50,
    });

    expect(res.sanitizedInput.employees).toBe(0);
    expect(res.sanitizedInput.hoursPerEmployeePerWeek).toBe(168);
    expect(res.sanitizedInput.hourlyLaborCostUsd).toBe(0);
    expect(res.sanitizedInput.automationPercent).toBe(100);
    expect(res.sanitizedInput.implementationCostUsd).toBe(0);
    expect(res.sanitizedInput.monthlyOperatingCostUsd).toBe(0);
  });
});

