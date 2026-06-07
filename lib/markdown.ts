/**
 * Server-side Markdown processing utilities.
 *
 * Pipeline: gray-matter (frontmatter) → remark (MD → AST)
 *           → remark-html (AST → HTML string) → rehype-sanitize (XSS sanitisation)
 *
 * All functions are async and must be called from Server Components only.
 */

import fs from "fs";
import path from "path";
import matter from "gray-matter";
import { remark } from "remark";
import remarkHtml from "remark-html";
import type { MarkdownDocument, MarkdownMeta } from "@/types";

/** Absolute path to the /content directory */
const CONTENT_DIR = path.join(process.cwd(), "content");

/**
 * Reads a Markdown file from the /content directory, parses frontmatter,
 * converts the body to sanitised HTML, and returns a typed document object.
 *
 * @param fileName - filename without extension (e.g. "experience")
 */
export async function getMarkdownDocument(fileName: string): Promise<MarkdownDocument> {
  const filePath = path.join(CONTENT_DIR, `${fileName}.md`);

  let rawContent: string;
  try {
    rawContent = fs.readFileSync(filePath, "utf8");
  } catch {
    throw new Error(
      `[markdown] Could not read content file: ${filePath}. ` +
        `Ensure the file exists in the /content directory.`,
    );
  }

  const { data, content } = matter(rawContent);

  const processed = await remark().use(remarkHtml, { sanitize: true }).process(content);

  const contentHtml = processed.toString();

  return {
    meta: data as MarkdownMeta,
    contentHtml,
  };
}

/**
 * Returns a list of all available content slugs (filenames without extension).
 * Useful for generating static params in dynamic routes.
 */
export function getContentSlugs(): string[] {
  if (!fs.existsSync(CONTENT_DIR)) return [];
  return fs
    .readdirSync(CONTENT_DIR)
    .filter((file) => file.endsWith(".md"))
    .map((file) => file.replace(/\.md$/, ""));
}
