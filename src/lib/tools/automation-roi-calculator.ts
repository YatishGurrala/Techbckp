import type { BUDGET_OPTIONS } from "@/lib/contact";
import { formatUsd } from "@/lib/tools/app-cost-calculator";

export const WEEKS_PER_MONTH = 52 / 12; // ~4.333 weeks per month

export type AutomationRoiInput = {
  employees: number;
  hoursPerEmployeePerWeek: number;
  hourlyLaborCostUsd: number;
  automationPercent: number;
  implementationCostUsd: number;
  monthlyOperatingCostUsd: number;
};

export type AutomationRoiStatus = "positive" | "break_even" | "negative" | "no_savings";

export type AutomationRoiResult = {
  sanitizedInput: AutomationRoiInput;
  monthlyManualHours: number;
  monthlyHoursSaved: number;
  grossMonthlySavingsUsd: number;
  netMonthlySavingsUsd: number;
  annualNetSavingsUsd: number;
  firstYearNetBenefitUsd: number;
  paybackMonths: number | null;
  paybackAchievable: boolean;
  firstYearRoiPercent: number | null;
  status: AutomationRoiStatus;
  recommendedBudgetOption: (typeof BUDGET_OPTIONS)[number];
  estimateParam: string;
  summaryText: string;
};

export const DEFAULT_AUTOMATION_ROI_INPUT: AutomationRoiInput = {
  employees: 3,
  hoursPerEmployeePerWeek: 6,
  hourlyLaborCostUsd: 35,
  automationPercent: 70,
  implementationCostUsd: 2000,
  monthlyOperatingCostUsd: 100,
};

function sanitizeNonNegative(value: number, max: number): number {
  if (!Number.isFinite(value) || value < 0) return 0;
  return Math.min(value, max);
}

function roundOneDecimal(value: number): number {
  return Math.round(value * 10) / 10;
}

export function sanitizeAutomationRoiInput(input: AutomationRoiInput): AutomationRoiInput {
  return {
    employees: Math.round(sanitizeNonNegative(input.employees, 10_000)),
    hoursPerEmployeePerWeek: sanitizeNonNegative(input.hoursPerEmployeePerWeek, 168),
    hourlyLaborCostUsd: sanitizeNonNegative(input.hourlyLaborCostUsd, 1_000),
    automationPercent: sanitizeNonNegative(input.automationPercent, 100),
    implementationCostUsd: sanitizeNonNegative(input.implementationCostUsd, 1_000_000),
    monthlyOperatingCostUsd: sanitizeNonNegative(input.monthlyOperatingCostUsd, 100_000),
  };
}

function mapImplementationBudget(implementationCostUsd: number): (typeof BUDGET_OPTIONS)[number] {
  if (implementationCostUsd <= 0) return "Not sure yet";
  if (implementationCostUsd < 2000) return "Under $2k";
  if (implementationCostUsd <= 5000) return "$2k - $5k";
  if (implementationCostUsd <= 10000) return "$5k - $10k";
  return "$10k+";
}

export function calculateAutomationRoi(rawInput: AutomationRoiInput): AutomationRoiResult {
  const input = sanitizeAutomationRoiInput(rawInput);

  const monthlyManualHours = roundOneDecimal(
    input.employees * input.hoursPerEmployeePerWeek * WEEKS_PER_MONTH,
  );
  const monthlyHoursSaved = roundOneDecimal(
    monthlyManualHours * (input.automationPercent / 100),
  );

  const grossMonthlySavingsUsd = Math.round(monthlyHoursSaved * input.hourlyLaborCostUsd);
  const netMonthlySavingsUsd = Math.round(grossMonthlySavingsUsd - input.monthlyOperatingCostUsd);
  const annualNetSavingsUsd = netMonthlySavingsUsd * 12;
  const firstYearNetBenefitUsd = annualNetSavingsUsd - Math.round(input.implementationCostUsd);

  let paybackMonths: number | null = null;
  let paybackAchievable = false;

  if (netMonthlySavingsUsd > 0) {
    paybackAchievable = true;
    paybackMonths =
      input.implementationCostUsd === 0
        ? 0
        : roundOneDecimal(input.implementationCostUsd / netMonthlySavingsUsd);
  }

  const totalFirstYearCost =
    input.implementationCostUsd + input.monthlyOperatingCostUsd * 12;
  const firstYearRoiPercent =
    totalFirstYearCost > 0
      ? Math.round((firstYearNetBenefitUsd / totalFirstYearCost) * 100)
      : null;

  let status: AutomationRoiStatus;
  if (monthlyHoursSaved === 0 && input.monthlyOperatingCostUsd === 0) {
    status = "no_savings";
  } else if (netMonthlySavingsUsd < 0 || firstYearNetBenefitUsd < 0) {
    status = "negative";
  } else if (firstYearNetBenefitUsd === 0) {
    status = "break_even";
  } else {
    status = "positive";
  }

  const paybackLabel = !paybackAchievable
    ? "Not achieved (net monthly savings <= $0)"
    : paybackMonths === 0
      ? "Immediate ($0 setup cost)"
      : `${paybackMonths} months`;

  const roiLabel =
    firstYearRoiPercent === null ? "N/A ($0 first-year cost)" : `${firstYearRoiPercent}%`;

  const estimateParam = `${monthlyHoursSaved} hrs/mo saved, Yr-1 net ${formatUsd(firstYearNetBenefitUsd)}`;

  const summaryText = [
    "Techbckp AI Automation ROI Estimate (Illustrative)",
    `Team & Task: ${input.employees} employee(s) × ${input.hoursPerEmployeePerWeek} hrs/week @ ${formatUsd(input.hourlyLaborCostUsd)}/hr`,
    `Estimated Automation Coverage: ${input.automationPercent}%`,
    `Implementation Cost: ${formatUsd(input.implementationCostUsd)} | Monthly Operating Cost: ${formatUsd(input.monthlyOperatingCostUsd)}/mo`,
    `Estimated Hours Saved: ${monthlyHoursSaved} hrs/month`,
    `Gross Monthly Labor Capacity Value: ${formatUsd(grossMonthlySavingsUsd)}/month`,
    `Net Monthly Operating Savings: ${formatUsd(netMonthlySavingsUsd)}/month`,
    `Annual Net Operating Savings (before setup): ${formatUsd(annualNetSavingsUsd)}/year`,
    `First-Year Net Benefit (after setup cost): ${formatUsd(firstYearNetBenefitUsd)}`,
    `Estimated Payback Period: ${paybackLabel}`,
    `Estimated First-Year ROI: ${roiLabel}`,
    "",
    "Note: Represents illustrative capacity value reclaimed rather than guaranteed direct cash reduction. Actual ROI depends on workflow stability and how saved team time is reallocated.",
  ].join("\n");

  return {
    sanitizedInput: input,
    monthlyManualHours,
    monthlyHoursSaved,
    grossMonthlySavingsUsd,
    netMonthlySavingsUsd,
    annualNetSavingsUsd,
    firstYearNetBenefitUsd,
    paybackMonths,
    paybackAchievable,
    firstYearRoiPercent,
    status,
    recommendedBudgetOption: mapImplementationBudget(input.implementationCostUsd),
    estimateParam,
    summaryText,
  };
}

