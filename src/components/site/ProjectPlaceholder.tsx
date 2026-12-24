import type { ServiceVisual } from "@/data/site";

const motifLabels: Record<ServiceVisual, string> = {
  web: "WEB PLATFORM",
  app: "APPLICATION",
  ai: "INTELLIGENCE",
  design: "DESIGN SYSTEM",
  video: "STORY FRAME",
  growth: "GROWTH DASHBOARD",
};

export function ProjectPlaceholder({ kind }: { kind: ServiceVisual }) {
  return (
    <div className={`placeholder-canvas placeholder-${kind}`} aria-hidden="true">
      <div className="placeholder-window">
        <div className="placeholder-window-bar">
          <span />
          <span />
          <span />
          <i>{motifLabels[kind]}</i>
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
