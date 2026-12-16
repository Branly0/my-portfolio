import { ArrowUp, ArrowUpRight, Mail } from "lucide-react";
import SeasonalNote from "@/components/seasonal/SeasonalNote";
import Copyright from "@/components/ui/Copyright";
import { socialIcon } from "@/components/ui/socialIcons";
import { site } from "@/data/site";

export default function Footer() {
  const links = [
    ...Object.entries(site.socials).map(([name, url]) => ({ name, url, Icon: socialIcon(name) })),
    { name: "email", url: `mailto:${site.email}`, Icon: Mail },
  ];

  return (
    <footer className="border-t border-neutral-800 pt-10">
      {/* Call to action */}
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <p className="text-lg font-semibold">Have a project in mind?</p>
          <p className="mt-1 text-sm text-neutral-400">
            I&apos;m always happy to talk about new ideas, collaborations or opportunities.
          </p>
        </div>
        <a
          href="#contact"
          className="group flex items-center gap-1.5 rounded-lg border border-neutral-700 px-4 py-2 text-sm font-semibold text-neutral-200 transition hover:bg-neutral-800"
        >
          Mail me
          <ArrowUpRight className="size-4 transition group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
        </a>
      </div>

      {/* Bottom bar */}
      <div className="mt-10 flex flex-col-reverse gap-6 border-t border-neutral-800/60 py-6 text-sm text-neutral-500 sm:flex-row sm:items-center sm:justify-between">
        <div className="space-y-1">
          <SeasonalNote />
          <Copyright />
          <p className="text-xs">Built with Next.js &amp; Tailwind CSS.</p>
        </div>

        <div className="flex items-center gap-2">
          {links.map(({ name, url, Icon }) => (
            <a
              key={name}
              href={url}
              target={name === "email" ? undefined : "_blank"}
              rel="noreferrer"
              aria-label={name}
              title={name.charAt(0).toUpperCase() + name.slice(1)}
              className="flex size-9 items-center justify-center rounded-full text-neutral-400 transition hover:bg-neutral-800 hover:text-neutral-50"
            >
              <Icon className="size-4" />
            </a>
          ))}
          <span className="mx-1 h-5 w-px bg-neutral-800" aria-hidden />
          <a
            href="#top"
            className="flex items-center gap-1.5 rounded-full px-3 py-2 text-neutral-400 transition hover:bg-neutral-800 hover:text-neutral-50"
          >
            <ArrowUp className="size-4" />
            Back to top
          </a>
        </div>
      </div>
    </footer>
  );
}
