"use client";

import { useMemo, useState } from "react";

import { BlogCard } from "@/components/blog/blog-card";
import { EmptyState } from "@/components/empty-state";
import type { WritingPost } from "@/lib/writing/schema";
import { cn } from "@/lib/utils";

type Filter = "All" | string;

export function BlogExplorer({ posts }: { posts: WritingPost[] }) {
  const [filter, setFilter] = useState<Filter>("All");

  const filters = useMemo(() => {
    const present = [...new Set(posts.map((p) => p.category))].sort((a, b) =>
      a.localeCompare(b),
    );
    return ["All" as const, ...present];
  }, [posts]);

  const visible = useMemo(
    () => (filter === "All" ? posts : posts.filter((p) => p.category === filter)),
    [filter, posts],
  );

  if (posts.length === 0) {
    return (
      <EmptyState
        title="No posts yet"
        hint="Copy content/blog/_TEMPLATE.mdx, write whatever you want, and it shows up here."
      />
    );
  }

  return (
    <div>
      <div
        role="tablist"
        aria-label="Filter posts by category"
        className="mb-8 flex flex-wrap gap-2"
      >
        {filters.map((item) => {
          const active = item === filter;
          return (
            <button
              key={item}
              type="button"
              role="tab"
              aria-selected={active}
              onClick={() => setFilter(item)}
              className={cn(
                "rounded-xl border px-3.5 py-2 font-mono text-[0.6875rem] uppercase tracking-widest transition-colors",
                active
                  ? "border-accent bg-accent text-accent-foreground"
                  : "border-border bg-surface/40 text-muted hover:border-border-strong hover:text-foreground",
              )}
            >
              {item}
            </button>
          );
        })}
      </div>

      {visible.length === 0 ? (
        <p className="rounded-card border border-dashed border-border px-6 py-16 text-center text-muted">
          No posts in this category yet.
        </p>
      ) : (
        <ul className="grid gap-5 md:grid-cols-2">
          {visible.map((post) => (
            <li key={post.slug}>
              <BlogCard post={post} />
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
