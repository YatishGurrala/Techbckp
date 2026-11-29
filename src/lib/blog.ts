import fs from "node:fs";
import path from "node:path";
import { cache } from "react";

import matter from "gray-matter";
import { remark } from "remark";
import html from "remark-html";

export type BlogFaq = {
  q: string;
  a: string;
};

export type BlogMeta = {
  slug: string;
  title: string;
  seoTitle?: string;
  excerpt: string;
  date: string;
  category: string;
  readTime: string;
  author: string;
  faqs?: BlogFaq[];
};

export type BlogPost = BlogMeta & {
  contentHtml: string;
};

const postsDirectory = path.join(process.cwd(), "content", "blog");

// Keep backwards compatibility for previously shared links.
const SLUG_ALIASES: Record<string, string> = {
  "from-idea-to-mvp-in-45-days": "30-day-mvp-development-system",
};

function normalizeSlug(value: string): string {
  const decoded = decodeURIComponent(String(value || "")).trim();
  const normalized = decoded.replace(/^\/+/, "").replace(/^blog\//, "").replace(/\/+$/, "");
  return SLUG_ALIASES[normalized] ?? normalized;
}

function normalizeDate(value: unknown): string {
  if (value instanceof Date && !Number.isNaN(value.getTime())) {
    return value.toISOString().slice(0, 10);
  }
  const str = String(value ?? "").trim();
  if (!str) return "";
  if (/^\d{4}-\d{2}-\d{2}$/.test(str)) return str;
  const parsed = new Date(str);
  if (!Number.isNaN(parsed.getTime())) {
    return parsed.toISOString().slice(0, 10);
  }
  return str;
}

function parseFaqs(raw: unknown): BlogFaq[] | undefined {
  if (!Array.isArray(raw)) return undefined;
  const valid = raw
    .map((item) => {
      if (!item || typeof item !== "object") return null;
      const record = item as Record<string, unknown>;
      const q = String(record.q ?? "").trim();
      const a = String(record.a ?? "").trim();
      return q && a ? { q, a } : null;
    })
    .filter((item): item is BlogFaq => Boolean(item));
  return valid.length > 0 ? valid : undefined;
}

function sortByDateDesc(a: BlogMeta, b: BlogMeta): number {
  if (a.date === b.date) return a.slug.localeCompare(b.slug);
  return a.date < b.date ? 1 : -1;
}

function splitTableRow(line: string): string[] {
  const trimmed = line.trim().replace(/^\|/, "").replace(/\|$/, "");
  return trimmed.split("|").map((cell) => cell.trim());
}

function isTableSeparatorLine(line: string): boolean {
  const trimmed = line.trim();
  if (!trimmed.includes("|")) return false;
  const cells = splitTableRow(trimmed);
  return cells.length >= 2 && cells.every((cell) => /^:?-{3,}:?$/.test(cell));
}

async function renderInlineMarkdown(text: string): Promise<string> {
  const processed = await remark().use(html).process(text);
  return processed
    .toString()
    .trim()
    .replace(/^<p>/, "")
    .replace(/<\/p>$/, "");
}

/**
 * Zero-dependency GFM pipe-table renderer that preserves remark-html sanitization
 * for all cell content while outputting responsive scrollable HTML tables.
 */
export async function renderMarkdownWithTables(markdown: string): Promise<string> {
  const lines = markdown.split(/\r?\n/);
  const outputLines: string[] = [];
  const renderedTables: string[] = [];

  let i = 0;
  while (i < lines.length) {
    const line = lines[i];
    const nextLine = lines[i + 1];

    if (
      line.includes("|") &&
      nextLine !== undefined &&
      isTableSeparatorLine(nextLine)
    ) {
      const headers = splitTableRow(line);
      i += 2;
      const bodyRows: string[][] = [];
      while (i < lines.length && lines[i].trim() !== "" && lines[i].includes("|")) {
        bodyRows.push(splitTableRow(lines[i]));
        i += 1;
      }

      const headerHtml = (
        await Promise.all(
          headers.map(async (cell) => `<th>${await renderInlineMarkdown(cell)}</th>`),
        )
      ).join("");

      const rowsHtml = (
        await Promise.all(
          bodyRows.map(async (row) => {
            const cells = await Promise.all(
              headers.map(
                async (_, colIndex) =>
                  `<td>${await renderInlineMarkdown(row[colIndex] ?? "")}</td>`,
              ),
            );
            return `<tr>${cells.join("")}</tr>`;
          }),
        )
      ).join("");

      const tableIndex = renderedTables.length;
      renderedTables.push(
        `<div class="blog-table-wrap"><table><thead><tr>${headerHtml}</tr></thead><tbody>${rowsHtml}</tbody></table></div>`,
      );
      outputLines.push("", `TECHBCKPTABLEPLACEHOLDER${tableIndex}END`, "");
    } else {
      outputLines.push(line);
      i += 1;
    }
  }

  const processed = await remark().use(html).process(outputLines.join("\n"));
  let contentHtml = processed.toString();

  renderedTables.forEach((tableHtml, idx) => {
    contentHtml = contentHtml.replace(
      `<p>TECHBCKPTABLEPLACEHOLDER${idx}END</p>`,
      tableHtml,
    );
  });

  return contentHtml;
}

function readMarkdownPosts(): BlogMeta[] {
  if (!fs.existsSync(postsDirectory)) return [];

  return fs
    .readdirSync(postsDirectory)
    .filter((file) => file.endsWith(".md"))
    .map((file) => {
      const slug = normalizeSlug(file.replace(/\.md$/, ""));
      const fullPath = path.join(postsDirectory, file);
      const fileContents = fs.readFileSync(fullPath, "utf8");
      const { data } = matter(fileContents);

      return {
        slug,
        title: String(data.title ?? slug),
        seoTitle: data.seoTitle ? String(data.seoTitle) : undefined,
        excerpt: String(data.excerpt ?? ""),
        date: normalizeDate(data.date),
        category: String(data.category ?? "General"),
        readTime: String(data.readTime ?? "5 min read"),
        author: String(data.author ?? "Techbckp Team"),
        faqs: parseFaqs(data.faqs),
      };
    })
    .sort(sortByDateDesc);
}

async function readMarkdownPostBySlug(slug: string): Promise<BlogPost | null> {
  const normalizedSlug = normalizeSlug(slug);
  const fullPath = path.join(postsDirectory, `${normalizedSlug}.md`);
  if (!fs.existsSync(fullPath)) return null;

  const fileContents = fs.readFileSync(fullPath, "utf8");
  const { data, content } = matter(fileContents);
  const contentHtml = await renderMarkdownWithTables(content);

  return {
    slug: normalizedSlug,
    title: String(data.title ?? slug),
    seoTitle: data.seoTitle ? String(data.seoTitle) : undefined,
    excerpt: String(data.excerpt ?? ""),
    date: normalizeDate(data.date),
    category: String(data.category ?? "General"),
    readTime: String(data.readTime ?? "5 min read"),
    author: String(data.author ?? "Techbckp Team"),
    faqs: parseFaqs(data.faqs),
    contentHtml,
  };
}

export const getSortedPosts = cache(async (): Promise<BlogMeta[]> => {
  return readMarkdownPosts();
});

export const getPostBySlug = cache(async (slug: string): Promise<BlogPost> => {
  const normalizedSlug = normalizeSlug(slug);
  const markdownPost = await readMarkdownPostBySlug(normalizedSlug);

  if (!markdownPost) {
    throw new Error(`Post not found: ${normalizedSlug}`);
  }

  return markdownPost;
});
