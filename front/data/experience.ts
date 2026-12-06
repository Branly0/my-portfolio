// data/experience.ts
// "My Journey" timeline. Keep entries in chronological order, oldest first.
// Put "Present" in the period of anything still ongoing: it gets a pulsing "active" dot.
export type Position =
  | "Founder"
  | "Co-Founder"
  | "Executive"
  | "Employee"
  | "Intern"
  | "Freelance"
  | "Member"
  | "Volunteer";

export type Experience = {
  period: string;
  role: string;
  /** Your level in the organisation, shown as a coloured badge next to the role. */
  position?: Position;
  org: string;
  /** Optional city/place, shown after the organisation. */
  location?: string;
  summary: string;
  tags: string[];
};

export const experience: Experience[] = [
  {
    period: "2024 – Present",
    role: "Founder",
    position: "Founder",
    org: "Neanx",
    summary:
      "Co-founded Neanx, a tech startup built to drive innovation and help businesses scale digitally. Building it since 2024.",
    tags: ["Entrepreneurship", "Leadership", "Innovation"],
  },
  {
    period: "March 2025",
    role: "Web Development Intern",
    position: "Intern",
    org: "Bitvally",
    location: "Douala",
    summary:
      "Learned and strengthened my knowledge of core web technologies, building responsive front-end interfaces.",
    tags: ["HTML", "CSS", "JavaScript"],
  },
  {
    period: "May 2025",
    role: "Desktop Application Development Intern",
    position: "Intern",
    org: "Pefscome",
    summary: "Developed desktop applications on the .NET framework using Visual Basic and C#.",
    tags: [".NET", "VB.NET", "C#"],
  },
  {
    period: "2026 – Present",
    role: "Financial Secretary",
    position: "Executive",
    org: "Reshape",
    summary:
      "Serving as Financial Secretary of Reshape, an organisation that protects the environment by fighting plastic waste.",
    tags: ["Community", "Environment", "Finance"],
  },
  {
    period: "August 2026",
    role: "AI Agent Developer",
    position: "Intern",
    org: "LetsTalk Tech",
    summary:
      "Began my journey into AI agent development, building intelligent agents that automate tasks.",
    tags: ["AI Agents", "LLMs", "Automation"],
  },
];
