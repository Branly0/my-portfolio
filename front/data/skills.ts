// data/skills.ts
// Icons come from react-icons (mostly Simple Icons, "si"). Browse more at https://react-icons.github.io/react-icons/
// `color` is the brand colour the icon lights up in on hover. For black/white logos use
// "var(--color-neutral-50)" so they stay visible in both light and dark theme.
import type { IconType } from "react-icons";
import {
  SiClaude,
  SiCss,
  SiCursor,
  SiDocker,
  SiFastapi,
  SiGit,
  SiGithub,
  SiHtml5,
  SiJavascript,
  SiNextdotjs,
  SiPostgresql,
  SiPython,
  SiReact,
  SiRedis,
  SiSqlite,
  SiTailwindcss,
  SiTypescript,
} from "react-icons/si";
import { TbBrandCSharp, TbDatabase } from "react-icons/tb";

export type Skill = { name: string; icon: IconType; color: string };
export type SkillGroup = { category: string; skills: Skill[] };

export const skillGroups: SkillGroup[] = [
  {
    category: "Languages",
    skills: [
      { name: "Python", icon: SiPython, color: "#3776AB" },
      { name: "JavaScript", icon: SiJavascript, color: "#F7DF1E" },
      { name: "TypeScript", icon: SiTypescript, color: "#3178C6" },
      { name: "C#", icon: TbBrandCSharp, color: "#9B4F96" },
    ],
  },
  {
    category: "Frontend",
    skills: [
      { name: "HTML", icon: SiHtml5, color: "#E34F26" },
      { name: "CSS", icon: SiCss, color: "#1572B6" },
      { name: "React", icon: SiReact, color: "#61DAFB" },
      { name: "Next.js", icon: SiNextdotjs, color: "var(--color-neutral-50)" },
      { name: "Tailwind CSS", icon: SiTailwindcss, color: "#06B6D4" },
    ],
  },
  {
    category: "Backend",
    skills: [{ name: "FastAPI", icon: SiFastapi, color: "#009688" }],
  },
  {
    category: "Databases & Caching",
    skills: [
      { name: "PostgreSQL", icon: SiPostgresql, color: "#4169E1" },
      { name: "SQLite", icon: SiSqlite, color: "#0F80CC" },
      { name: "NoSQL", icon: TbDatabase, color: "#13AA52" },
      { name: "Redis", icon: SiRedis, color: "#FF4438" },
    ],
  },
  {
    category: "AI Tools",
    skills: [
      { name: "Claude Code", icon: SiClaude, color: "#D97757" },
      { name: "Cursor", icon: SiCursor, color: "var(--color-neutral-50)" },
    ],
  },
  {
    category: "Tools & DevOps",
    skills: [
      { name: "Git", icon: SiGit, color: "#F05032" },
      { name: "GitHub", icon: SiGithub, color: "var(--color-neutral-50)" },
      { name: "Docker", icon: SiDocker, color: "#2496ED" },
    ],
  },
];
