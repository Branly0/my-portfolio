import Image from "next/image";
import NovaChat from "@/components/panels/NovaChat";
import ChristmasLights from "@/components/seasonal/ChristmasLights";
import EffectsToggle from "@/components/seasonal/EffectsToggle";
import SeasonalBadge from "@/components/seasonal/SeasonalBadge";
import SeasonalHat from "@/components/seasonal/SeasonalHat";
import ThemeToggle from "@/components/ui/ThemeToggle";
import { socialIcon } from "@/components/ui/socialIcons";
import { site } from "@/data/site";

export default function LeftPanel() {
  return (
    <div className="flex flex-col lg:h-full">
      {/* Screen 1 (desktop): photo, bio, socials. Exactly one viewport tall */}
      <div className="relative pt-10 lg:h-screen lg:pb-10">
      <ChristmasLights />
      <section className="relative h-full overflow-y-auto rounded-xl border border-neutral-700 p-6 pb-20 pt-16 lg:pt-20">
        <SeasonalBadge className="absolute left-4 top-5" />
        <div className="absolute right-4 top-4 flex gap-2">
          <EffectsToggle />
          <ThemeToggle />
        </div>
        {/* Extra space above the photo leaves room for the seasonal hat */}
        <div className="relative mt-8 w-fit lg:mt-16">
          <Image
            src={site.photo}
            alt={`Photo of ${site.name}`}
            width={256}
            height={256}
            priority
            className="size-32 rounded-full object-cover ring-2 ring-neutral-700"
          />
          <SeasonalHat />
        </div>

        <h1 className="mt-6 text-3xl font-bold">{site.name}</h1>
        <p className="mt-6 text-neutral-400">{site.tagline}</p>
        <p className="mt-4 text-sm leading-relaxed text-neutral-300">
          {site.bio}
        </p>

        <ul className="absolute bottom-6 right-6 mt-6 flex flex-wrap gap-4 text-sm">
        {Object.entries(site.socials).map(([name, url]) => {
          const Icon = socialIcon(name);
          return (
            <li key={name}>
              <a
                href={url}
                target="_blank"
                rel="noreferrer"
                className="flex items-center gap-2 text-neutral-300 hover:text-neutral-50"
              >
                <Icon className="size-5" />
                <span className="capitalize">{name}</span>
              </a>
            </li>
          );
        })}
      </ul>
      </section>
      </div>

      {/* Screen 2 (desktop): Nova chat, exactly one viewport tall */}
      <section className="h-[70dvh] min-h-[24rem] py-6 lg:h-screen">
        <NovaChat />
      </section>
    </div>
  );
}