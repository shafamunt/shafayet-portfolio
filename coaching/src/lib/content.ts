/**
 * Edit this file to change copy, pricing, and links.
 */

export const coaching = {
  /** Product / domain mark shown in the hero. */
  brand: "Cold Apply",
  domainLabel: "coldapply.dev",
  name: "Shafayet Muntasir",
  shortName: "Shafayet",
  title: "Software engineering internship coaching",
  documentTitle: "Cold Apply — Internship coaching with Shafayet Muntasir",
  description:
    "1:1 software engineering internship coaching with Shafayet Muntasir. Resume, interviews, applications, and projects from someone currently landing the roles. Book a free intro call.",

  email: "shafam@umich.edu",
  linkedin: "https://www.linkedin.com/in/shafayetmuntasir",
  portfolio: "https://shafam.dev",

  /**
   * Optional Cal.com booking path, e.g. "shafayet/15min".
   * When empty, the intro CTA uses mailto instead.
   */
  calLink: "",

  rate: "$800/mo",
  hoursPerWeek: "3 hrs / week",

  headline: "Land the internship.",
  subhead:
    "1:1 coaching from someone still in the loop — Ford-bound, shipping production software, and applying the same way you will.",

  proof: ["Ford SCA incoming", "Production SE intern", "Michigan CE"],

  offer:
    "Three focused hours a week on video. Resume, story, interview loop, and the applications worth sending — $800/mo.",

  focus: [
    "Resume rewritten line by line until it reads like shipped work",
    "Mock technical and behavioral interviews with real feedback",
    "Where to apply, what to build, and what to skip",
    "DSA when it actually shows up in your loop",
  ],
} as const;
