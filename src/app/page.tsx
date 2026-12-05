import { Hero } from "@/components/Hero.tsx";
import { SiteNav } from "@/components/SiteNav.tsx";
import { navItems } from "@/data/nav.ts";

// بخش‌های باقی‌مانده placeholder تا تیکت‌های ۰۵–۰۸؛ id/برچسب از همان منبع ناوبری.
export default function Home() {
  return (
    <>
      <SiteNav />
      <main>
        <Hero />
        {navItems.map((s) => (
          <section key={s.id} id={s.id} className="surface-light">
            <h2>{s.label}</h2>
          </section>
        ))}
      </main>
    </>
  );
}
