import { About } from "@/components/About.tsx";
import { Areas } from "@/components/Areas.tsx";
import { Contact } from "@/components/Contact.tsx";
import { Footer } from "@/components/Footer.tsx";
import { Hero } from "@/components/Hero.tsx";
import { Projects } from "@/components/Projects.tsx";
import { Research } from "@/components/Research.tsx";
import { SiteNav } from "@/components/SiteNav.tsx";
import { Skills } from "@/components/Skills.tsx";
import { skipLabel } from "@/data/nav.ts";

// هر ۷ بخش واقعی رندر می‌شوند (تیکت ۰۸ کامل شد)؛ ترتیب = ترتیب navItems در ناوبری.
export default function Home() {
  return (
    <>
      <a href="#main" className="skip-link">
        {skipLabel}
      </a>
      <SiteNav />
      <main id="main">
        <Hero />
        <About />
        <Areas />
        <Research />
        <Projects />
        <Skills />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
