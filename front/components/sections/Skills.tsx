import { skillGroups } from "@/data/skills";

export default function Skills() {
  return (
    <section>
      <h2 className="text-xl font-semibold">Skills</h2>

      <div className="mt-6 space-y-8">
        {skillGroups.map((group) => (
          <div key={group.category}>
            <h3 className="text-xs font-semibold uppercase tracking-widest text-neutral-500">
              {group.category}
            </h3>

            <ul className="mt-3 grid grid-cols-[repeat(auto-fill,minmax(6.5rem,1fr))] gap-3">
              {group.skills.map(({ name, icon: Icon, color }) => (
                <li
                  key={name}
                  style={{ "--brand": color } as React.CSSProperties}
                  className="group flex flex-col items-center gap-2 rounded-xl border border-neutral-800 bg-neutral-900/60 px-3 py-4 transition hover:-translate-y-0.5 hover:border-neutral-600"
                >
                  <Icon
                    aria-hidden
                    className="size-8 text-neutral-400 transition-colors group-hover:text-(--brand)"
                  />
                  <span className="text-center text-xs text-neutral-300">{name}</span>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </section>
  );
}
