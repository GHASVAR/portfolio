import { Hero } from "@/components/Hero.tsx";
import { SiteNav } from "@/components/SiteNav.tsx";

// بخش‌های باقی‌مانده placeholder‌اند تا تیکت‌های ۰۵–۰۸؛ idها برای انکراسکرول لازم‌اند.
const placeholders = [
  { id: "about", label: "درباره‌من و تحصیلات" },
  { id: "areas", label: "حوزه‌های علاقه‌مندی" },
  { id: "research", label: "پژوهش و بینش‌ها" },
  { id: "projects", label: "پروژه‌ها و آزمایش‌ها" },
  { id: "skills", label: "مهارت‌ها" },
  { id: "contact", label: "تماس" },
];

export default function Home() {
  return (
    <>
      <SiteNav />
      <main>
        <Hero />
        {placeholders.map((s) => (
          <section key={s.id} id={s.id} className="surface-light">
            <h2>{s.label}</h2>
          </section>
        ))}
      </main>
    </>
  );
}
