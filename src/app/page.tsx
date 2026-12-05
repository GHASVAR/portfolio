const sections = [
  { id: "hero", label: "Hero" },
  { id: "about", label: "درباره‌من و تحصیلات" },
  { id: "areas", label: "حوزه‌های علاقه‌مندی" },
  { id: "research", label: "پژوهش و بینش‌ها" },
  { id: "projects", label: "پروژه‌ها و آزمایش‌ها" },
  { id: "skills", label: "مهارت‌ها" },
  { id: "contact", label: "تماس" },
];

export default function Home() {
  return (
    <main>
      {sections.map((s) => (
        <section key={s.id} id={s.id}>
          <h2>{s.label}</h2>
        </section>
      ))}
    </main>
  );
}
