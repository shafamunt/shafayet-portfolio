import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowUpRight, FileText } from "lucide-react";

import { MdxContent } from "@/components/mdx-content";
import { Reveal } from "@/components/motion/reveal";
import { BlurReveal } from "@/components/motion/blur-reveal";
import { Badge } from "@/components/ui/badge";
import { buttonVariants } from "@/components/ui/button";
import { NewsletterSignup } from "@/components/writing/newsletter-signup";
import {
  formatWritingDate,
  getAdjacentWriting,
  getWriting,
  getWritingSlugs,
} from "@/lib/writing";
import { site } from "@/lib/site";
import { cn } from "@/lib/utils";

type PageProps = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return getWritingSlugs().map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const post = getWriting(slug);
  if (!post) return {};

  return {
    title: { absolute: `${post.title} — ${site.name}` },
    description: post.summary,
    openGraph: {
      title: post.title,
      description: post.summary,
      type: "article",
      publishedTime: post.date,
    },
  };
}

export default async function WritingPostPage({ params }: PageProps) {
  const { slug } = await params;
  const post = getWriting(slug);
  if (!post) notFound();

  const { prev, next } = getAdjacentWriting(slug);
  const demoMode = !process.env.BUTTONDOWN_API_KEY?.trim();

  return (
    <article className="container-page py-12 md:py-16">
      <Link
        href="/writing"
        className="group mb-10 inline-flex items-center gap-1.5 font-mono text-xs uppercase tracking-widest text-subtle transition-colors hover:text-foreground"
      >
        <ArrowLeft className="size-3.5 transition-transform duration-300 group-hover:-translate-x-0.5" />
        All writing
      </Link>

      <header className="mx-auto max-w-2xl">
        <div className="mb-5 flex flex-wrap items-center gap-3 font-mono text-[0.6875rem] uppercase tracking-widest text-subtle">
          <Badge variant="accent">{post.category}</Badge>
          <span>{formatWritingDate(post.date)}</span>
        </div>

        <BlurReveal
          text={post.title}
          as="h1"
          className="font-display text-display-md text-foreground md:text-display-lg"
        />

        <Reveal delay={0.2}>
          <p className="mt-6 text-lead text-muted">{post.summary}</p>
        </Reveal>

        {post.tags.length > 0 && (
          <Reveal delay={0.25}>
            <ul className="mt-6 flex flex-wrap gap-1.5">
              {post.tags.map((tag) => (
                <li key={tag}>
                  <Badge variant="outline">{tag}</Badge>
                </li>
              ))}
            </ul>
          </Reveal>
        )}

        {post.artifact && (
          <Reveal delay={0.3}>
            <a
              href={post.artifact.href}
              target={post.artifact.href.startsWith("http") ? "_blank" : undefined}
              rel={post.artifact.href.startsWith("http") ? "noreferrer noopener" : undefined}
              className={cn(buttonVariants({ variant: "outline" }), "mt-8")}
            >
              <FileText className="size-4" />
              {post.artifact.label}
              <ArrowUpRight className="size-4" />
            </a>
          </Reveal>
        )}
      </header>

      <Reveal delay={0.15}>
        <div className="mx-auto mt-12 max-w-2xl md:mt-16">
          <MdxContent source={post.body} />
        </div>
      </Reveal>

      <div className="mt-16 border-t border-border pt-12 md:mt-20">
        <NewsletterSignup demoMode={demoMode} />
      </div>

      <nav
        aria-label="Adjacent posts"
        className="mt-14 grid gap-4 border-t border-border pt-10 sm:grid-cols-2"
      >
        {prev && (
          <Link
            href={`/writing/${prev.slug}`}
            className="group rounded-card border border-border bg-surface/30 p-5 transition-colors hover:border-border-strong"
          >
            <p className="font-mono text-[0.6875rem] uppercase tracking-widest text-subtle">
              Previous
            </p>
            <p className="mt-2 font-display text-lg text-foreground group-hover:text-accent">
              {prev.title}
            </p>
          </Link>
        )}
        {next && (
          <Link
            href={`/writing/${next.slug}`}
            className="group rounded-card border border-border bg-surface/30 p-5 text-right transition-colors hover:border-border-strong sm:col-start-2"
          >
            <p className="font-mono text-[0.6875rem] uppercase tracking-widest text-subtle">
              Next
            </p>
            <p className="mt-2 font-display text-lg text-foreground group-hover:text-accent">
              {next.title}
            </p>
          </Link>
        )}
      </nav>
    </article>
  );
}
