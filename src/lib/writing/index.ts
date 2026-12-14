import "server-only";

import { loadWritingPosts } from "./mdx-source";
import type { WritingCategory, WritingPost } from "./schema";

export type { WritingCategory, WritingPost } from "./schema";
export { WRITING_CATEGORIES, formatWritingDate } from "./schema";

let cache: WritingPost[] | null = null;

function all(): WritingPost[] {
  cache ??= loadWritingPosts();
  return cache;
}

function byDateDesc(a: WritingPost, b: WritingPost) {
  return b.date.localeCompare(a.date);
}

export function getAllWriting(): WritingPost[] {
  return [...all()].sort((a, b) => {
    if (a.featured !== b.featured) return a.featured ? -1 : 1;
    return byDateDesc(a, b);
  });
}

export function getWriting(slug: string): WritingPost | undefined {
  return all().find((p) => p.slug === slug);
}

export function getWritingSlugs(): string[] {
  return all().map((p) => p.slug);
}

export function getWritingByCategory(category: WritingCategory | "All"): WritingPost[] {
  const posts = getAllWriting();
  if (category === "All") return posts;
  return posts.filter((p) => p.category === category);
}

export function getAdjacentWriting(slug: string) {
  const list = getAllWriting();
  const i = list.findIndex((p) => p.slug === slug);
  if (i === -1) return { prev: undefined, next: undefined };
  return {
    prev: list[(i - 1 + list.length) % list.length],
    next: list[(i + 1) % list.length],
  };
}

