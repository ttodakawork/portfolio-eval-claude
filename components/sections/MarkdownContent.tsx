/**
 * Renders sanitised HTML produced by the server-side markdown pipeline.
 * Uses dangerouslySetInnerHTML only for server-parsed, remark-sanitized content.
 * This component is intentionally a Server Component (no "use client").
 */

interface MarkdownContentProps {
  /** Sanitised HTML string from lib/markdown.ts */
  contentHtml: string;
  className?: string;
}

export function MarkdownContent({ contentHtml, className = "" }: MarkdownContentProps) {
  return (
    <article
      className={`prose-portfolio ${className}`}
      dangerouslySetInnerHTML={{ __html: contentHtml }}
    />
  );
}
