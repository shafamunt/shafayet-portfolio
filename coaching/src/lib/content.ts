/**
 * Edit this file to change copy, pricing, and links.
 * Keep the landing page itself sparse — sweintern.dev style.
 */

export const coaching = {
  domainLabel: "sweinterns.dev",
  name: "Shafayet Muntasir",
  shortName: "Shafayet",
  title: "Software engineering internship coaching",
  documentTitle: "sweinterns.dev — Internship coaching with Shafayet Muntasir",
  description:
    "Software engineering internship coaching with Shafayet Muntasir. Resume reviews, mock interviews, application strategy, and project advice. Book a free 15-minute call.",

  email: "shafam@umich.edu",
  linkedin: "https://www.linkedin.com/in/shafayetmuntasir",
  /** Portfolio stays separate on shafam.dev */
  portfolio: "https://shafam.dev",

  /**
   * Optional Cal.com booking path, e.g. "shafayet/15min".
   * When empty, the intro CTA uses mailto instead.
   */
  calLink: "",

  /** Shown in the offer paragraph — change anytime. */
  rate: "$800/mo",
  hoursPerWeek: "3hrs/wk",

  paragraphs: {
    credentials:
      "I've landed software engineering roles through applications and interviews, including an incoming Systems and Core Architecture internship at Ford and a production SE internship shipping a school platform used by hundreds of students.",
    offer:
      "I offer 1:1 coaching on getting an internship, 3hrs/wk over video call, for $800/mo.",
    scope:
      "We can rework your resume line by line together, do mock technical and behavioral interviews, discuss overall advice, DSA tutoring, where to find internships, what tools to use, project ideas, just be someone to talk to, or whatever else you need.",
  },
} as const;
