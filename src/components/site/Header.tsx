import { ArrowUpRight, Menu, X as CloseIcon } from "lucide-react";
import { navItems } from "@/data/site";
import { BrandMark } from "./BrandMark";

interface HeaderProps {
  menuOpen: boolean;
  onToggleMenu: () => void;
  onCloseMenu: () => void;
  activeSection: string;
  headerScrolled: boolean;
}

export function Header({
  menuOpen,
  onToggleMenu,
  onCloseMenu,
  activeSection,
  headerScrolled,
}: HeaderProps) {
  return (
    <header className={`topbar${headerScrolled ? " is-scrolled" : ""}`}>
      <div className="topbar-inner">
        <a
          className="brand-lockup"
          href="#home"
          aria-label="OSSUMX DIGITAL home"
          onClick={onCloseMenu}
        >
          <BrandMark priority />
        </a>

        <nav
          className={`main-nav${menuOpen ? " is-open" : ""}`}
          id="main-navigation"
          aria-label="Main navigation"
        >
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
                {item.label}
              </a>
            );
          })}
        </nav>

        <a className="button button-primary topbar-cta" href="#contact">
          Start a Project <ArrowUpRight aria-hidden="true" size={14} />
        </a>
        <button
          aria-label={menuOpen ? "Close navigation" : "Open navigation"}
          aria-expanded={menuOpen}
          aria-controls="main-navigation"
          className="menu-toggle"
          onClick={onToggleMenu}
          type="button"
        >
          {menuOpen ? <CloseIcon size={19} /> : <Menu size={19} />}
        </button>
      </div>
    </header>
  );
}
