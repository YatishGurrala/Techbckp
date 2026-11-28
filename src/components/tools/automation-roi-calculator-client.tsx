"use client";

import Link from "next/link";
import { useMemo, useRef, useState } from "react";

import { trackClientEvent } from "@/lib/client-analytics";
import { externalLinks } from "@/lib/site-data";
import { formatUsd } from "@/lib/tools/app-cost-calculator";
import {
  calculateAutomationRoi,
  DEFAULT_AUTOMATION_ROI_INPUT,
  type AutomationRoiInput,
} from "@/lib/tools/automation-roi-calculator";

export function AutomationRoiCalculatorClient() {
  const [input, setInput] = useState<AutomationRoiInput>(DEFAULT_AUTOMATION_ROI_INPUT);
  const [copiedMessage, setCopiedMessage] = useState("");
  const hasTrackedUseRef = useRef(false);
  const hasTrackedCompleteRef = useRef(false);

  const result = useMemo(() => calculateAutomationRoi(input), [input]);

  function updateNumberField(key: keyof AutomationRoiInput, raw: string) {
    setCopiedMessage("");
    const parsed = raw === "" ? 0 : Number(raw);
    const value = Number.isFinite(parsed) ? parsed : 0;

    if (!hasTrackedUseRef.current) {
      hasTrackedUseRef.current = true;
      trackClientEvent("tool_used", { tool: "automation_roi_calculator" });
    }

    setInput((prev) => ({ ...prev, [key]: value }));
  }

  function markCompleted() {
    if (!hasTrackedCompleteRef.current) {
      hasTrackedCompleteRef.current = true;
      trackClientEvent("calculator_completed", {
        tool: "automation_roi_calculator",
        budget: result.recommendedBudgetOption,
      });
    }
  }

  async function handleCopySummary() {
    markCompleted();
    try {
      await navigator.clipboard.writeText(result.summaryText);
      setCopiedMessage("ROI summary copied to clipboard.");
    } catch {
      setCopiedMessage("Clipboard unavailable — expand the summary below to copy manually.");
    }
    trackClientEvent("result_copied", {
      tool: "automation_roi_calculator",
      budget: result.recommendedBudgetOption,
    });
  }

  function handleReset() {
    setInput(DEFAULT_AUTOMATION_ROI_INPUT);
    setCopiedMessage("");
  }

  const discussHref = `/contact?service=ai-automation&budget=${encodeURIComponent(result.recommendedBudgetOption)}&timeline=${encodeURIComponent("2-4 weeks")}&estimate=${encodeURIComponent(result.estimateParam)}&source=automation_roi_calculator`;

  const paybackText = !result.paybackAchievable
    ? "Not achieved"
    : result.paybackMonths === 0
      ? "Immediate"
      : `${result.paybackMonths} mo`;

  const roiText =
    result.firstYearRoiPercent === null ? "N/A" : `${result.firstYearRoiPercent}%`;

  return (
    <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
      {/* Left: Inputs */}
      <div className="space-y-6 rounded-2xl border border-outline-variant bg-surface-container-lowest p-6 md:p-8 lg:col-span-6">
        <div>
          <h2 className="text-headline-md text-on-background">Workflow Inputs</h2>
          <p className="mt-1 text-sm text-tertiary">
            Adjust team time and cost assumptions for the repetitive process you want to automate.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
          <div>
            <label htmlFor="roi-employees" className="mb-1.5 block text-xs font-bold uppercase tracking-wider text-on-surface-variant">
              Employees doing this task
            </label>
            <input
              id="roi-employees"
              type="number"
              min={0}
              max={10000}
              step={1}
              value={input.employees}
              onChange={(e) => updateNumberField("employees", e.target.value)}
              className="w-full rounded-lg border border-outline-variant bg-surface-container-lowest px-4 py-3 text-body-md text-on-background outline-none focus:border-primary-container"
            />
          </div>

          <div>
            <label htmlFor="roi-hours" className="mb-1.5 block text-xs font-bold uppercase tracking-wider text-on-surface-variant">
              Hours / employee / week
            </label>
            <input
              id="roi-hours"
              type="number"
              min={0}
              max={168}
              step={0.5}
              value={input.hoursPerEmployeePerWeek}
              onChange={(e) => updateNumberField("hoursPerEmployeePerWeek", e.target.value)}
              className="w-full rounded-lg border border-outline-variant bg-surface-container-lowest px-4 py-3 text-body-md text-on-background outline-none focus:border-primary-container"
            />
          </div>

          <div>
            <label htmlFor="roi-hourly-rate" className="mb-1.5 block text-xs font-bold uppercase tracking-wider text-on-surface-variant">
              Avg. hourly labor cost (USD)
            </label>
            <input
              id="roi-hourly-rate"
              type="number"
              min={0}
              max={1000}
              step={1}
              value={input.hourlyLaborCostUsd}
              onChange={(e) => updateNumberField("hourlyLaborCostUsd", e.target.value)}
              className="w-full rounded-lg border border-outline-variant bg-surface-container-lowest px-4 py-3 text-body-md text-on-background outline-none focus:border-primary-container"
            />
          </div>

          <div>
            <div className="mb-1.5 flex items-center justify-between">
              <label htmlFor="roi-coverage" className="text-xs font-bold uppercase tracking-wider text-on-surface-variant">
                Automatable portion (%)
              </label>
              <span className="text-xs font-bold text-primary-container">
                {result.sanitizedInput.automationPercent}%
              </span>
            </div>
            <input
              id="roi-coverage"
              type="range"
              min={0}
              max={100}
              step={5}
              value={result.sanitizedInput.automationPercent}
              onChange={(e) => updateNumberField("automationPercent", e.target.value)}
              className="mt-2 w-full accent-[#ff8400]"
            />
            <div className="mt-1 flex justify-between text-[11px] text-tertiary">
              <span>0%</span>
              <span>50%</span>
              <span>100%</span>
            </div>
          </div>

          <div>
            <label htmlFor="roi-impl-cost" className="mb-1.5 block text-xs font-bold uppercase tracking-wider text-on-surface-variant">
              One-time setup cost (USD)
            </label>
            <input
              id="roi-impl-cost"
              type="number"
              min={0}
              max={1000000}
              step={100}
              value={input.implementationCostUsd}
              onChange={(e) => updateNumberField("implementationCostUsd", e.target.value)}
              className="w-full rounded-lg border border-outline-variant bg-surface-container-lowest px-4 py-3 text-body-md text-on-background outline-none focus:border-primary-container"
            />
          </div>

          <div>
            <label htmlFor="roi-op-cost" className="mb-1.5 block text-xs font-bold uppercase tracking-wider text-on-surface-variant">
              Monthly operating cost (USD)
            </label>
            <input
              id="roi-op-cost"
              type="number"
              min={0}
              max={100000}
              step={10}
              value={input.monthlyOperatingCostUsd}
              onChange={(e) => updateNumberField("monthlyOperatingCostUsd", e.target.value)}
              className="w-full rounded-lg border border-outline-variant bg-surface-container-lowest px-4 py-3 text-body-md text-on-background outline-none focus:border-primary-container"
            />
            <p className="mt-1 text-[11px] text-tertiary">API usage, hosting, or automation tool fees.</p>
          </div>
        </div>

        <div className="flex justify-end border-t border-outline-variant pt-4">
          <button
            type="button"
            onClick={handleReset}
            className="text-xs font-semibold text-tertiary underline transition-colors hover:text-on-background"
          >
            Reset to example values
          </button>
        </div>
      </div>

      {/* Right: Results */}
      <aside className="lg:col-span-6">
        <div className="ambient-shadow space-y-6 rounded-2xl border border-outline-variant bg-surface-container-lowest p-6 md:p-8">
          <div>
            <p className="text-xs font-semibold uppercase tracking-widest text-primary-container">
              Annual Net Operating Savings
            </p>
            <div className="mt-2 text-3xl font-extrabold tracking-tight text-on-background sm:text-4xl">
              {formatUsd(result.annualNetSavingsUsd)}{" "}
              <span className="text-base font-semibold text-tertiary">/ year</span>
            </div>
            <p className="mt-1 text-xs font-medium text-on-surface-variant">
              Before one-time setup · Year-1 net benefit after setup:{" "}
              <span className="font-bold text-on-background">
                {formatUsd(result.firstYearNetBenefitUsd)}
              </span>
            </p>
            <p className="mt-1 text-xs text-tertiary">
              Illustrative capacity value reclaimed — not guaranteed cash cost reduction.
            </p>
          </div>

          {result.status === "negative" ? (
            <div
              role="status"
              className="rounded-lg border border-amber-300 bg-amber-50 p-4 text-xs leading-relaxed text-amber-950 dark:border-amber-700/60 dark:bg-amber-950/40 dark:text-amber-100"
            >
              <p className="font-semibold">Payback is not achieved under these inputs.</p>
              <p className="mt-1">
                {result.netMonthlySavingsUsd <= 0
                  ? "Monthly operating costs exceed or equal gross labor capacity saved. Simplify the workflow or reduce ongoing tool fees before automating."
                  : "Annual net savings are positive, but first-year return is still below the upfront setup cost. Consider a smaller v1 workflow scope."}
              </p>
            </div>
          ) : null}

          {result.status === "no_savings" ? (
            <div
              role="status"
              className="rounded-lg border border-outline-variant bg-surface-container-low p-4 text-xs text-tertiary"
            >
              Enter team size, weekly hours, hourly labor cost, and automatable percentage above zero to model potential savings.
            </div>
          ) : null}

          <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
            <div className="rounded-xl bg-surface-container-low p-4">
              <p className="text-[11px] font-semibold uppercase tracking-wider text-tertiary">
                Hours Saved / Mo
              </p>
              <p className="mt-1 text-xl font-extrabold text-on-background">
                {result.monthlyHoursSaved} hrs
              </p>
            </div>

            <div className="rounded-xl bg-surface-container-low p-4">
              <p className="text-[11px] font-semibold uppercase tracking-wider text-tertiary">
                Gross Savings / Mo
              </p>
              <p className="mt-1 text-xl font-extrabold text-on-background">
                {formatUsd(result.grossMonthlySavingsUsd)}
              </p>
            </div>

            <div className="rounded-xl bg-surface-container-low p-4">
              <p className="text-[11px] font-semibold uppercase tracking-wider text-tertiary">
                Net Savings / Mo
              </p>
              <p className="mt-1 text-xl font-extrabold text-on-background">
                {formatUsd(result.netMonthlySavingsUsd)}
              </p>
            </div>

            <div className="rounded-xl bg-surface-container-low p-4">
              <p className="text-[11px] font-semibold uppercase tracking-wider text-tertiary">
                Payback Period
              </p>
              <p className="mt-1 text-xl font-extrabold text-on-background">{paybackText}</p>
            </div>

            <div className="rounded-xl bg-surface-container-low p-4">
              <p className="text-[11px] font-semibold uppercase tracking-wider text-tertiary">
                First-Year ROI
              </p>
              <p className="mt-1 text-xl font-extrabold text-primary-container">{roiText}</p>
            </div>

            <div className="rounded-xl bg-surface-container-low p-4">
              <p className="text-[11px] font-semibold uppercase tracking-wider text-tertiary">
                Year-1 Net (After Setup)
              </p>
              <p className="mt-1 text-xl font-extrabold text-on-background">
                {formatUsd(result.firstYearNetBenefitUsd)}
              </p>
            </div>
          </div>

          <div className="rounded-lg border border-outline-variant bg-surface-container-low p-3.5 text-xs leading-relaxed text-tertiary">
            <span className="font-semibold text-on-background">Capacity vs. cash savings: </span>
            Labor savings represent reclaimed team hours valued at your hourly rate. Realized business impact depends on whether saved capacity goes toward revenue-generating work, avoided hiring, or faster delivery.
          </div>

          <div className="space-y-3">
            <Link
              href={discussHref}
              onClick={() => {
                markCompleted();
                trackClientEvent("cta_click", {
                  location: "automation_roi_calculator_primary",
                  tool: "automation_roi_calculator",
                  service: "AI Automation",
                  budget: result.recommendedBudgetOption,
                });
              }}
              className="flex w-full items-center justify-center rounded-lg bg-primary-container px-6 py-3.5 text-label-bold text-on-primary-container shadow transition-opacity hover:opacity-90"
            >
              Discuss Your Automation Project
            </Link>

            <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-3">
              <button
                type="button"
                onClick={handleCopySummary}
                className="inline-flex items-center justify-center gap-1.5 rounded-lg border border-outline-variant bg-surface-container-low px-4 py-2.5 text-xs font-semibold text-on-background transition-colors hover:border-primary-container"
              >
                <span className="material-symbols-outlined" style={{ fontSize: 16 }} aria-hidden>
                  content_copy
                </span>
                Copy Summary
              </button>

              <Link
                href="/services/ai-automation"
                className="inline-flex items-center justify-center rounded-lg border border-outline-variant bg-surface-container-lowest px-4 py-2.5 text-xs font-semibold text-on-background transition-colors hover:border-primary-container"
              >
                AI Automation Services
              </Link>

              <a
                href={externalLinks.calendly}
                target="_blank"
                rel="noreferrer"
                onClick={() => {
                  markCompleted();
                  trackClientEvent("booking_click", {
                    location: "automation_roi_calculator",
                    tool: "automation_roi_calculator",
                    service: "AI Automation",
                  });
                }}
                className="inline-flex items-center justify-center rounded-lg border border-on-background px-4 py-2.5 text-xs font-semibold text-on-background transition-colors hover:bg-surface-container"
              >
                Book Strategy Call
              </a>
            </div>

            {copiedMessage ? (
              <p aria-live="polite" className="text-xs font-medium text-primary">
                {copiedMessage}
              </p>
            ) : null}
          </div>

          <details className="rounded-lg border border-outline-variant bg-surface-container-low p-3 text-xs">
            <summary className="cursor-pointer font-semibold text-on-background">
              Preview copyable ROI summary
            </summary>
            <pre className="mt-2 whitespace-pre-wrap font-sans text-xs leading-relaxed text-tertiary">
              {result.summaryText}
            </pre>
          </details>
        </div>
      </aside>
    </div>
  );
}

