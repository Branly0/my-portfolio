import LeftPanel from "@/components/panels/LeftPanel";
import RightPanel from "@/components/panels/RightPanel";

export default function Home() {
  return (
    <div id="top" className="mx-auto grid max-w-7xl gap-10 px-6 lg:grid-cols-[400px_1fr] xl:grid-cols-[440px_1fr] lg:px-8">
      {/* Left column is exactly 2 screens tall (profile + Nova). Sticking at -100vh means it
          scrolls until Nova fills the screen, then stays put while the right column scrolls. */}
      <aside className="lg:sticky lg:top-[-100vh] lg:h-[200vh] lg:self-start">
        <LeftPanel />
      </aside>
      <main className="pt-10">
        <RightPanel />
      </main>
    </div>
  );
}