import { About } from "@/components/About.tsx";
import { Areas } from "@/components/Areas.tsx";
import { Hero } from "@/components/Hero.tsx";
import { Projects } from "@/components/Projects.tsx";
import { Research } from "@/components/Research.tsx";
import { SiteNav } from "@/components/SiteNav.tsx";
import { navItems } from "@/data/nav.ts";

// بخش‌های باقی‌مانده placeholder تا تیکت ۰۸؛ id/برچسب از همان منبع ناوبری.
export default function Home() {
  return (
    <>
      <SiteNav />
      <main>
        <Hero />
        {navItems.map((s) => {
          if (s.id === "about") return <About key={s.id} />;
          if (s.id === "areas") return <Areas key={s.id} />;
          if (s.id === "research") return <Research key={s.id} />;
          if (s.id === "projects") return <Projects key={s.id} />;
          return (
            <section key={s.id} id={s.id} className="surface-light">
              <h2>{s.label}</h2>
            </section>
          );
        })}
      </main>
    </>
  );
}
