import { useEffect, useRef, useState } from "react";
import { useMutation } from "@tanstack/react-query";
import { useServerFn } from "@tanstack/react-start";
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
  Layers3,
  Linkedin,
  Menu,
  PenTool,
  Search,
  Send,
  Smartphone,
  Sparkles,
  X as CloseIcon,
} from "lucide-react";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import ossumxMark from "@/assets/ossumx-mark.png.asset.json";
import { submitInquiry } from "@/lib/inquiries.functions";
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
  { number: "01", name: "Discover", description: "Understand the idea, goals and requirements.", icon: Search },
  { number: "02", name: "Design", description: "Shape the experience, structure and visual direction.", icon: PenTool },
  { number: "03", name: "Build", description: "Develop the solution using appropriate technologies.", icon: Code2 },
  { number: "04", name: "Deliver", description: "Refine, test and prepare the final experience.", icon: Send },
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
  const [serviceRequired, setServiceRequired] = useState("");
  const [notice, setNotice] = useState("");
  const [selectedProject, setSelectedProject] = useState<(typeof projects)[number] | null>(null);
  const formRef = useRef<HTMLFormElement>(null);
  const sendInquiry = useServerFn(submitInquiry);
  const inquiry = useMutation({
    mutationFn: sendInquiry,
    onSuccess: (result) => {
      if (result.ok) {
        setNotice("Thank you — your inquiry has been received.");
        setServiceRequired("");
        formRef.current?.reset();
        return;
      }

      setNotice("We couldn't save your inquiry just now. Please try again.");
    },
    onError: () => {
      setNotice("We couldn't save your inquiry just now. Please try again.");
    },
  });

  useEffect(() => {
    const revealItems = document.querySelectorAll<HTMLElement>(".reveal");
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12 },
    );

    revealItems.forEach((item) => observer.observe(item));
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!selectedProject) return;

    const handleEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") setSelectedProject(null);
    };

    window.addEventListener("keydown", handleEscape);
    return () => window.removeEventListener("keydown", handleEscape);
  }, [selectedProject]);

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
      website: valueFor("website"),
    });

    if (!parsed.success) {
      setNotice("Please check your details and add a little more about the project.");
      return;
    }

    inquiry.mutate({ data: parsed.data });
  }

  return (
    <div className="site-shell">
      <header className="topbar">
        <div className="topbar-inner">
          <a className="brand-lockup" href="#home" aria-label="OSSUMX DIGITAL home">
            <img className="brand-mark" src={ossumxMark.url} alt="" />
            <span className="brand-name">
              OSSUMX
              <span>DIGITAL</span>
            </span>
          </a>

          <nav className={`main-nav${menuOpen ? " is-open" : ""}`} aria-label="Main navigation">
            {navItems.map((item) => (
              <a key={item.label} href={item.href} onClick={() => setMenuOpen(false)}>
                {item.label}
              </a>
            ))}
          </nav>

          <a className="button button-primary topbar-cta" href="#contact">
            Start a Project <ArrowUpRight aria-hidden="true" size={16} />
          </a>
          <button
            aria-label={menuOpen ? "Close navigation" : "Open navigation"}
            aria-expanded={menuOpen}
            aria-controls="main-navigation"
            className="menu-toggle"
            onClick={() => setMenuOpen((open) => !open)}
            type="button"
          >
            {menuOpen ? <CloseIcon size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </header>

      <main>
        <section className="hero section-wrap" id="home" aria-labelledby="hero-title">
          <div className="hero-copy reveal">
            <div className="eyebrow eyebrow-pill">
              <span className="status-dot" />
              CREATIVE TECHNOLOGY STUDIO
            </div>
            <h1 id="hero-title">
              Think Big.
              <br />
              Build Smart.
              <br />
              <span>Grow Together.</span>
            </h1>
            <p className="hero-description">
              We build innovative digital experiences through technology, creativity and intelligent
              solutions that help businesses move forward.
            </p>
            <div className="hero-actions">
              <a className="button button-primary" href="#contact">
                Start a Project <ArrowRight aria-hidden="true" size={17} />
              </a>
              <a className="button button-secondary" href="#work">
                Explore Our Work <ArrowDownRight aria-hidden="true" size={17} />
              </a>
            </div>
            <div className="hero-footnote">
              <span className="footnote-line" />
              <span>Ideas, thoughtfully engineered.</span>
            </div>
          </div>

          <div className="hero-art reveal" aria-label="Emerald glass X sculpture with floating geometric forms" role="img">
            <div className="hero-art-halo" />
            <div className="hero-orbit hero-orbit-one" />
            <div className="hero-orbit hero-orbit-two" />
            <div className="hero-globe">
              <div className="globe-glint" />
              <div className="sculpture-x" aria-hidden="true">
                <span className="glass-beam glass-beam-one" />
                <span className="glass-beam glass-beam-two" />
                <span className="glass-core" />
              </div>
            </div>
            <span className="float-sphere sphere-one" />
            <span className="float-sphere sphere-two" />
            <span className="float-sphere sphere-three" />
            <span className="glass-cube cube-one" />
            <span className="glass-cube cube-two" />
            <span className="hero-annotation annotation-one">CREATIVE / TECH</span>
            <span className="hero-annotation annotation-two">OX · 01</span>
            <div className="hero-platform" />
            <div className="hero-art-caption">
              <span>FORM MEETS FUNCTION</span>
              <span>01 — 06</span>
            </div>
          </div>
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

        <section className="section-wrap services-section" id="services" aria-labelledby="services-title">
          <div className="section-heading reveal">
            <div>
              <p className="eyebrow">OUR SERVICES <span>01 / 04</span></p>
              <h2 id="services-title">Digital solutions <span>built for what’s next.</span></h2>
            </div>
            <p className="section-intro">
              From powerful digital products to intelligent automation, we turn ideas into meaningful
              experiences.
            </p>
          </div>

          <div className="service-grid">
            {serviceCards.map((service, index) => {
              const Icon = service.icon;
              return (
                <article className={`service-card service-card-${service.visual} reveal`} key={service.title}>
                  <div className="service-card-top">
                    <span className="service-index">{service.index}</span>
                    <ArrowUpRight className="service-arrow" aria-hidden="true" size={18} />
                  </div>
                  <div className="service-visual" aria-hidden="true">
                    <span className="service-orb" />
                    <span className="service-orbit" />
                    <span className="service-icon-tile"><Icon size={29} strokeWidth={1.6} /></span>
                    <span className="service-visual-spark">✳</span>
                  </div>
                  <div className="service-content">
                    <h3>{service.title}</h3>
                    <p>{service.description}</p>
                  </div>
                  <span className="service-card-glow" style={{ animationDelay: `${index * 0.3}s` }} />
                </article>
              );
            })}
          </div>
        </section>

        <section className="work-section" id="work" aria-labelledby="work-title">
          <div className="section-wrap">
            <div className="section-heading work-heading reveal">
              <div>
                <p className="eyebrow">WORK IN FOCUS <span>02 / 04</span></p>
                <h2 id="work-title">Ideas into <span>digital experiences.</span></h2>
              </div>
              <p className="section-intro">
                A selection of projects across digital products, platforms and innovation.
              </p>
            </div>

            <div className="project-grid">
              {projects.map((project, index) => (
                <article className={`project-card reveal project-${project.visual}`} key={project.name}>
                  <button
                    className={`project-preview project-preview-${project.visual}`}
                    onClick={() => setSelectedProject(project)}
                    type="button"
                    aria-label={`View ${project.name} project details`}
                  >
                    <ProjectPlaceholder kind={project.visual} />
                    <span className="preview-label">CONCEPT PREVIEW · PLACEHOLDER</span>
                    <span className="preview-open"><ArrowUpRight size={17} /></span>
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
            <p className="eyebrow">WHY OSSUMX <span>03 / 04</span></p>
            <h2 id="about-title">A design and engineering team <span>for what’s next.</span></h2>
            <p className="about-description">
              OSSUMX DIGITAL brings technology, creativity and problem-solving together to create
              meaningful digital experiences. We work across development, intelligent systems, design
              and digital growth to help ideas move forward.
            </p>
            <a className="text-link" href="#team">Meet the capabilities <ArrowRight size={16} /></a>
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
            <h2 id="process-title">From vision <span>to reality.</span></h2>
            <div className="process-line" aria-hidden="true" />
            <ol className="process-list">
              {processSteps.map((step) => {
                const Icon = step.icon;
                return (
                  <li className="process-step" key={step.number}>
                    <div className="process-icon"><Icon size={22} strokeWidth={1.7} /></div>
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
              <h2 id="team-title">Many disciplines. <span>One direction.</span></h2>
              <p>Role-based capabilities, brought together around the work.</p>
            </div>
            <div className="team-grid">
              {teamRoles.map((role, index) => {
                const Icon = role.icon;
                return (
                  <article className="team-role reveal" key={role.name}>
                    <span className="team-role-index">0{index + 1}</span>
                    <div className="team-role-icon"><Icon size={20} strokeWidth={1.7} /></div>
                    <h3>{role.name}</h3>
                    <span className="role-label">ROLE / CAPABILITY</span>
                  </article>
                );
              })}
            </div>
          </div>
        </section>

        <section className="contact-section section-wrap" id="contact" aria-labelledby="contact-title">
          <div className="contact-panel">
            <div className="contact-copy reveal">
              <p className="eyebrow eyebrow-light">START A CONVERSATION <span>04 / 04</span></p>
              <h2 id="contact-title">Have an idea? <span>Let’s build it.</span></h2>
              <p>
                Tell us what you’re imagining. Let’s explore how we can bring it to life.
              </p>
              <div className="contact-orbit-art" aria-hidden="true">
                <div className="contact-orbit-ring" />
                <div className="contact-orbit-ring contact-orbit-ring-two" />
                <div className="contact-send-icon"><Send size={39} strokeWidth={1.35} /></div>
                <span className="contact-spark contact-spark-one">✳</span>
                <span className="contact-spark contact-spark-two">✦</span>
              </div>
              <div className="contact-note"><span /> THOUGHTFUL BY DESIGN. BUILT TO MOVE.</div>
            </div>

            <div className="contact-form-wrap reveal">
              <div className="form-heading">
                <span>PROJECT INQUIRY</span>
                <span className="form-secure"><span /> PRIVATE & SECURE</span>
              </div>
              <form className="inquiry-form" ref={formRef} onSubmit={handleInquirySubmit}>
                <div className="form-row">
                  <label className="form-field">
                    <span>Name <span className="required-mark">*</span></span>
                    <input name="name" type="text" placeholder="Your name" autoComplete="name" minLength={1} maxLength={100} required />
                  </label>
                  <label className="form-field">
                    <span>Email <span className="required-mark">*</span></span>
                    <input name="email" type="email" placeholder="you@example.com" autoComplete="email" maxLength={254} required />
                  </label>
                </div>
                <label className="form-field">
                  <span>Company <span className="optional-mark">OPTIONAL</span></span>
                  <input name="company" type="text" placeholder="Your company" autoComplete="organization" maxLength={150} />
                </label>
                <div className="form-field select-field">
                  <span id="service-label">Service required <span className="required-mark">*</span></span>
                  <Select value={serviceRequired} onValueChange={setServiceRequired}>
                    <SelectTrigger aria-labelledby="service-label" aria-required="true" className="inquiry-select">
                      <SelectValue placeholder="Choose a service" />
                      <ChevronDown size={16} aria-hidden="true" />
                    </SelectTrigger>
                    <SelectContent>
                      {inquiryServiceOptions.map((option) => (
                        <SelectItem key={option} value={option}>{option}</SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                  <input name="serviceRequired" type="hidden" value={serviceRequired} />
                </div>
                <label className="form-field">
                  <span>Project details <span className="required-mark">*</span></span>
                  <textarea
                    name="projectDetails"
                    placeholder="A few details about what you have in mind..."
                    rows={4}
                    minLength={10}
                    maxLength={3000}
                    required
                  />
                  <span className="field-hint">Share the idea, goals or requirements. Up to 3,000 characters.</span>
                </label>
                <label className="honeypot" aria-hidden="true">
                  <span>Leave this field empty</span>
                  <input name="website" type="text" tabIndex={-1} autoComplete="off" />
                </label>
                <button className="button button-submit" type="submit" disabled={inquiry.isPending}>
                  {inquiry.isPending ? "Sending inquiry…" : "Submit inquiry"}
                  {inquiry.isPending ? <span className="submit-spinner" /> : <ArrowRight size={17} aria-hidden="true" />}
                </button>
                <p className="form-notice" role="status" aria-live="polite">{notice}</p>
                <p className="form-privacy"><Check size={14} /> Your project details are handled privately.</p>
              </form>
            </div>
          </div>
        </section>
      </main>

      <footer className="site-footer">
        <div className="footer-main section-wrap">
          <div className="footer-brand">
            <a className="brand-lockup" href="#home" aria-label="OSSUMX DIGITAL home">
              <img className="brand-mark" src={ossumxMark.url} alt="" />
              <span className="brand-name">
                OSSUMX
                <span>DIGITAL</span>
              </span>
            </a>
            <p>Think Big. Build Smart. Grow Together.</p>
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
              <span aria-label="LinkedIn link placeholder" title="Social link placeholder"><Linkedin size={17} /></span>
              <span aria-label="Instagram link placeholder" title="Social link placeholder"><Sparkles size={17} /></span>
              <span className="social-placeholder-label">Links coming soon</span>
            </div>
            <a className="footer-contact-link" href="#contact">Start a conversation <ArrowUpRight size={15} /></a>
          </div>
        </div>
        <div className="footer-bottom section-wrap">
          <span>© {new Date().getFullYear()} OSSUMX DIGITAL. All rights reserved.</span>
          <span className="footer-bottom-note">CREATIVE TECHNOLOGY STUDIO · THINK BIG. BUILD SMART.</span>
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
            <div className="dialog-preview"><ProjectPlaceholder kind={selectedProject.visual} /></div>
            <p className="dialog-description">{selectedProject.summary}</p>
            <p className="dialog-placeholder-note">
              This is a conceptual placeholder, not a project screenshot. Original project imagery was not supplied.
            </p>
            <button className="button button-secondary dialog-close-action" onClick={() => setSelectedProject(null)} type="button">
              Close details <Check size={16} />
            </button>
          </section>
        </div>
      )}
    </div>
  );
}

function ProjectPlaceholder({ kind }: { kind: string }) {
  return (
    <div className={`placeholder-canvas placeholder-${kind}`} aria-hidden="true">
      <div className="placeholder-window">
        <div className="placeholder-window-bar"><span /><span /><span /><i /></div>
        <div className="placeholder-window-body">
          <div className="placeholder-sidebar"><span /><span /><span /><span /></div>
          <div className="placeholder-screen">
            <div className="placeholder-screen-top"><i /><b /></div>
            <div className="placeholder-screen-feature"><span /><i /><b /></div>
            <div className="placeholder-screen-cards"><span /><span /><span /></div>
            <div className="placeholder-screen-lines"><span /><span /><span /></div>
          </div>
        </div>
      </div>
      <span className="placeholder-orbit" />
      <span className="placeholder-glint">✳</span>
    </div>
  );
}
