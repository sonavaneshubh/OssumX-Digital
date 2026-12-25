import { useCallback, useEffect, useState } from "react";
import { createFileRoute } from "@tanstack/react-router";
import { brand, heroWords, navItems, type ProjectData } from "@/data/site";
import { AboutProcess } from "@/components/site/AboutProcess";
import { Contact } from "@/components/site/Contact";
import { Footer } from "@/components/site/Footer";
import { Header } from "@/components/site/Header";
import { Hero } from "@/components/site/Hero";
import { ProjectDialog } from "@/components/site/ProjectDialog";
import { Services } from "@/components/site/Services";
import { Team } from "@/components/site/Team";
import { Work } from "@/components/site/Work";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: `${brand.name} — ${brand.tagline}` },
      { name: "description", content: brand.summary },
      { name: "theme-color", content: "#f4fbf9" },
      { property: "og:title", content: `${brand.name} — ${brand.tagline}` },
      { property: "og:description", content: brand.summary },
      { property: "og:type", content: "website" },
      { property: "og:image", content: "/logo.webp" },
      { name: "twitter:card", content: "summary_large_image" },
      {
        "script:ld+json": {
          "@context": "https://schema.org",
          "@type": "ProfessionalService",
          name: brand.name,
          description: brand.summary,
          slogan: brand.tagline,
        },
      },
    ],
    links: [{ rel: "canonical", href: "/" }],
  }),
  component: Index,
});

function Index() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [headerScrolled, setHeaderScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState("home");
  const [selectedProject, setSelectedProject] = useState<ProjectData | null>(null);
  const [heroWordIndex, setHeroWordIndex] = useState(0);
  const [reducedMotion, setReducedMotion] = useState(false);

  useEffect(() => {
    const media = window.matchMedia("(prefers-reduced-motion: reduce)");
    const sync = () => setReducedMotion(media.matches);
    sync();
    media.addEventListener("change", sync);
    return () => media.removeEventListener("change", sync);
  }, []);

  useEffect(() => {
    if (reducedMotion) return;
    const interval = window.setInterval(() => {
      setHeroWordIndex((index) => (index + 1) % heroWords.length);
    }, 2600);
    return () => window.clearInterval(interval);
  }, [reducedMotion]);

  useEffect(() => {
    document.documentElement.classList.add("motion-ready");

    const revealItems = document.querySelectorAll<HTMLElement>(".reveal");
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            const siblings =
              entry.target.parentElement?.querySelectorAll<HTMLElement>(":scope > .reveal");
            if (siblings) {
              const revealIndex = Array.from(siblings).indexOf(entry.target);
              entry.target.style.transitionDelay = `${Math.min(revealIndex, 5) * 70}ms`;
            }
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: "0px 0px -8% 0px" },
    );

    revealItems.forEach((item) => observer.observe(item));
    return () => {
      document.documentElement.classList.remove("motion-ready");
      observer.disconnect();
    };
  }, []);

  useEffect(() => {
    let ticking = false;
    const updateHeader = () => {
      if (ticking) return;
      ticking = true;
      window.requestAnimationFrame(() => {
        setHeaderScrolled(window.scrollY > 12);
        ticking = false;
      });
    };
    const sections = navItems
      .map((item) => document.querySelector<HTMLElement>(item.href))
      .filter((section): section is HTMLElement => Boolean(section));

    const sectionObserver = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
        if (visible?.target.id) setActiveSection(visible.target.id);
      },
      { rootMargin: "-20% 0px -65% 0px", threshold: [0, 0.1, 0.25] },
    );

    sections.forEach((section) => sectionObserver.observe(section));
    updateHeader();
    window.addEventListener("scroll", updateHeader, { passive: true });
    return () => {
      sectionObserver.disconnect();
      window.removeEventListener("scroll", updateHeader);
    };
  }, []);

  useEffect(() => {
    if (reducedMotion) return;
    const finePointer = window.matchMedia("(pointer: fine)");
    if (!finePointer.matches) return;

    const root = document.documentElement;
    let frame = 0;
    let targetX = 0;
    let targetY = 0;

    const apply = () => {
      frame = 0;
      root.style.setProperty("--hero-x", targetX.toFixed(3));
      root.style.setProperty("--hero-y", targetY.toFixed(3));
    };

    const onMove = (event: PointerEvent) => {
      const nx = event.clientX / window.innerWidth - 0.5;
      const ny = event.clientY / window.innerHeight - 0.5;
      targetX = nx * 2;
      targetY = ny * 2;
      if (!frame) frame = window.requestAnimationFrame(apply);
    };

    const reset = () => {
      targetX = 0;
      targetY = 0;
      if (!frame) frame = window.requestAnimationFrame(apply);
    };

    window.addEventListener("pointermove", onMove, { passive: true });
    window.addEventListener("pointerleave", reset);
    window.addEventListener("blur", reset);
    return () => {
      window.removeEventListener("pointermove", onMove);
      window.removeEventListener("pointerleave", reset);
      window.removeEventListener("blur", reset);
      if (frame) window.cancelAnimationFrame(frame);
      root.style.setProperty("--hero-x", "0");
      root.style.setProperty("--hero-y", "0");
    };
  }, [reducedMotion]);

  const closeMenu = useCallback(() => setMenuOpen(false), []);
  const toggleMenu = useCallback(() => setMenuOpen((open) => !open), []);
  const closeProject = useCallback(() => setSelectedProject(null), []);

  return (
    <>
      <a className="skip-link" href="#main-content">
        Skip to content
      </a>
      <div className="site-bg" aria-hidden="true">
        <div className="hero-aurora hero-aurora-one" />
        <div className="hero-aurora hero-aurora-two" />
        <div className="hero-aurora hero-aurora-three" />
        <div className="hero-grid" />
        <div className="hero-halo" />
        <div className="hero-ring hero-ring-one" />
        <div className="hero-ring hero-ring-two" />
        <div className="hero-ring hero-ring-three" />
        <span className="hero-orb hero-orb-one" />
        <span className="hero-orb hero-orb-two" />
        <span className="hero-orb hero-orb-three" />
        <span className="hero-orb hero-orb-four" />
        <span className="hero-orb hero-orb-five" />
        <span className="hero-orb hero-orb-six" />
        <span className="hero-spark hero-spark-one" />
        <span className="hero-spark hero-spark-two" />
        <span className="hero-spark hero-spark-three" />
        <span className="hero-spark hero-spark-four" />
        <span className="hero-spark hero-spark-five" />
        <span className="hero-spark hero-spark-six" />
        <span className="hero-spark hero-spark-mobile hero-spark-m-one" />
        <span className="hero-spark hero-spark-mobile hero-spark-m-two" />
        <span className="hero-spark hero-spark-mobile hero-spark-m-three" />
        <span className="hero-spark hero-spark-mobile hero-spark-m-four" />
        <span className="hero-spark hero-spark-mobile hero-spark-m-five" />
        <span className="hero-spark hero-spark-mobile hero-spark-m-six" />
        <span className="hero-spark hero-spark-mobile hero-spark-m-seven" />
        <span className="hero-spark hero-spark-mobile hero-spark-m-eight" />
        <span className="hero-spark hero-spark-mobile hero-spark-m-nine" />
        <span className="hero-spark hero-spark-mobile hero-spark-m-ten" />
        <span className="hero-spark hero-spark-mobile hero-spark-m-eleven" />
        <span className="hero-spark hero-spark-mobile hero-spark-m-twelve" />
      </div>

      <div className="site-shell">
        <Header
          menuOpen={menuOpen}
          onToggleMenu={toggleMenu}
          onCloseMenu={closeMenu}
          activeSection={activeSection}
          headerScrolled={headerScrolled}
        />

        <main id="main-content">
          <Hero wordIndex={heroWordIndex} reducedMotion={reducedMotion} />
          <Services />
          <Work onSelectProject={setSelectedProject} />
          <AboutProcess />
          <Team />
          <Contact />
        </main>

        <Footer />

        {selectedProject && <ProjectDialog project={selectedProject} onClose={closeProject} />}
      </div>
    </>
  );
}
