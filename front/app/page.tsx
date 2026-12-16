import LeftPanel from "@/components/panels/LeftPanel";
import RightPanel from "@/components/panels/RightPanel";
import SeasonalEffects from "@/components/seasonal/SeasonalEffects";
import { site } from "@/data/site";
import { skillGroups } from "@/data/skills";
import { siteUrl } from "@/lib/siteUrl";

// Structured data (schema.org) so search engines understand who this page is about
// and can connect it to your GitHub, LinkedIn and Marketplace profiles.
const jsonLd = {
  "@context": "https://schema.org",
  "@type": "ProfilePage",
  url: siteUrl,
  mainEntity: {
    "@type": "Person",
    "@id": `${siteUrl}/#person`,
    name: site.fullName,
    alternateName: site.name,
    givenName: "Branly",
    familyName: "Nkemetia",
    jobTitle: site.role,
    description: site.description,
    url: siteUrl,
    image: `${siteUrl}${site.photo}`,
    email: `mailto:${site.email}`,
    address: {
      "@type": "PostalAddress",
      addressLocality: site.location.city,
      addressCountry: site.location.countryCode,
    },
    affiliation: {
      "@type": "CollegeOrUniversity",
      name: "The University of Bamenda",
    },
    knowsLanguage: ["English", "French"],
    knowsAbout: skillGroups.flatMap((g) => g.skills.map((s) => s.name)),
    // Your profiles elsewhere. Add more (X, YouTube, Marketplace publisher page…) as you create them.
    sameAs: Object.values(site.socials),
  },
};

export default function Home() {
  return (
    <>
      <script
        type="application/ld+json"
        // Escape "<" so content can never close the script tag early.
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c"),
        }}
      />
      <SeasonalEffects />
      <div
        id="top"
        className="mx-auto grid max-w-7xl gap-10 px-6 lg:grid-cols-[400px_1fr] xl:grid-cols-[440px_1fr] lg:px-8"
      >
        {/* Left column is exactly 2 screens tall (profile + Nova). Sticking at -100vh means it
          scrolls until Nova fills the screen, then stays put while the right column scrolls. */}
        <aside className="lg:sticky lg:top-[-100vh] lg:h-[200vh] lg:self-start">
          <LeftPanel />
        </aside>
        <main className="pt-10">
          <RightPanel />
        </main>
      </div>
    </>
  );
}
