"use client";

import Link from "next/link";
import { useMemo, useRef, useState } from "react";

import { trackClientEvent } from "@/lib/client-analytics";
import { externalLinks } from "@/lib/site-data";
import {
  calculateAppCost,
  COMPLEXITY_OPTIONS,
  DEFAULT_APP_COST_INPUT,
  DESIGN_OPTIONS,
  FEATURE_OPTIONS,
  formatUsd,
  getValidPlatformsForProjectType,
  normalizeAppCostInput,
  PROJECT_TYPE_OPTIONS,
  type AppComplexity,
  type AppCostInput,
  type AppDesignLevel,
  type AppFeatureId,
  type AppPlatformOption,
  type AppProjectType,
} from "@/lib/tools/app-cost-calculator";

export function AppCostCalculatorClient() {
  const [input, setInput] = useState<AppCostInput>(DEFAULT_APP_COST_INPUT);
  const [copiedMessage, setCopiedMessage] = useState("");
  const hasTrackedUseRef = useRef(false);
  const hasTrackedCompleteRef = useRef(false);

  const validPlatforms = useMemo(
    () => getValidPlatformsForProjectType(input.projectType),
    [input.projectType],
  );
  const result = useMemo(() => calculateAppCost(input), [input]);

  function markUsed(next: AppCostInput) {
    if (!hasTrackedUseRef.current) {
      hasTrackedUseRef.current = true;
      trackClientEvent("tool_used", {
        tool: "app_cost_calculator",
        project_type: next.projectType,
        complexity: next.complexity,
      });
    }
  }

  function markCompleted() {
    if (!hasTrackedCompleteRef.current) {
      hasTrackedCompleteRef.current = true;
      trackClientEvent("calculator_completed", {
        tool: "app_cost_calculator",
        project_type: input.projectType,
        complexity: input.complexity,
        budget: result.recommendedBudgetOption,
        timeline: result.recommendedTimelineOption,
      });
    }
  }

  function updateInput(patch: Partial<AppCostInput>) {
    setCopiedMessage("");
    setInput((prev) => {
      const next = normalizeAppCostInput({ ...prev, ...patch });
      markUsed(next);
      return next;
    });
  }

  function toggleFeature(featureId: AppFeatureId) {
    setCopiedMessage("");
    setInput((prev) => {
      const exists = prev.features.includes(featureId);
      const nextFeatures = exists
        ? prev.features.filter((f) => f !== featureId)
        : [...prev.features, featureId];
      const next = normalizeAppCostInput({ ...prev, features: nextFeatures });
      markUsed(next);
      return next;
    });
  }

  function handleReset() {
    setInput(DEFAULT_APP_COST_INPUT);
    setCopiedMessage("");
  }

  async function handleCopyEstimate() {
    markCompleted();
    try {
      await navigator.clipboard.writeText(result.scopeSummary);
      setCopiedMessage("Project estimate copied to clipboard.");
    } catch {
      setCopiedMessage("Clipboard unavailable — you can select and copy the summary below.");
    }
    trackClientEvent("result_copied", {
      tool: "app_cost_calculator",
      project_type: input.projectType,
      complexity: input.complexity,
      budget: result.recommendedBudgetOption,
    });
  }

  const discussHref = `/contact?service=${encodeURIComponent(result.recommendedServiceSlug)}&budget=${encodeURIComponent(result.recommendedBudgetOption)}&timeline=${encodeURIComponent(result.recommendedTimelineOption)}&estimate=${encodeURIComponent(result.estimateParam)}&source=app_cost_calculator`;

  return (
    <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
      {/* Left: Calculator Controls */}
      <div className="space-y-8 rounded-2xl border border-outline-variant bg-surface-container-lowest p-6 md:p-8 lg:col-span-7">
        {/* 1. Project Type */}
        <fieldset>
          <legend className="mb-3 text-sm font-bold uppercase tracking-wider text-on-background">
            1. What are you building?
          </legend>
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
            {PROJECT_TYPE_OPTIONS.map((opt) => {
              const selected = input.projectType === opt.id;
              return (
                <button
                  key={opt.id}
                  type="button"
                  aria-pressed={selected}
                  onClick={() => updateInput({ projectType: opt.id as AppProjectType })}
                  className={
                    selected
                      ? "rounded-xl border-2 border-primary-container bg-primary-fixed/30 p-4 text-left transition-all"
                      : "rounded-xl border border-outline-variant bg-surface-container-lowest p-4 text-left transition-colors hover:border-primary-container"
                  }
                >
                  <p className="text-sm font-bold text-on-background">{opt.label}</p>
                  <p className="mt-1 text-xs text-tertiary">{opt.shortDesc}</p>
                </button>
              );
            })}
          </div>
        </fieldset>

        {/* 2. Target Platforms */}
        <fieldset>
          <legend className="mb-3 text-sm font-bold uppercase tracking-wider text-on-background">
            2. Target platform
          </legend>
          <div className="flex flex-wrap gap-2.5">
            {validPlatforms.map((plat) => {
              const selected = input.platform === plat.id;
              return (
                <button
                  key={plat.id}
                  type="button"
                  aria-pressed={selected}
                  onClick={() => updateInput({ platform: plat.id as AppPlatformOption })}
                  className={
                    selected
                      ? "rounded-lg border-2 border-primary-container bg-primary-fixed/30 px-4 py-2.5 text-sm font-semibold text-on-background"
                      : "rounded-lg border border-outline-variant bg-surface-container-lowest px-4 py-2.5 text-sm font-semibold text-tertiary transition-colors hover:border-primary-container hover:text-on-background"
                  }
                >
                  {plat.label}
                </button>
              );
            })}
          </div>
        </fieldset>

        {/* 3. Complexity */}
        <fieldset>
          <legend className="mb-3 text-sm font-bold uppercase tracking-wider text-on-background">
            3. Project complexity
          </legend>
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
            {COMPLEXITY_OPTIONS.map((comp) => {
              const selected = input.complexity === comp.id;
              return (
                <button
                  key={comp.id}
                  type="button"
                  aria-pressed={selected}
                  onClick={() => updateInput({ complexity: comp.id as AppComplexity })}
                  className={
                    selected
                      ? "rounded-xl border-2 border-primary-container bg-primary-fixed/30 p-4 text-left transition-all"
                      : "rounded-xl border border-outline-variant bg-surface-container-lowest p-4 text-left transition-colors hover:border-primary-container"
                  }
                >
                  <p className="text-sm font-bold text-on-background">{comp.label}</p>
                  <p className="mt-1 text-xs text-tertiary">{comp.description}</p>
                </button>
              );
            })}
          </div>
        </fieldset>

        {/* 4. Design Level */}
        <fieldset>
          <legend className="mb-3 text-sm font-bold uppercase tracking-wider text-on-background">
            4. Design &amp; UX depth
          </legend>
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
            {DESIGN_OPTIONS.map((des) => {
              const selected = input.design === des.id;
              return (
                <button
                  key={des.id}
                  type="button"
                  aria-pressed={selected}
                  onClick={() => updateInput({ design: des.id as AppDesignLevel })}
                  className={
                    selected
                      ? "rounded-xl border-2 border-primary-container bg-primary-fixed/30 p-4 text-left transition-all"
                      : "rounded-xl border border-outline-variant bg-surface-container-lowest p-4 text-left transition-colors hover:border-primary-container"
                  }
                >
                  <p className="text-sm font-bold text-on-background">{des.label}</p>
                  <p className="mt-1 text-xs text-tertiary">{des.description}</p>
                </button>
              );
            })}
          </div>
        </fieldset>

        {/* 5. Features & Engineering Requirements */}
        <fieldset>
          <legend className="mb-3 text-sm font-bold uppercase tracking-wider text-on-background">
            5. Required features &amp; deployment
          </legend>
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
            {FEATURE_OPTIONS.map((feat) => {
              const checked = input.features.includes(feat.id);
              return (
                <label
                  key={feat.id}
                  className={
                    checked
                      ? "flex cursor-pointer items-start gap-3 rounded-xl border-2 border-primary-container bg-primary-fixed/25 p-3.5 transition-all"
                      : "flex cursor-pointer items-start gap-3 rounded-xl border border-outline-variant bg-surface-container-lowest p-3.5 transition-colors hover:border-primary-container"
                  }
                >
                  <input
                    type="checkbox"
                    checked={checked}
                    onChange={() => toggleFeature(feat.id)}
                    className="mt-1 h-4 w-4 accent-[#ff8400]"
                  />
                  <div>
                    <p className="text-sm font-semibold text-on-background">{feat.label}</p>
                    <p className="mt-0.5 text-xs text-tertiary">{feat.description}</p>
                  </div>
                </label>
              );
            })}
          </div>
        </fieldset>

        <div className="flex justify-end border-t border-outline-variant pt-4">
          <button
            type="button"
            onClick={handleReset}
            className="text-xs font-semibold text-tertiary underline transition-colors hover:text-on-background"
          >
            Reset calculator to defaults
          </button>
        </div>
      </div>

      {/* Right: Live Estimate & Breakdown */}
      <aside className="lg:col-span-5">
        <div className="ambient-shadow sticky top-24 space-y-6 rounded-2xl border border-outline-variant bg-surface-container-lowest p-6 md:p-8">
          <div>
            <p className="text-xs font-semibold uppercase tracking-widest text-primary-container">
              Preliminary Estimate
            </p>
            <div className="mt-2 text-3xl font-extrabold tracking-tight text-on-background sm:text-4xl">
              {formatUsd(result.minCostUsd)} – {formatUsd(result.maxCostUsd)}
            </div>
            <p className="mt-1 text-xs text-tertiary">
              USD · Illustrative planning range — not a binding quotation.
            </p>
          </div>

          <div className="grid grid-cols-2 gap-3 rounded-xl bg-surface-container-low p-4">
            <div>
              <p className="text-[11px] font-semibold uppercase tracking-wider text-tertiary">
                Estimated Timeline
              </p>
              <p className="mt-1 text-base font-bold text-on-background">
                {result.minWeeks} – {result.maxWeeks} weeks
              </p>
            </div>
            <div>
              <p className="text-[11px] font-semibold uppercase tracking-wider text-tertiary">
                Best-Fit Track
              </p>
              <Link
                href={`/services/${result.recommendedServiceSlug}`}
                className="mt-1 inline-block text-sm font-bold text-primary-container hover:underline"
              >
                {result.recommendedServiceLabel} →
              </Link>
            </div>
          </div>

          {/* Transparent cost breakdown */}
          <div>
            <h2 className="mb-3 text-xs font-bold uppercase tracking-wider text-on-background">
              Cost Factor Breakdown
            </h2>
            <ul className="divide-y divide-outline-variant rounded-xl border border-outline-variant bg-surface-container-low/50">
              {result.breakdown.map((item) => (
                <li
                  key={`${item.category}-${item.label}`}
                  className="flex items-center justify-between gap-3 px-4 py-2.5 text-xs"
                >
                  <span className="font-medium text-on-background">{item.label}</span>
                  <span className="whitespace-nowrap font-semibold text-tertiary">
                    {formatUsd(item.minUsd)} – {formatUsd(item.maxUsd)}
                  </span>
                </li>
              ))}
            </ul>
          </div>

          {/* Actions */}
          <div className="space-y-3">
            <Link
              href={discussHref}
              onClick={() => {
                markCompleted();
                trackClientEvent("cta_click", {
                  location: "app_cost_calculator_primary",
                  tool: "app_cost_calculator",
                  service: result.recommendedServiceLabel,
                  budget: result.recommendedBudgetOption,
                });
              }}
              className="flex w-full items-center justify-center rounded-lg bg-primary-container px-6 py-3.5 text-label-bold text-on-primary-container shadow transition-opacity hover:opacity-90"
            >
              Discuss Your Project (Pre-Fill Brief)
            </Link>

            <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2">
              <button
                type="button"
                onClick={handleCopyEstimate}
                className="inline-flex items-center justify-center gap-1.5 rounded-lg border border-outline-variant bg-surface-container-low px-4 py-2.5 text-xs font-semibold text-on-background transition-colors hover:border-primary-container"
              >
                <span className="material-symbols-outlined" style={{ fontSize: 16 }} aria-hidden>
                  content_copy
                </span>
                Copy Estimate
              </button>

              <a
                href={externalLinks.calendly}
                target="_blank"
                rel="noreferrer"
                onClick={() => {
                  markCompleted();
                  trackClientEvent("booking_click", {
                    location: "app_cost_calculator",
                    tool: "app_cost_calculator",
                    service: result.recommendedServiceLabel,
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
              Preview copyable scope summary
            </summary>
            <pre className="mt-2 whitespace-pre-wrap font-sans text-xs leading-relaxed text-tertiary">
              {result.scopeSummary}
            </pre>
          </details>
        </div>
      </aside>
    </div>
  );
}

