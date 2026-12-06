import CvDownload from "@/components/ui/CvDownload";
import { experience, type Position } from "@/data/experience";

const badgeStyles: Record<Position, string> = {
  Founder: "border-amber-500/40 bg-amber-500/10 text-amber-500",
  "Co-Founder": "border-amber-500/40 bg-amber-500/10 text-amber-500",
  Executive: "border-violet-500/40 bg-violet-500/10 text-violet-500",
  Employee: "border-emerald-500/40 bg-emerald-500/10 text-emerald-500",
  Intern: "border-sky-500/40 bg-sky-500/10 text-sky-500",
  Freelance: "border-pink-500/40 bg-pink-500/10 text-pink-500",
  Member: "border-neutral-600 bg-neutral-800 text-neutral-300",
  Volunteer: "border-teal-500/40 bg-teal-500/10 text-teal-500",
};

export default function Experience() {
  return (
    <section>
      <h2 className="text-xl font-semibold">My Journey</h2>

      <div className="relative mt-8">
        {/* The vertical line, fading out at the bottom */}
        <div
          aria-hidden
          className="absolute bottom-0 left-[7px] top-2 w-px bg-linear-to-b from-neutral-700 via-neutral-700 to-transparent"
        />

        <ol className="space-y-6">
          {experience.map((e) => {
            const ongoing = /present/i.test(e.period);
            return (
              <li key={`${e.org}-${e.role}`} className="relative pl-9">
                {/* Timeline dot: pulses green while the role is ongoing */}
                <span className="absolute left-0 top-5 flex size-[15px] items-center justify-center" aria-hidden>
                  {ongoing && (
                    <span className="absolute inline-flex size-full animate-ping rounded-full bg-green-400 opacity-60" />
                  )}
                  <span
                    className={`relative size-[15px] rounded-full border-2 ${
                      ongoing
                        ? "border-green-500 bg-green-500/30"
                        : "border-neutral-600 bg-neutral-950"
                    }`}
                  />
                </span>

                <article className="rounded-xl border border-neutral-800 bg-neutral-900/60 p-5 transition hover:border-neutral-600">
                  <p className="font-mono text-xs text-neutral-500">
                    {e.period}
                    {ongoing && <span className="ml-2 text-green-500">● Active</span>}
                  </p>
                  <div className="mt-1.5 flex flex-wrap items-center gap-x-3 gap-y-1">
                    <h3 className="font-semibold">{e.role}</h3>
                    {e.position && (
                      <span
                        className={`rounded-full border px-3 py-0.5 text-xs font-medium ${badgeStyles[e.position]}`}
                      >
                        {e.position}
                      </span>
                    )}
                  </div>
                  <p className="text-sm text-neutral-400">
                    {e.org}
                    {e.location && <span className="text-neutral-500"> · {e.location}</span>}
                  </p>
                  <p className="mt-3 text-sm leading-relaxed text-neutral-300">{e.summary}</p>
                  <ul className="mt-4 flex flex-wrap gap-2">
                    {e.tags.map((tag) => (
                      <li key={tag} className="rounded-full bg-neutral-800 px-3 py-1 text-xs text-neutral-300">
                        {tag}
                      </li>
                    ))}
                  </ul>
                </article>
              </li>
            );
          })}
        </ol>
      </div>

      <CvDownload className="mt-8 ml-9" />
    </section>
  );
}
