// data/site.ts
export const site = {
  name: "Nkemetia Branly", // shown on the site and in the browser tab
  fullName: "Nkasi Nkemetia Branly", // used for search engines (structured data)
  role: "Software Engineer",
  // Shown under your name on the profile card.
  tagline: "Software engineer building with Python, AI and the modern web.",
  // Shown by Google under your title and in link previews. Keep it around 150 characters.
  description:
    "Nkemetia Branly is a software engineer in Bamenda, Cameroon, building AI agents, Python and FastAPI backends, VS Code tooling and full-stack Next.js apps.",
  location: { city: "Bamenda", country: "Cameroon", countryCode: "CM" },
  bio: "Hello, I'm Nkemetia Branly, a Python and full-stack developer. I build agentic, optimised and efficient systems for businesses and individuals. I'm currently on a journey to learn how to make full use of AI models with Python.",
  photo: "/images/me.jpg", // square photo in public/images
  // CV files in public/ (built by cv/build_cv.py). A download button shows for each one set.
  cv: [
    { label: "English", href: "/cv-en.pdf", file: "Nkemetia-Branly-CV-EN.pdf" },
    { label: "Français", href: "/cv-fr.pdf", file: "Nkemetia-Branly-CV-FR.pdf" },
  ],
  email: "nkasibranly01@gmail.com",
  socials: {
    github: "https://github.com/branly0",
    linkedin: "https://www.linkedin.com/in/nkemetia-branly-414356355/",
  },
};