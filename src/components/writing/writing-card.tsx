import Link from "next/link";
import { ArrowUpRight, FileText } from "lucide-react";

import { Badge } from "@/components/ui/badge";
import { formatWritingDate, type WritingPost } from "@/lib/writing/schema";
import { cn } from "@/lib/utils";

export function WritingCard({
  post,
  className,
}: {
  post: WritingPost;
  className?: string;
}) {
  const href = `/writing/${post.slug}`;

  return (
    <article
      className={cn(
        "group relative flex h-full flex-col overflow-hidden rounded-card border border-border bg-surface/40 p-5 transition-all duration-500 ease-[var(--ease-out-expo)] hover:-translate-y-1 hover:border-border-strong hover:shadow-lift md:p-6",
        className,
      )}
    >
      <div className="mb-3 flex flex-wrap items-center gap-2 font-mono text-[0.6875rem] uppercase tracking-wider text-subtle">
        <Badge variant="accent">{post.category}</Badge>
        <span>{formatWritingDate(post.date)}</span>
        {post.featured && (
          <>
            <span aria-hidden>·</span>
            <span>Featured</span>
          </>
        )}
      </div>

      <h3 className="font-display text-2xl leading-tight tracking-tight text-foreground md:text-[1.65rem]">
        {post.title}
      </h3>

      <p className="mt-3 line-clamp-3 flex-1 text-sm leading-relaxed text-muted">
        {post.summary}
      </p>

      {post.tags.length > 0 && (
        <ul className="mt-4 flex flex-wrap gap-1.5">
          {post.tags.slice(0, 4).map((tag) => (
            <li key={tag}>
              <Badge variant="outline">{tag}</Badge>
            </li>
          ))}
        </ul>
      )}

      <div className="mt-5 flex items-center justify-between gap-4 pt-1">
        <span className="inline-flex items-center gap-1.5 text-sm font-medium text-foreground">
          Read
          <ArrowUpRight className="size-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
        </span>

        {post.artifact && (
          <a
            href={post.artifact.href}
            target={post.artifact.href.startsWith("http") ? "_blank" : undefined}
            rel={post.artifact.href.startsWith("http") ? "noreferrer noopener" : undefined}
            className="relative z-20 inline-flex items-center gap-1.5 font-mono text-[0.6875rem] uppercase tracking-widest text-subtle transition-colors hover:text-foreground"
          >
            <FileText className="size-3.5" strokeWidth={1.75} />
            {post.artifact.label}
          </a>
        )}
      </div>

      <Link href={href} className="absolute inset-0 z-10" aria-label={`${post.title} — read`}>
        <span className="sr-only">{post.title}</span>
      </Link>
    </article>
  );
}
