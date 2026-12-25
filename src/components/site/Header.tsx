import { useEffect, useRef } from "react";
import {
  ArrowUpRight,
  BriefcaseBusiness,
  House,
  Layers3,
  Mail,
  Sparkles,
  Users,
} from "lucide-react";
import { brand, navItems } from "@/data/site";
import { BrandMark } from "./BrandMark";

interface HeaderProps {
  menuOpen: boolean;
  onToggleMenu: () => void;
  onCloseMenu: () => void;
  activeSection: string;
  headerScrolled: boolean;
}

const navIcons: Record<string, typeof House> = {
  home: House,
  about: Sparkles,
  services: Layers3,
  work: BriefcaseBusiness,
  team: Users,
  contact: Mail,
};

export function Header({
  menuOpen,
  onToggleMenu,
  onCloseMenu,
  activeSection,
  headerScrolled,
}: HeaderProps) {
  const toggleRef = useRef<HTMLButtonElement>(null);
  const overlayRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!menuOpen) return;

    const toggleButton = toggleRef.current;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const firstLink = overlayRef.current?.querySelector<HTMLAnchorElement>("a");
    firstLink?.focus();

    const handleEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        event.preventDefault();
        onCloseMenu();
      }
    };

    const handleHashChange = () => onCloseMenu();
    const desktopQuery = window.matchMedia("(min-width: 1025px)");
    const handleDesktop = (event: MediaQueryListEvent) => {
      if (event.matches) onCloseMenu();
    };

    const handleTab = (event: KeyboardEvent) => {
      if (event.key !== "Tab") return;
      const focusables = [
        ...(overlayRef.current?.querySelectorAll<HTMLElement>("a[href], button:not([disabled])") ??
          []),
        ...(toggleRef.current ? [toggleRef.current] : []),
      ];
      if (!focusables.length) return;
      const first = focusables[0];
      const last = focusables[focusables.length - 1];
      const current = document.activeElement as HTMLElement | null;
      if (event.shiftKey && current === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && current === last) {
        event.preventDefault();
        first.focus();
      }
    };

    window.addEventListener("keydown", handleEscape);
    window.addEventListener("keydown", handleTab);
    window.addEventListener("hashchange", handleHashChange);
    desktopQuery.addEventListener("change", handleDesktop);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", handleEscape);
      window.removeEventListener("keydown", handleTab);
      window.removeEventListener("hashchange", handleHashChange);
      desktopQuery.removeEventListener("change", handleDesktop);
      toggleButton?.focus();
    };
  }, [menuOpen, onCloseMenu]);

  return (
    <>
      <header
        className={`topbar${headerScrolled ? " is-scrolled" : ""}${menuOpen ? " is-menu-open" : ""}`}
      >
        <div className="topbar-inner">
          <a
            className="brand-lockup"
            href="#home"
            aria-label="OSSUMX DIGITAL home"
            onClick={onCloseMenu}
          >
            <BrandMark priority />
          </a>

          <nav className="main-nav" id="desktop-navigation" aria-label="Main navigation">
            {navItems.map((item) => {
              const active = activeSection === item.href.slice(1);
              return (
                <a
                  key={item.label}
                  href={item.href}
                  className={active ? "is-active" : ""}
                  aria-current={active ? "page" : undefined}
                  onClick={onCloseMenu}
                >
                  <span className="nav-link-dot" aria-hidden="true" />
                  {item.label}
                </a>
              );
            })}
          </nav>

          <div className="topbar-actions">
            <a className="button button-primary topbar-cta" href="#contact" onClick={onCloseMenu}>
              <span>Start a Project</span>
              <ArrowUpRight aria-hidden="true" size={15} />
            </a>
            <button
              ref={toggleRef}
              aria-label={menuOpen ? "Close navigation" : "Open navigation"}
              aria-expanded={menuOpen}
              aria-controls="mobile-navigation"
              className={`menu-toggle${menuOpen ? " is-active" : ""}`}
              onClick={onToggleMenu}
              type="button"
            >
              <span className="menu-toggle-bars" aria-hidden="true">
                <span />
                <span />
                <span />
              </span>
            </button>
          </div>
        </div>
      </header>

      <div
        ref={overlayRef}
        className={`nav-overlay${menuOpen ? " is-open" : ""}`}
        id="mobile-navigation"
        role="dialog"
        aria-modal="true"
        aria-label="Site navigation"
        aria-hidden={!menuOpen}
      >
        <div className="nav-overlay-scrim" onClick={onCloseMenu} aria-hidden="true" />
        <div className="nav-overlay-panel">
          <div className="nav-overlay-heading">
            <span className="nav-overlay-eyebrow">EXPLORE OSSUMX</span>
            <span className="nav-overlay-accent" aria-hidden="true" />
          </div>

          <nav className="nav-overlay-links" aria-label="Mobile navigation">
            {navItems.map((item, index) => {
              const key = item.href.slice(1);
              const Icon = navIcons[key] ?? ArrowUpRight;
              const active = activeSection === key;
              return (
                <a
                  key={item.label}
                  href={item.href}
                  className={`nav-overlay-link${active ? " is-active" : ""}`}
                  aria-current={active ? "page" : undefined}
                  onClick={onCloseMenu}
                  tabIndex={menuOpen ? 0 : -1}
                >
                  <span className="nav-overlay-icon" aria-hidden="true">
                    <Icon size={18} strokeWidth={1.8} />
                  </span>
                  <span className="nav-overlay-label">{item.label}</span>
                  <span className="nav-overlay-meta" aria-hidden="true">
                    0{index + 1}
                  </span>
                  <ArrowUpRight className="nav-overlay-arrow" aria-hidden="true" size={16} />
                </a>
              );
            })}
          </nav>

          <div className="nav-overlay-footer">
            <a
              className="button button-primary nav-overlay-cta"
              href="#contact"
              onClick={onCloseMenu}
              tabIndex={menuOpen ? 0 : -1}
            >
              <span>Start a Project</span>
              <ArrowUpRight aria-hidden="true" size={16} />
            </a>
            <p className="nav-overlay-tagline">{brand.tagline}</p>
          </div>
        </div>
      </div>
    </>
  );
}
