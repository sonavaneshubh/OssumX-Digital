import { useEffect, useState } from "react";
import { createFileRoute } from "@tanstack/react-router";
import {
  ArrowDownRight,
  ArrowRight,
  ArrowUpRight,
  Bot,
  Check,
  ChevronDown,
  Clapperboard,
  Code2,
  Menu,
  Layers3,
  Linkedin,
  PenTool,
  Search,
  Send,
  Smartphone,
  Sparkles,
  X as CloseIcon,
} from "lucide-react";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { inquiryServiceOptions, inquirySubmissionSchema } from "@/lib/inquiries.schema";

const serviceCards = [
  {
    title: "Web Development",
    description: "Modern, responsive and scalable websites and web applications.",
    icon: Code2,
    visual: "web",
    index: "01",
  },
  {
    title: "App Development",
    description: "Functional mobile and application experiences built around business needs.",
    icon: Smartphone,
    visual: "app",
    index: "02",
  },
  {
    title: "AI & Automation",
    description: "Intelligent systems, AI integrations, chatbots and workflow automation.",
    icon: Bot,
    visual: "ai",
    index: "03",
  },
  {
    title: "UI/UX & Graphic Design",
    description: "Thoughtful user experiences and compelling visual identities.",
    icon: PenTool,
    visual: "design",
    index: "04",
  },
  {
    title: "Video Editing & Production",
    description: "Engaging visual storytelling and professional content production.",
    icon: Clapperboard,
    visual: "video",
    index: "05",
  },
  {
    title: "Digital Marketing & SEO",
    description: "Digital visibility, search optimization and growth-focused campaigns.",
    icon: Search,
    visual: "growth",
    index: "06",
  },
];

const projects = [
  {
    name: "Villagers Farm",
    category: "Business Website & Management System",
    visual: "farm",
    summary: "Business website and management system.",
  },
  {
    name: "G.A. Palve & Company",
    category: "Corporate Website",
    visual: "corporate",
    summary: "Corporate website.",
  },
  {
    name: "PackIntel",
    category: "AI Compliance Scanner",
    visual: "packintel",
    summary: "AI compliance scanner.",
  },
  {
    name: "MoTA Scholarship Portal",
    category: "Scholarship Management Platform",
    visual: "scholarship",
    summary: "Scholarship management platform.",
  },
  {
    name: "Waste-2-Wonder",
    category: "Innovation Project",
    visual: "waste",
    summary: "Innovation project.",
  },
  {
    name: "Mobile Phone Price Prediction",
    category: "Machine Learning Project",
    visual: "prediction",
    summary: "Machine learning project.",
  },
];

const processSteps = [
  {
    number: "01",
    name: "Discover",
    description: "Understand the idea, goals and requirements.",
    icon: Search,
  },
  {
    number: "02",
    name: "Design",
    description: "Shape the experience, structure and visual direction.",
    icon: PenTool,
  },
  {
    number: "03",
    name: "Build",
    description: "Develop the solution using appropriate technologies.",
    icon: Code2,
  },
  {
    number: "04",
    name: "Deliver",
    description: "Refine, test and prepare the final experience.",
    icon: Send,
  },
];

const teamRoles = [
  { name: "Business & Project Management", icon: Layers3 },
  { name: "Web Development", icon: Code2 },
  { name: "App Development", icon: Smartphone },
  { name: "UI/UX & Graphic Design", icon: PenTool },
  { name: "Video Editing & Content Creation", icon: Clapperboard },
  { name: "Digital Marketing", icon: Search },
];

const navItems = [
  { label: "Home", href: "#home" },
  { label: "About", href: "#about" },
  { label: "Services", href: "#services" },
  { label: "Our Work", href: "#work" },
  { label: "Our Team", href: "#team" },
  { label: "Contact", href: "#contact" },
];

const heroWords = ["Ideas", "Products", "Experiences", "Futures"];
const heroStats = [
  { value: "120+", label: "Projects shipped" },
  { value: "08+", label: "Years of craft" },
  { value: "18", label: "Industries served" },
  { value: "100%", label: "Built to order" },
];

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "OSSUMX DIGITAL — Think Big. Build Smart. Grow Together." },
      {
        name: "description",
        content:
          "A creative technology studio bringing development, intelligent systems, design and digital growth together.",
      },
      {
        property: "og:title",
        content: "OSSUMX DIGITAL — Think Big. Build Smart. Grow Together.",
      },
      {
        property: "og:description",
        content:
          "A creative technology studio bringing development, intelligent systems, design and digital growth together.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

function Index() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [headerScrolled, setHeaderScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState("home");
  const [serviceRequired, setServiceRequired] = useState("");
  const [notice, setNotice] = useState("");
  const [selectedProject, setSelectedProject] = useState<(typeof projects)[number] | null>(null);
  const [heroWordIndex, setHeroWordIndex] = useState(0);

  useEffect(() => {
    const interval = window.setInterval(() => {
      setHeroWordIndex((index) => (index + 1) % heroWords.length);
    }, 2600);
    return () => window.clearInterval(interval);
  }, []);

  useEffect(() => {
    const updatePointer = (event: PointerEvent) => {
      const root = document.documentElement;
      root.style.setProperty("--hero-x", String((event.clientX / window.innerWidth - 0.5) * 2));
      root.style.setProperty("--hero-y", String((event.clientY / window.innerHeight - 0.5) * 2));
    };
    const resetPointer = () => {
      const root = document.documentElement;
      root.style.setProperty("--hero-x", "0");
      root.style.setProperty("--hero-y", "0");
    };
    window.addEventListener("pointermove", updatePointer, { passive: true });
    window.addEventListener("pointerleave", resetPointer);
    return () => {
      window.removeEventListener("pointermove", updatePointer);
      window.removeEventListener("pointerleave", resetPointer);
    };
  }, []);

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
    const updateHeader = () => setHeaderScrolled(window.scrollY > 18);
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
    if (!selectedProject) return;

    const previousFocus = document.activeElement as HTMLElement | null;
    const closeButton = document.querySelector<HTMLButtonElement>(".project-dialog-close");
    closeButton?.focus();

    const handleEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") setSelectedProject(null);
    };

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", handleEscape);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", handleEscape);
      previousFocus?.focus();
    };
  }, [selectedProject]);

  useEffect(() => {
    if (!menuOpen) return;

    const handleEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") setMenuOpen(false);
    };

    window.addEventListener("keydown", handleEscape);
    return () => window.removeEventListener("keydown", handleEscape);
  }, [menuOpen]);

  function handleInquirySubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setNotice("");

    const formData = new FormData(event.currentTarget);
    const valueFor = (name: string) => {
      const value = formData.get(name);
      return typeof value === "string" ? value : "";
    };

    const parsed = inquirySubmissionSchema.safeParse({
      name: valueFor("name"),
      email: valueFor("email"),
      company: valueFor("company"),
      serviceRequired: valueFor("serviceRequired"),
      projectDetails: valueFor("projectDetails"),
    });

    if (!parsed.success) {
      setNotice("Please check your details and add a little more about the project.");
      return;
    }

    setNotice(
      "This form is not connected to a submission service. Your inquiry has not been sent.",
    );
  }

  return (
    <>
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
        <header className={`topbar${headerScrolled ? " is-scrolled" : ""}`}>
          <div className="topbar-inner">
            <a className="brand-lockup" href="#home" aria-label="OSSUMX DIGITAL home">
              <picture>
                <source media="(max-width: 560px)" srcSet="/logo-mobile.png" />
                <img
                  className="brand-mark"
                  src="/logo.png"
                  alt=""
                  width="160"
                  height="52"
                  decoding="async"
                />
              </picture>
            </a>

            <nav
              className={`main-nav${menuOpen ? " is-open" : ""}`}
              id="main-navigation"
              aria-label="Main navigation"
            >
              {navItems.map((item) => (
                <a
                  key={item.label}
                  href={item.href}
                  className={activeSection === item.href.slice(1) ? "is-active" : ""}
                  aria-current={activeSection === item.href.slice(1) ? "page" : undefined}
                  onClick={() => setMenuOpen(false)}
                >
                  {item.label}
                </a>
              ))}
            </nav>

            <a className="button button-primary topbar-cta" href="#contact">
              Start a Project <ArrowUpRight aria-hidden="true" size={14} />
            </a>
            <button
              aria-label={menuOpen ? "Close navigation" : "Open navigation"}
              aria-expanded={menuOpen}
              aria-controls="main-navigation"
              className="menu-toggle"
              onClick={() => setMenuOpen((open) => !open)}
              type="button"
            >
              {menuOpen ? <CloseIcon size={19} /> : <Menu size={19} />}
            </button>
          </div>
        </header>

        <main>
          <section className="hero" id="home" aria-labelledby="hero-title">
            <div className="hero-center section-wrap">
              <div className="hero-badge reveal">
                <span className="status-dot" />
                CREATIVE TECHNOLOGY STUDIO
              </div>

              <h1 id="hero-title" className="hero-title reveal">
                Think Big.
                <br />
                Build Smart.
                <br />
                <span className="hero-rotator" aria-live="polite">
                  <span className="hero-rotator-word" key={heroWords[heroWordIndex]}>
                    {heroWords[heroWordIndex]}
                  </span>
                </span>
                <span className="hero-dot">.</span>
              </h1>

              <p className="hero-description reveal">
                We craft bold digital products, intelligent systems and unforgettable experiences
                that turn ambitious ideas into real growth.
              </p>

              <div className="hero-actions reveal">
                <a className="button button-primary" href="#contact">
                  Start a Project <ArrowRight aria-hidden="true" size={17} />
                </a>
                <a className="button button-secondary" href="#work">
                  Explore Our Work <ArrowDownRight aria-hidden="true" size={17} />
                </a>
              </div>

              <div className="hero-stats reveal">
                {heroStats.map((stat) => (
                  <div className="hero-stat" key={stat.label}>
                    <span className="hero-stat-value">{stat.value}</span>
                    <span className="hero-stat-label">{stat.label}</span>
                  </div>
                ))}
              </div>
            </div>

            <a className="hero-scroll" href="#services" aria-label="Scroll to explore">
              <span className="hero-scroll-line" />
              <span>SCROLL TO EXPLORE</span>
            </a>
          </section>

          <section className="capabilities" aria-label="Our capabilities">
            <div className="capabilities-inner">
              <span className="capabilities-label">WHAT WE DO</span>
              {[
                "Web Development",
                "App Development",
                "AI & Automation",
                "UI/UX Design",
                "Digital Marketing",
                "Creative Production",
              ].map((item) => (
                <span className="capability-item" key={item}>
                  <span className="capability-dot" />
                  {item}
                </span>
              ))}
            </div>
          </section>

          <section
            className="section-wrap services-section"
            id="services"
            aria-labelledby="services-title"
          >
            <div className="section-heading reveal">
              <div>
                <p className="eyebrow">
                  OUR SERVICES <span>01 / 04</span>
                </p>
                <h2 id="services-title">
                  Digital solutions <span>built for what’s next.</span>
                </h2>
              </div>
              <p className="section-intro">
                From powerful digital products to intelligent automation, we turn ideas into
                meaningful experiences.
              </p>
            </div>

            <div className="service-grid">
              {serviceCards.map((service, index) => {
                const Icon = service.icon;
                return (
                  <article
                    className={`service-card service-card-${service.visual} reveal`}
                    key={service.title}
                  >
                    <div className="service-card-top">
                      <span className="service-index">{service.index}</span>
                      <ArrowUpRight className="service-arrow" aria-hidden="true" size={18} />
                    </div>
                    <div className="service-visual" aria-hidden="true">
                      <span className="service-orb" />
                      <span className="service-orbit" />
                      <span className="service-icon-tile">
                        <Icon size={29} strokeWidth={1.6} />
                      </span>
                      <span className="service-visual-spark">✳</span>
                    </div>
                    <div className="service-content">
                      <h3>{service.title}</h3>
                      <p>{service.description}</p>
                    </div>
                    <span
                      className="service-card-glow"
                      style={{ animationDelay: `${index * 0.3}s` }}
                    />
                  </article>
                );
              })}
            </div>
          </section>

          <section className="work-section" id="work" aria-labelledby="work-title">
            <div className="section-wrap">
              <div className="section-heading work-heading reveal">
                <div>
                  <p className="eyebrow">
                    WORK IN FOCUS <span>02 / 04</span>
                  </p>
                  <h2 id="work-title">
                    Ideas into <span>digital experiences.</span>
                  </h2>
                </div>
                <p className="section-intro">
                  A selection of projects across digital products, platforms and innovation.
                </p>
              </div>

              <div className="project-grid">
                {projects.map((project, index) => (
                  <article
                    className={`project-card reveal project-${project.visual}`}
                    key={project.name}
                  >
                    <button
                      className={`project-preview project-preview-${project.visual}`}
                      onClick={() => setSelectedProject(project)}
                      type="button"
                      aria-label={`View ${project.name} project details`}
                    >
                      <ProjectPlaceholder kind={project.visual} />
                      <span className="preview-label">CONCEPT PREVIEW · PLACEHOLDER</span>
                      <span className="preview-open">
                        <ArrowUpRight size={17} />
                      </span>
                    </button>
                    <div className="project-meta">
                      <div className="project-copy">
                        <span className="project-number">0{index + 1} — SELECTED PROJECT</span>
                        <h3>{project.name}</h3>
                        <p>{project.category}</p>
                      </div>
                      <button
                        className="project-view"
                        onClick={() => setSelectedProject(project)}
                        type="button"
                      >
                        View Project <ArrowRight size={15} aria-hidden="true" />
                      </button>
                    </div>
                  </article>
                ))}
              </div>
            </div>
          </section>

          <section className="about-process section-wrap" id="about" aria-labelledby="about-title">
            <div className="about-panel reveal">
              <p className="eyebrow">
                WHY OSSUMX <span>03 / 04</span>
              </p>
              <h2 id="about-title">
                A design and engineering team <span>for what’s next.</span>
              </h2>
              <p className="about-description">
                OSSUMX DIGITAL brings technology, creativity and problem-solving together to create
                meaningful digital experiences. We work across development, intelligent systems,
                design and digital growth to help ideas move forward.
              </p>
              <a className="text-link" href="#team">
                Meet the capabilities <ArrowRight size={16} />
              </a>
              <div className="about-glass-composition" aria-hidden="true">
                <span className="about-cube about-cube-one" />
                <span className="about-cube about-cube-two" />
                <span className="about-cube about-cube-three" />
                <span className="about-composition-orbit" />
                <span className="about-composition-star">✳</span>
              </div>
            </div>

            <div className="process-panel reveal" aria-labelledby="process-title">
              <p className="eyebrow">OUR PROCESS</p>
              <h2 id="process-title">
                From vision <span>to reality.</span>
              </h2>
              <div className="process-line" aria-hidden="true" />
              <ol className="process-list">
                {processSteps.map((step) => {
                  const Icon = step.icon;
                  return (
                    <li className="process-step" key={step.number}>
                      <div className="process-icon">
                        <Icon size={22} strokeWidth={1.7} />
                      </div>
                      <span className="process-number">{step.number}</span>
                      <h3>{step.name}</h3>
                      <p>{step.description}</p>
                    </li>
                  );
                })}
              </ol>
            </div>
          </section>

          <section className="team-section" id="team" aria-labelledby="team-title">
            <div className="section-wrap team-inner">
              <div className="team-heading reveal">
                <p className="eyebrow">OUR TEAM</p>
                <h2 id="team-title">
                  Many disciplines. <span>One direction.</span>
                </h2>
                <p>Role-based capabilities, brought together around the work.</p>
              </div>
              <div className="team-grid">
                {teamRoles.map((role, index) => {
                  const Icon = role.icon;
                  return (
                    <article className="team-role reveal" key={role.name}>
                      <span className="team-role-index">0{index + 1}</span>
                      <div className="team-role-icon">
                        <Icon size={20} strokeWidth={1.7} />
                      </div>
                      <h3>{role.name}</h3>
                      <span className="role-label">ROLE / CAPABILITY</span>
                    </article>
                  );
                })}
              </div>
            </div>
          </section>

          <section
            className="contact-section section-wrap"
            id="contact"
            aria-labelledby="contact-title"
          >
            <div className="contact-panel">
              <div className="contact-copy reveal">
                <p className="eyebrow eyebrow-light">
                  START A CONVERSATION <span>04 / 04</span>
                </p>
                <h2 id="contact-title">
                  Have an idea? <span>Let’s build it.</span>
                </h2>
                <p>Tell us what you’re imagining. Let’s explore how we can bring it to life.</p>
                <div className="contact-orbit-art" aria-hidden="true">
                  <div className="contact-orbit-ring" />
                  <div className="contact-orbit-ring contact-orbit-ring-two" />
                  <div className="contact-send-icon">
                    <Send size={39} strokeWidth={1.35} />
                  </div>
                  <span className="contact-spark contact-spark-one">✳</span>
                  <span className="contact-spark contact-spark-two">✦</span>
                </div>
                <div className="contact-note">
                  <span /> THOUGHTFUL BY DESIGN. BUILT TO MOVE.
                </div>
              </div>

              <div className="contact-form-wrap reveal">
                <div className="form-heading">
                  <span>PROJECT INQUIRY</span>
                  <span className="form-status">NOT CONNECTED</span>
                </div>
                <form className="inquiry-form" onSubmit={handleInquirySubmit}>
                  <div className="form-row">
                    <label className="form-field">
                      <span>
                        Name <span className="required-mark">*</span>
                      </span>
                      <input
                        name="name"
                        type="text"
                        placeholder="Your name"
                        autoComplete="name"
                        minLength={1}
                        maxLength={100}
                        required
                      />
                    </label>
                    <label className="form-field">
                      <span>
                        Email <span className="required-mark">*</span>
                      </span>
                      <input
                        name="email"
                        type="email"
                        placeholder="you@example.com"
                        autoComplete="email"
                        maxLength={254}
                        required
                      />
                    </label>
                  </div>
                  <label className="form-field">
                    <span>
                      Company <span className="optional-mark">OPTIONAL</span>
                    </span>
                    <input
                      name="company"
                      type="text"
                      placeholder="Your company"
                      autoComplete="organization"
                      maxLength={150}
                    />
                  </label>
                  <div className="form-field select-field">
                    <span id="service-label">
                      Service required <span className="required-mark">*</span>
                    </span>
                    <Select value={serviceRequired} onValueChange={setServiceRequired}>
                      <SelectTrigger
                        aria-labelledby="service-label"
                        aria-required="true"
                        className="inquiry-select"
                      >
                        <SelectValue placeholder="Choose a service" />
                        <ChevronDown size={16} aria-hidden="true" />
                      </SelectTrigger>
                      <SelectContent>
                        {inquiryServiceOptions.map((option) => (
                          <SelectItem key={option} value={option}>
                            {option}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                    <input name="serviceRequired" type="hidden" value={serviceRequired} />
                  </div>
                  <label className="form-field">
                    <span>
                      Project details <span className="required-mark">*</span>
                    </span>
                    <textarea
                      name="projectDetails"
                      placeholder="A few details about what you have in mind..."
                      rows={4}
                      minLength={10}
                      maxLength={3000}
                      required
                    />
                    <span className="field-hint">
                      Share the idea, goals or requirements. Up to 3,000 characters.
                    </span>
                  </label>
                  <button className="button button-submit" type="submit">
                    Check details
                    <ArrowRight size={17} aria-hidden="true" />
                  </button>
                  <p className="form-notice" role="status" aria-live="polite">
                    {notice}
                  </p>
                  <p className="form-note">Your details stay in this browser and are not sent.</p>
                </form>
              </div>
            </div>
          </section>
        </main>

        <footer className="site-footer">
          <div className="footer-main section-wrap">
            <div className="footer-brand">
              <a className="brand-lockup" href="#home" aria-label="OSSUMX DIGITAL home">
                <picture>
                  <source media="(max-width: 560px)" srcSet="/logo-mobile.png" />
                  <img
                    className="brand-mark"
                    src="/logo.png"
                    alt=""
                    width="160"
                    height="52"
                    decoding="async"
                  />
                </picture>
              </a>
            </div>
            <div className="footer-column">
              <h2>EXPLORE</h2>
              <a href="#about">About</a>
              <a href="#services">Services</a>
              <a href="#work">Our Work</a>
              <a href="#team">Our Team</a>
            </div>
            <div className="footer-column">
              <h2>CAPABILITIES</h2>
              <a href="#services">Web & App Development</a>
              <a href="#services">AI & Automation</a>
              <a href="#services">Design & Production</a>
              <a href="#services">Marketing & SEO</a>
            </div>
            <div className="footer-column footer-socials">
              <h2>FIND US</h2>
              <div className="social-placeholders" aria-label="Social link placeholders">
                <span aria-label="LinkedIn link placeholder" title="Social link placeholder">
                  <Linkedin size={17} />
                </span>
                <span aria-label="Instagram link placeholder" title="Social link placeholder">
                  <Sparkles size={17} />
                </span>
                <span className="social-placeholder-label">Links coming soon</span>
              </div>
              <a className="footer-contact-link" href="#contact">
                Start a conversation <ArrowUpRight size={15} />
              </a>
            </div>
          </div>
          <div className="footer-bottom section-wrap">
            <span>© {new Date().getFullYear()} OSSUMX DIGITAL. All rights reserved.</span>
            <span className="footer-bottom-note">
              CREATIVE TECHNOLOGY STUDIO · THINK BIG. BUILD SMART.
            </span>
            <a href="#home">Back to top ↑</a>
          </div>
        </footer>

        {selectedProject && (
          <div className="project-dialog-backdrop" onClick={() => setSelectedProject(null)}>
            <section
              aria-labelledby="project-dialog-title"
              aria-modal="true"
              className="project-dialog"
              onClick={(event) => event.stopPropagation()}
              role="dialog"
            >
              <button
                aria-label="Close project details"
                className="project-dialog-close"
                onClick={() => setSelectedProject(null)}
                type="button"
              >
                <CloseIcon size={21} />
              </button>
              <p className="eyebrow">SELECTED PROJECT</p>
              <h2 id="project-dialog-title">{selectedProject.name}</h2>
              <p className="dialog-category">{selectedProject.category}</p>
              <div className="dialog-preview">
                <ProjectPlaceholder kind={selectedProject.visual} />
              </div>
              <p className="dialog-description">{selectedProject.summary}</p>
              <p className="dialog-placeholder-note">
                This is a conceptual placeholder, not a project screenshot. Original project imagery
                was not supplied.
              </p>
              <button
                className="button button-secondary dialog-close-action"
                onClick={() => setSelectedProject(null)}
                type="button"
              >
                Close details <Check size={16} />
              </button>
            </section>
          </div>
        )}
      </div>
    </>
  );
}

function ProjectPlaceholder({ kind }: { kind: string }) {
  return (
    <div className={`placeholder-canvas placeholder-${kind}`} aria-hidden="true">
      <div className="placeholder-window">
        <div className="placeholder-window-bar">
          <span />
          <span />
          <span />
          <i />
        </div>
        <div className="placeholder-window-body">
          <div className="placeholder-sidebar">
            <span />
            <span />
            <span />
            <span />
          </div>
          <div className="placeholder-screen">
            <div className="placeholder-screen-top">
              <i />
              <b />
            </div>
            <div className="placeholder-screen-feature">
              <span />
              <i />
              <b />
            </div>
            <div className="placeholder-screen-cards">
              <span />
              <span />
              <span />
            </div>
            <div className="placeholder-screen-lines">
              <span />
              <span />
              <span />
            </div>
          </div>
        </div>
      </div>
      <span className="placeholder-orbit" />
      <span className="placeholder-glint">✳</span>
    </div>
  );
}
