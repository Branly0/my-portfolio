export type Project = {
  title: string;
  description: string;
  tags: string[];
  image?: string; // e.g. "/images/my-project.png" (put the file in public/images). Leave out to show a placeholder.
  live?: string;
  repo?: string;
};

export const projects: Project[] = [
  {
    title: "Example Project",
    description: "One line about what it does and why it matters.",
    tags: ["Next.js", "TypeScript", "Tailwind"],
    live: "https://example.com",
    repo: "https://github.com/your-username/example",
  },
];