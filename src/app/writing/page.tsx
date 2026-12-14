import type { Metadata } from "next";

import { Reveal } from "@/components/motion/reveal";
import { BlurReveal } from "@/components/motion/blur-reveal";
import { NewsletterSignup } from "@/components/writing/newsletter-signup";
import { WritingExplorer } from "@/components/writing/writing-explorer";
import { WritingIntro } from "@/components/writing/writing-intro";
import { getAllWriting } from "@/lib/writing";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: `Writing — ${site.name}`,
  description: site.writing.intro,
};

function newsletterIsDemo() {
  return !process.env.BUTTONDOWN_API_KEY?.trim();
}

export default function WritingPage() {
  const posts = getAllWriting();
  const demoMode = newsletterIsDemo();

  return (
    <div className="container-page py-12 md:py-16">
      <header className="mb-12 max-w-3xl md:mb-16">
        <Reveal>
          <p className="eyebrow mb-4">Writing</p>
        </Reveal>
        <BlurReveal
          text="Notes from the lab."
          as="h1"
          className="font-display text-display-lg text-foreground"
        />
        <Reveal delay={0.15} className="mt-6">
          <WritingIntro />
        </Reveal>
      </header>

      <Reveal delay={0.05}>
        <NewsletterSignup demoMode={demoMode} className="mb-12 md:mb-16" />
      </Reveal>

      <section aria-labelledby="posts-heading">
        <Reveal>
          <h2 id="posts-heading" className="sr-only">
            Posts
          </h2>
        </Reveal>
        <WritingExplorer posts={posts} />
      </section>
    </div>
  );
}
