import "server-only";

import fs from "node:fs";
import path from "node:path";
import matter from "gray-matter";

import {
  writingFrontmatterSchema,
  type WritingPost,
} from "./schema";

/**
 * Local MDX source for `content/writing/*.mdx`.
 * Files beginning with `_` are ignored (`_TEMPLATE.mdx`).
 */

const WRITING_DIR = path.join(process.cwd(), "content", "writing");

function readWritingFile(filename: string): WritingPost {
  const slug = filename.replace(/\.mdx?$/, "");
  const raw = fs.readFileSync(path.join(WRITING_DIR, filename), "utf8");
  const { data, content } = matter(raw);

  const parsed = writingFrontmatterSchema.safeParse(data);
  if (!parsed.success) {
    const issues = parsed.error.issues
      .map((i) => `  - ${i.path.join(".") || "(root)"}: ${i.message}`)
      .join("\n");
    throw new Error(`Invalid frontmatter in content/writing/${filename}:\n${issues}`);
  }

  return {
    ...parsed.data,
    slug,
    body: content.trim(),
  };
}

export function loadWritingPosts(): WritingPost[] {
  if (!fs.existsSync(WRITING_DIR)) return [];

  return fs
    .readdirSync(WRITING_DIR)
    .filter((f) => /\.mdx?$/.test(f) && !f.startsWith("_"))
    .map(readWritingFile)
    .filter((p) => !p.draft);
}
