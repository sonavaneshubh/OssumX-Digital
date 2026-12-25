import { ArrowDownRight, ArrowRight } from "lucide-react";
import { capabilityItems, heroWords } from "@/data/site";

interface HeroProps {
  wordIndex: number;
  reducedMotion: boolean;
}

export function Hero({ wordIndex, reducedMotion }: HeroProps) {
  return (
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
          <span className="hero-rotator" aria-live={reducedMotion ? "off" : "polite"}>
            <span className="hero-rotator-word" key={heroWords[wordIndex]}>
              {heroWords[wordIndex]}
            </span>
          </span>
          <span className="hero-dot">.</span>
        </h1>

        <p className="hero-description reveal">
          We craft bold digital products, intelligent systems and memorable experiences that turn
          ambitious ideas into real growth.
        </p>

        <div className="hero-actions reveal">
          <a className="button button-primary" href="#contact">
            Start a Project <ArrowRight aria-hidden="true" size={17} />
          </a>
          <a className="button button-secondary" href="#work">
            Explore Our Work <ArrowDownRight aria-hidden="true" size={17} />
          </a>
        </div>

        <div className="hero-services-wrap">
          <span className="hero-services-label" aria-hidden="true">
            WHAT WE DO
          </span>
          <div className="hero-services-marquee" aria-label="What we do">
            <div className="hero-services-track">
              <ul className="hero-services">
                {capabilityItems.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
              <ul className="hero-services" aria-hidden="true">
                {capabilityItems.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>

      <a className="hero-scroll" href="#services" aria-label="Scroll to explore">
        <span className="hero-scroll-line" />
        <span>SCROLL TO EXPLORE</span>
      </a>
    </section>
  );
}
