import { useEffect, useRef } from "react";
import { ArrowRight, Check, X as CloseIcon } from "lucide-react";
import type { ProjectData } from "@/data/site";
import { ProjectPlaceholder } from "./ProjectPlaceholder";

interface ProjectDialogProps {
  project: ProjectData;
  onClose: () => void;
}

const FOCUSABLE =
  'a[href], button:not([disabled]), input, textarea, select, [tabindex]:not([tabindex="-1"])';

export function ProjectDialog({ project, onClose }: ProjectDialogProps) {
  const dialogRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const previousFocus = document.activeElement as HTMLElement | null;
    const previousOverflow = document.body.style.overflow;
    const main = document.querySelector("main");
    const header = document.querySelector("header");
    const footer = document.querySelector("footer");
    const background = [main, header, footer].filter((el): el is HTMLElement => Boolean(el));
    background.forEach((el) => el.setAttribute("inert", ""));
    document.body.style.overflow = "hidden";
    dialogRef.current?.querySelector<HTMLButtonElement>(".project-dialog-close")?.focus();

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        onClose();
        return;
      }
      if (event.key !== "Tab") return;
      const items = Array.from(dialogRef.current?.querySelectorAll<HTMLElement>(FOCUSABLE) ?? []);
      if (!items.length) return;
      const first = items[0];
      const last = items[items.length - 1];
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => {
      window.removeEventListener("keydown", handleKeyDown);
      document.body.style.overflow = previousOverflow;
      background.forEach((el) => el.removeAttribute("inert"));
      previousFocus?.focus();
    };
  }, [onClose]);

  return (
    <div className="project-dialog-backdrop" onClick={onClose}>
      <section
        ref={dialogRef}
        aria-labelledby="project-dialog-title"
        aria-modal="true"
        className="project-dialog"
        onClick={(event) => event.stopPropagation()}
        role="dialog"
      >
        <button
          aria-label="Close project details"
          className="project-dialog-close"
          onClick={onClose}
          type="button"
        >
          <CloseIcon size={21} />
        </button>
        <p className="eyebrow">SELECTED PROJECT</p>
        <h2 id="project-dialog-title">{project.name}</h2>
        <p className="dialog-category">{project.category}</p>
        <div className="dialog-preview">
          <ProjectPlaceholder kind={project.visual} />
        </div>
        <p className="dialog-description">{project.summary}</p>
        <p className="dialog-placeholder-note">
          This is a conceptual placeholder, not a project screenshot. Original project imagery was
          not supplied.
        </p>
        <button
          className="button button-secondary dialog-close-action"
          onClick={onClose}
          type="button"
        >
          Close details <Check size={16} />
        </button>
        <a className="dialog-cta" href="#contact" onClick={onClose}>
          Start a similar project <ArrowRight size={15} />
        </a>
      </section>
    </div>
  );
}
