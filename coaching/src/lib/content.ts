/**
 * Edit this file to change copy, pricing, and links.
 */

export const coaching = {
  domainLabel: "sweinterns.dev",
  name: "Shafayet Muntasir",
  shortName: "Shafayet",
  title: "Software engineering internship coaching",
  documentTitle: "sweinterns.dev — Internship coaching with Shafayet Muntasir",
  description:
    "1:1 software engineering internship coaching with Shafayet Muntasir. Resume, interviews, applications, and projects — from someone currently landing the roles. Book a free 15-minute call.",

  email: "shafam@umich.edu",
  linkedin: "https://www.linkedin.com/in/shafayetmuntasir",
  portfolio: "https://shafam.dev",

  /**
   * Optional Cal.com booking path, e.g. "shafayet/15min".
   * When empty, the intro CTA uses mailto instead.
   */
  calLink: "",

  rate: "$800/mo",
  hoursPerWeek: "3hrs/wk",

  headline: "Get the internship. Not the theory.",
  proof: ["Ford SCA incoming", "Production SE intern", "Michigan CE"],

  paragraphs: {
    credentials:
      "I'm incoming to Ford Systems and Core Architecture for Summer 2027, and I already shipped a production school platform used by hundreds of students as an SE intern. I got there the way most students have to: cold applications, real interviews, and work that actually ships.",
    offer:
      "I coach 1:1 on landing a software engineering internship — 3hrs/wk over video, $800/mo. We move on your resume, your story, your interview loop, and the applications you should actually send.",
    scope:
      "Line-by-line resume rewrites. Mock technical and behavioral interviews. DSA when it matters. Where to find roles. What to build. What to ignore. Someone who's in the process with you, not lecturing from the other side of it.",
  },
} as const;
