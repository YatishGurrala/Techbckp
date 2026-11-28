"use client";

import Link from "next/link";
import { useMemo, useState } from "react";

import type { FreeToolItem } from "@/lib/tools/catalog";

type ToolsDirectoryProps = {
  tools: FreeToolItem[];
};

export function ToolsDirectory({ tools }: ToolsDirectoryProps) {
  const [query, setQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState<string>("All");

  const categories = useMemo(() => {
    const discovered = Array.from(new Set(tools.map((t) => t.category)));
    return ["All", ...discovered];
  }, [tools]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return tools.filter((tool) => {
      const matchesCategory =
        selectedCategory === "All" || tool.category === selectedCategory;
      if (!matchesCategory) return false;
      if (!q) return true;
      return (
        tool.name.toLowerCase().includes(q) ||
        tool.description.toLowerCase().includes(q) ||
        tool.targetUseCase.toLowerCase().includes(q) ||
        tool.relatedServiceLabel.toLowerCase().includes(q)
      );
    });
  }, [query, selectedCategory, tools]);

  return (
    <section className="page-wrap pb-section-gap">
      <div className="mb-8 flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
        <div className="relative max-w-md flex-1">
          <label htmlFor="tools-search" className="sr-only">
            Search free tools
          </label>
          <span
            className="material-symbols-outlined pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-tertiary"
            style={{ fontSize: 20 }}
            aria-hidden
          >
            search
          </span>
          <input
            id="tools-search"
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search calculators by goal or category..."
            className="w-full rounded-lg border border-outline-variant bg-surface-container-lowest py-3 pl-11 pr-4 text-sm text-on-background outline-none transition-colors focus:border-primary-container"
          />
        </div>

        <div className="flex flex-wrap gap-2" role="group" aria-label="Filter tools by category">
          {categories.map((category) => {
            const active = selectedCategory === category;
            return (
              <button
                key={category}
                type="button"
                aria-pressed={active}
                onClick={() => setSelectedCategory(category)}
                className={
                  active
                    ? "rounded-full bg-primary-fixed px-4 py-2 text-xs font-semibold text-on-primary-fixed-variant"
                    : "rounded-full border border-outline-variant bg-surface-container-lowest px-4 py-2 text-xs font-semibold text-tertiary transition-colors hover:border-primary-container hover:text-on-background"
                }
              >
                {category}
              </button>
            );
          })}
        </div>
      </div>

      {filtered.length > 0 ? (
        <div className="grid grid-cols-1 gap-gutter md:grid-cols-2">
          {filtered.map((tool) => (
            <article
              key={tool.slug}
              className="ambient-shadow flex flex-col justify-between rounded-xl border border-outline-variant bg-surface-container-lowest p-stack-lg transition-colors hover:border-primary-container"
            >
              <div>
                <div className="mb-4 flex items-center justify-between gap-3">
                  <div className="inline-flex h-12 w-12 items-center justify-center rounded-lg bg-primary-fixed text-on-primary-fixed-variant">
                    <span className="material-symbols-outlined" aria-hidden>
                      {tool.icon}
                    </span>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="rounded-full bg-surface-container px-3 py-1 text-xs font-semibold text-on-surface-variant">
                      {tool.category}
                    </span>
                    <span className="rounded-full bg-tertiary-fixed px-3 py-1 text-xs font-semibold text-on-tertiary-fixed">
                      Free · {tool.estimatedTime}
                    </span>
                  </div>
                </div>

                <h2 className="text-headline-md text-on-background">{tool.name}</h2>
                <p className="mt-2 text-body-md text-tertiary">{tool.description}</p>

                <div className="mt-4 rounded-lg bg-surface-container-low p-3.5 text-xs text-on-surface-variant">
                  <span className="font-semibold text-on-background">Best for: </span>
                  {tool.targetUseCase}
                </div>
              </div>

              <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-outline-variant pt-5">
                <Link
                  href={tool.href}
                  className="inline-flex items-center gap-2 rounded-lg bg-primary-container px-5 py-2.5 text-label-bold text-on-primary-container transition-opacity hover:opacity-90"
                >
                  Launch Calculator
                  <span className="material-symbols-outlined" style={{ fontSize: 18 }} aria-hidden>
                    arrow_forward
                  </span>
                </Link>
                <Link
                  href={`/services/${tool.relatedServiceSlug}`}
                  className="text-xs font-semibold text-tertiary transition-colors hover:text-primary-container"
                >
                  Related: {tool.relatedServiceLabel} →
                </Link>
              </div>
            </article>
          ))}
        </div>
      ) : (
        <div className="rounded-xl border border-outline-variant bg-surface-container-lowest p-10 text-center">
          <p className="text-body-md text-tertiary">No free tools match &ldquo;{query}&rdquo;.</p>
          <button
            type="button"
            onClick={() => {
              setQuery("");
              setSelectedCategory("All");
            }}
            className="mt-4 rounded-lg border border-on-background px-4 py-2 text-xs font-semibold text-on-background hover:bg-surface-container"
          >
            Reset search
          </button>
        </div>
      )}
    </section>
  );
}

