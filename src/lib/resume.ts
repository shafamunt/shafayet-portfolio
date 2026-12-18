/**
 * Structured resume data, rendered on /experience and the home timeline.
 *
 * The PDF in `public/resume/` is the canonical download; this is the
 * crawlable web version. Keep the two in sync.
 */

export type Experience = {
  company: string;
  role: string;
  start: string;
  end: string;
  location?: string;
  url?: string;
  points: string[];
  tech?: string[];
};

export type Education = {
  school: string;
  degree: string;
  start: string;
  end: string;
  location?: string;
  details?: string[];
};

export type Award = {
  title: string;
  issuer?: string;
  date: string;
  location?: string;
  description?: string;
};

export type SkillGroup = {
  label: string;
  items: string[];
};

/**
 * Single graduation month/year for the site struct, education block, and JSON-LD.
 * Change this once — nowhere else may hardcode a graduation month/year.
 */
export const graduationMonthYear = "May 2029";
export const expectedGraduation = `Expected ${graduationMonthYear}`;

const MONTHS = [
  "jan",
  "feb",
  "mar",
  "apr",
  "may",
  "jun",
  "jul",
  "aug",
  "sep",
  "oct",
  "nov",
  "dec",
];

/**
 * Turn "May 2026" / "2025" / "Present" into a sortable number.
 * "Present" sorts above every real date so ongoing roles win a tie.
 */
function toSortKey(value: string): number {
  const text = value.trim().toLowerCase();
  if (text === "present" || text === "current") return Number.MAX_SAFE_INTEGER;
  if (text === "incoming") return Number.MAX_SAFE_INTEGER - 1;

  const year = Number(/\d{4}/.exec(text)?.[0] ?? 0);
  const month = MONTHS.findIndex((m) => text.startsWith(m));
  return year * 12 + (month === -1 ? 0 : month);
}

/**
 * Experience in true reverse-chronological order: most recent start first,
 * ties broken by whichever role is still running.
 */
export function getExperience(): Experience[] {
  return [...experience].sort(
    (a, b) => toSortKey(b.start) - toSortKey(a.start) || toSortKey(b.end) - toSortKey(a.end),
  );
}

export const experience: Experience[] = [
  {
    company: "Ford Motor Company",
    role: "Incoming Systems and Core Architecture Intern",
    start: "May 2027",
    end: "Incoming",
    location: "Dearborn, MI",
    points: [
      "Incoming intern joining the Systems and Core Architecture team for Summer 2027.",
    ],
    tech: ["Systems Architecture", "Automotive"],
  },
  {
    company: "Multidisciplinary Design Program (MDP)",
    role: "AI Hardware-in-the-Loop · J.B. Poindexter",
    start: "Jan 2027",
    end: "Dec 2027",
    location: "Ann Arbor, MI",
    url: "https://mdp.engin.umich.edu/",
    points: [
      "Selected for the MDP team building an AI-driven Hardware-in-the-Loop validation platform sponsored by J.B. Poindexter.",
      "Contributing to platform architecture, tooling, and validation workflows from Winter through Fall 2027.",
    ],
    tech: ["AI", "Hardware-in-the-Loop", "Validation", "Embedded Systems"],
  },
  {
    company: "Darul Uloom Michigan",
    role: "Software Engineering Intern",
    start: "May 2026",
    end: "Present",
    location: "Warren, MI",
    points: [
      "Architected a PostgreSQL database with 30+ tables, Row-Level Security, and Supabase Edge Functions for an operational portal serving 70+ users across 5 role levels.",
      "Established GitHub Actions CI/CD pipelines with 75+ automated test scripts to enforce code quality and deployment stability.",
    ],
    tech: ["TypeScript", "React", "PostgreSQL", "Supabase"],
  },
  {
    company: "Michigan Embedded Systems Hub (MESH)",
    role: "Authorized Laboratory Member",
    start: "Jan 2026",
    end: "Present",
    location: "Ann Arbor, MI",
    points: [
      "Fabricated hardware using SMT and Through-Hole soldering techniques for microcontrollers and sensor breakout boards.",
      "Designed schematics and multi-layer PCB layouts in Altium Designer, incorporating component footprints and power routing.",
    ],
    tech: ["PCB Design", "Altium", "SMT", "Through-Hole"],
  },
  {
    company: "University of Michigan - ITS",
    role: "Computer Consultant II · Shift Lead",
    start: "Aug 2025",
    end: "Present",
    location: "Ann Arbor, MI",
    points: [
      "Promoted to Consultant II to mentor new staff, deliver peer feedback, and manage advanced customer escalations.",
      "Resolve hardware and software issues through in-person and virtual technical support across personal and departmental tickets.",
    ],
    tech: ["Troubleshooting", "Hardware Support", "Consulting", "Mentorship"],
  },
  {
    company: "MRacing FSAE (Formula SAE Electric)",
    role: "Vehicle Software & Powertrain Member",
    start: "Aug 2025",
    end: "Dec 2026",
    location: "Ann Arbor, MI",
    points: [
      "Held Level 2 High Voltage Safety certification to perform maintenance and diagnostics on 600V electric vehicle powertrain systems.",
      "Wrote firmware for an IR lap trigger, edge-detecting photosensor voltage drops on beam break to timestamp vehicle passing events over CAN bus.",
      "Completed Altium Designer PCB layout training and participated in technical design reviews on embedded control strategies and vehicle telemetry.",
    ],
    tech: ["C++", "Altium", "CAN"],
  },
];

export const education: Education[] = [
  {
    school: "University of Michigan, Ann Arbor",
    degree: "B.S.E. in Computer Engineering",
    start: "2025",
    end: expectedGraduation,
    location: "Ann Arbor, MI",
    details: [
      "GPA 3.5 · Dean's List",
      "Coursework: EECS 370 (W27); EECS 215 (W27); EECS 270; EECS 280; EECS 203; PHYSICS 240; MATH 216; MATH 215",
    ],
  },
];

export const awards: Award[] = [
  {
    title: "Dean's List",
    issuer: "University of Michigan",
    date: "Dec 2025",
    location: "Ann Arbor, MI",
    description: "Academic distinction for Fall 2025 term.",
  },
  {
    title: "Level 2 High Voltage (600V)",
    issuer: "MRacing FSAE",
    date: "2025",
    location: "Ann Arbor, MI",
    description:
      "Level 2 High Voltage Safety certification for maintenance and diagnostics on 600V electric vehicle powertrain systems.",
  },
];

export const skills: SkillGroup[] = [
  {
    label: "Languages",
    items: ["C/C++", "Verilog", "Python", "MATLAB", "SQL", "TypeScript", "JavaScript"],
  },
  {
    label: "Hardware & Protocols",
    items: [
      "CAN Bus",
      "PCB Design (Altium)",
      "SMT/Through-Hole Soldering",
      "Oscilloscopes",
      "Multimeters",
    ],
  },
  {
    label: "Tools & Frameworks",
    items: ["Git", "Docker", "PostgreSQL", "React", "Supabase", "PrusaSlicer"],
  },
  {
    label: "Certifications",
    items: [
      "Level 2 High Voltage (600V)",
      "CompTIA Security Pro",
      "CompTIA IT Fundamentals Pro",
    ],
  },
];
