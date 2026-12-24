import { ArrowRight } from "lucide-react";
import { processSteps } from "@/data/site";

export function AboutProcess() {
  return (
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
          meaningful digital experiences. We work across development, intelligent systems, design
          and digital growth to help ideas move forward.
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
  );
}
