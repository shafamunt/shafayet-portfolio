import { Mail, FileText } from "lucide-react";

import { GithubIcon, LinkedinIcon, type IconComponent } from "@/components/icons";
import { expectedGraduation, graduationMonthYear } from "@/lib/resume";

/**
 * Single source of truth for everything about *you*.
 * The header, footer, hero, about page, metadata, sitemap and OG image all
 * read from here.
 */

export type SocialLink = {
  label: string;
  href: string;
  icon: IconComponent;
  handle?: string;
};

/** One line of the C++ struct rendered on the home page. */
export type StructField = {
  type: string;
  name: string;
  /** A string value is quoted when rendered; an array becomes a brace list. */
  value: string | string[];
};

/** Tab / OG title. Keep in sync with what recruiters should see first. */
export const documentTitle = "Shafayet Muntasir — Embedded · Firmware · Summer 2028";

/** Path under `public/`. Replace that one PDF to update every Resume link. */
const resumePath = "/resume/shafayet-muntasir-resume.pdf";

export const site = {
  // ── Identity ────────────────────────────────────────────────────────────
  name: "Shafayet Muntasir",
  firstName: "Shafayet",
  title: "Computer Engineering Student & Embedded Builder",
  documentTitle,
  headline: "Building where software meets silicon.",
  /** Short hero line — details live in the struct and case studies, not repeated prose. */
  intro:
    "Computer Engineering at Michigan. Firmware, hardware, and software that ships — open for Summer 2028 internships.",

  /** Compact role stack under the hero intro — recruiter scan in one line. */
  roleStack: [
    "Incoming Ford",
    "MDP HIL",
    "SE Intern",
    "MRacing DAQ",
  ],

  /**
   * Hiring target — when / what / where + a human signal.
   * Used near the hero intro and final contact surfaces (/contact, home CTA).
   * Keep out of the footer and About body so it is not repeated on every scroll.
   */
  openTo:
    "Summer 2028 · embedded, firmware, and automotive internships · nationwide. I read everything.",

  /**
   * Homepage embed (not a background) — the scroll-down track film from the
   * MRacing team site. Swap files under `public/videos/` to update.
   */
  showcaseVideo: {
    src: "/videos/mracing-hero.mp4",
    poster: "/videos/mracing-hero-poster.jpg",
    caption: "MRacing FSAE team film (public team site).",
    credit: "mracing.engin.umich.edu",
    creditHref: "https://www.mracing.engin.umich.edu/",
  },

  /**
   * Cycled under the hero name. Lead with the silicon line; keep the set short
   * so the first viewport stays scannable.
   */
  headlinePhrases: [
    "building where software meets silicon.",
    "writing firmware for a Formula SAE car.",
    "shipping platforms schools actually use.",
  ],

  location: "Ann Arbor, MI",
  email: "shafam@umich.edu",

  // ── The C++ struct card on the home page ────────────────────────────────
  structName: "Shafayet",
  structFields: [
    { type: "std::string", name: "major", value: "Computer Engineering" },
    { type: "std::string", name: "school", value: "University of Michigan" },
    { type: "std::string", name: "graduation", value: graduationMonthYear },
    { type: "std::string", name: "target", value: "Summer 2028" },
    { type: "std::string", name: "focus", value: "Embedded · Firmware · Automotive" },
    {
      type: "std::vector<std::string>",
      name: "now",
      value: ["Ford SCA", "MDP HIL", "MRacing"],
    },
  ] satisfies StructField[],

  // ── About page bio (personal — role chronology lives on /experience) ───
  bio: [
    "I'm a Computer Engineering student at the University of Michigan. I like the path from a breadboard or schema to something that has to work on Monday — lap-trigger sensing on MRacing FSAE, a school platform in production, and board practice at MESH.",
    "Away from course projects: Formula SAE design reviews, ITS shift lead work, and figuring out what belongs on a board versus in software. Roles and dates are on Experience; this page is the rest of it.",
    "Ann Arbor, MI — shafam@umich.edu.",
  ],
  // ── URLs ────────────────────────────────────────────────────────────────
  /** No trailing slash. Overridden by NEXT_PUBLIC_SITE_URL in production. */
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "https://shafam.dev",
  resumePath,

  // ── Social ──────────────────────────────────────────────────────────────
  socials: [
    {
      label: "GitHub",
      href: "https://github.com/shafamunt",
      icon: GithubIcon,
      handle: "@shafamunt",
    },
    {
      label: "LinkedIn",
      href: "https://www.linkedin.com/in/shafayetmuntasir",
      icon: LinkedinIcon,
      handle: "in/shafayetmuntasir",
    },
    {
      label: "Email",
      href: "mailto:shafam@umich.edu",
      icon: Mail,
      handle: "shafam@umich.edu",
    },
    {
      label: "Resume",
      href: resumePath,
      icon: FileText,
      handle: "PDF",
    },
  ] satisfies SocialLink[],

  // ── Personal blog + email list ──────────────────────────────────────────
  /**
   * Open personal surface (Skylar-style): post whatever you want — tech, life,
   * opinions, photos-as-words. Project case studies stay on /projects.
   * Wire BUTTONDOWN_API_KEY to leave newsletter demo mode.
   */
  blog: {
    title: "An open record.",
    intro:
      "A personal blog — things I want to write down: builds, Ann Arbor life, whatever sticks.",
    introMore: [
      "This is not a resume dump. /projects stays the hiring surface; /blog is for the rest of it — unfinished thoughts, status notes, and anything I feel like posting.",
      "Categories are freeform. Invent a label when you need one. The email list below is optional and infrequent — demo mode until a list provider is wired.",
    ],
  },
  newsletter: {
    name: "Email list",
    headline: "Join the email list",
    blurb: "Get a ping when I publish something here. No daily drip.",
    /** Buttondown tag applied on real subscribe. */
    tag: "blog",
  },

  // ── Navigation ──────────────────────────────────────────────────────────
  nav: [
    { label: "Experience", href: "/experience" },
    { label: "Projects", href: "/projects" },
    { label: "Blog", href: "/blog" },
    { label: "About", href: "/about" },
    { label: "Contact", href: "/contact" },
  ],
} as const;

export type Site = typeof site;

/** Person JSON-LD from facts already on the site — no phone, no photo. */
export function personJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "Person",
    name: site.name,
    url: site.url,
    email: site.email,
    jobTitle: site.title,
    homeLocation: {
      "@type": "Place",
      name: site.location,
    },
    alumniOf: {
      "@type": "CollegeOrUniversity",
      name: "University of Michigan",
    },
    description: `${site.title}. ${expectedGraduation}.`,
    sameAs: [
      "https://github.com/shafamunt",
      "https://www.linkedin.com/in/shafayetmuntasir",
    ],
  };
}
