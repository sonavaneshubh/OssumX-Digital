import { ArrowRight, ArrowUpRight } from "lucide-react";
import { projects, type ProjectData } from "@/data/site";
import { ProjectPlaceholder } from "./ProjectPlaceholder";

interface WorkProps {
  onSelectProject: (project: ProjectData) => void;
}

export function Work({ onSelectProject }: WorkProps) {
  return (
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
            <article className={`project-card reveal project-${project.visual}`} key={project.name}>
              <button
                className={`project-preview project-preview-${project.visual}`}
                onClick={() => onSelectProject(project)}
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
                  onClick={() => onSelectProject(project)}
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
  );
}
